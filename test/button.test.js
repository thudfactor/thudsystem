import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { after, before, test } from "node:test";
import { chromium } from "playwright";
import { contrast, paint, readExamples } from "./helpers.js";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
const css = read("components/button.css");

const examples = readExamples("button");
const surfaces = ["background", "ground", "surface-1", "surface-2", "surface-3", "surface-4"];

let browser;
let page;

before(async () => {
  browser = await chromium.launch();
  page = await browser.newPage();
  // The link styles are the kind a project has, which the button has to survive.
  await page.setContent(`<!doctype html><html lang="en"><title>Buttons</title>
    <style>${read("dist/tokens.css")}</style>
    <style>${css}</style>
    <style>
      body { color: var(--thud-foreground); background: var(--surface); }
      a:link, a:visited { color: rgb(1 2 3); text-decoration: underline; }
      a:hover { color: rgb(1 2 3); }
    </style>
    ${examples}`);
});

after(() => browser?.close());

for (const mode of ["light", "dark"]) {
  test(`every example is readable on every surface in ${mode} mode, at rest, hovered and focused`, async () => {
    await page.evaluate((scheme) => (document.documentElement.style.colorScheme = scheme), mode);
    const failures = [];
    for (const surface of surfaces) {
      await page.evaluate((name) => document.body.style.setProperty("--surface", `var(--thud-${name})`), surface);
      // WCAG exempts disabled buttons. Busy ones are not exempt here.
      for (const button of await page.locator(".thud-button:enabled, a.thud-button").all()) {
        const need = (minimum, one, two, what) => {
          const ratio = contrast(one, two);
          if (ratio < minimum) failures.push(`${what} on ${surface}: ${ratio.toFixed(2)}, needs ${minimum}`);
        };
        await page.mouse.move(0, 0);
        const rest = await paint(button);
        need(4.5, rest.text, rest.fill, `text of ${rest.name}`);
        if (rest.variant === "outlined") need(3, rest.border, rest.surface, `outline of ${rest.name}`);
        if (rest.variant === "primary") need(3, rest.fill, rest.surface, `shape of ${rest.name}`);

        await button.hover();
        const hovered = await paint(button);
        need(4.5, hovered.text, hovered.fill, `hovered text of ${rest.name}`);

        await button.focus();
        await page.keyboard.press("Shift");
        const focused = await paint(button);
        if (focused.ringStyle !== "solid" || focused.ringWidth < 2) failures.push(`no focus ring on ${rest.name}`);
        need(3, focused.ring, focused.surface, `focus ring of ${rest.name}`);
      }
    }
    assert.deepEqual(failures, []);
  });
}

test("a disabled or busy button looks the same when hovered", async () => {
  await page.evaluate(() => {
    const box = document.createElement("div");
    box.id = "unavailable";
    for (const variant of ["", 'data-variant="primary"', 'data-variant="ghost"', 'data-variant="link"']) {
      for (const tone of ["", 'data-tone="danger"']) {
        for (const state of ["disabled", 'aria-disabled="true"', 'aria-disabled="true" data-state="busy"']) {
          box.innerHTML += `<button type="button" class="thud-button" ${variant} ${tone} ${state}>Save</button> `;
        }
      }
    }
    document.body.append(box);
  });
  const changed = [];
  for (const mode of ["light", "dark"]) {
    await page.evaluate((scheme) => (document.documentElement.style.colorScheme = scheme), mode);
    for (const button of await page.locator("#unavailable .thud-button").all()) {
      await page.mouse.move(0, 0);
      const rest = await paint(button);
      // Playwright waits for a button to be enabled before hovering, unless forced.
      await button.hover({ force: true });
      assert.ok(await button.evaluate((element) => element.matches(":hover")));
      const hovered = await paint(button);
      if (hovered.text !== rest.text || hovered.fill !== rest.fill) changed.push(`${rest.name} in ${mode} mode`);
    }
  }
  await page.locator("#unavailable").evaluate((box) => box.remove());
  assert.deepEqual(changed, []);
});

test("every example is at least 24 by 24 pixels, the WCAG AA target size", async () => {
  for (const button of await page.locator(".thud-button").all()) {
    const { width, height } = await button.boundingBox();
    assert.ok(width >= 24 && height >= 24, `${width} by ${height}: ${await button.evaluate((el) => el.outerHTML)}`);
  }
});

test("a link and every variant except link are the same height as a plain button", async () => {
  const heights = await page
    .locator('.thud-button:not([data-variant="link"], [data-size])')
    .evaluateAll((buttons) => buttons.map((button) => button.getBoundingClientRect().height));
  assert.equal(new Set(heights).size, 1, heights.join(", "));
});

test("a project's link styles don't reach a link that looks like a button", async () => {
  const link = page.locator("a.thud-button").first();
  for (const act of [() => page.mouse.move(0, 0), () => link.hover()]) {
    await act();
    const style = await link.evaluate((element) => {
      const { color, textDecorationLine } = getComputedStyle(element);
      return { color, textDecorationLine };
    });
    assert.notEqual(style.color, "rgb(1, 2, 3)");
    assert.equal(style.textDecorationLine, "none");
  }
});

test("the busy bar holds still for people who ask for reduced motion", async () => {
  const animation = () =>
    page
      .locator('[data-state="busy"]')
      .first()
      .evaluate((element) => getComputedStyle(element, "::after").animationName);
  assert.equal(await animation(), "thud-button-busy");
  await page.emulateMedia({ reducedMotion: "reduce" });
  assert.equal(await animation(), "none");
});

test("in high contrast mode, primary and disabled buttons still look different, and keep their size", async () => {
  const look = (attributes) =>
    page.evaluate((markup) => {
      const box = document.createElement("div");
      box.innerHTML = markup;
      document.body.append(box);
      const button = box.firstElementChild;
      const { color, borderTopColor, borderTopWidth, opacity } = getComputedStyle(button);
      const { width, height } = button.getBoundingClientRect();
      const disabledColor = Object.assign(document.createElement("i"), { style: "color: graytext" });
      box.append(disabledColor);
      const result = { color, border: borderTopColor, thickness: parseFloat(borderTopWidth), opacity, size: [width, height] };
      result.grayText = getComputedStyle(disabledColor).color;
      box.remove();
      return result;
    }, `<button class="thud-button" ${attributes}>Save</button>`);

  await page.mouse.move(0, 0);
  await page.emulateMedia({ forcedColors: "active" });
  const [plain, primary, small, smallPrimary] = await Promise.all(
    ["", 'data-variant="primary"', 'data-size="small"', 'data-size="small" data-variant="primary"'].map(look),
  );
  const disabled = await Promise.all(
    ["disabled", 'aria-disabled="true"', 'data-variant="primary" disabled', 'data-variant="link" disabled'].map(look),
  );
  const busy = await look('aria-disabled="true" data-state="busy"');
  await page.emulateMedia({ forcedColors: "none" });

  assert.ok(primary.thickness > plain.thickness);
  assert.deepEqual(primary.size, plain.size);
  assert.deepEqual(smallPrimary.size, small.size);
  assert.notEqual(plain.color, plain.grayText);
  assert.equal(busy.color, plain.color);
  for (const { color, border, opacity, grayText } of disabled) {
    assert.deepEqual([color, border, opacity], [grayText, grayText, "1"]);
  }
});

test("the CSS and the documentation have the same attribute values", () => {
  const values = (text) => [...new Set([...text.matchAll(/data-[\w-]+="[\w-]+"/g)].map(([match]) => match))].sort();
  assert.deepEqual(values(examples), values(css));
});
