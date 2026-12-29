import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { after, before, test } from "node:test";
import { chromium } from "playwright";
import { contrast, paint, readExamples } from "./helpers.js";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
const parts = ["label", "hint", "error-message", "text-input", "select", "field"];
const css = parts.map((name) => read(`components/${name}.css`)).join("\n");
const examples = readExamples(...parts);
const surfaces = ["background", "ground", "surface-1", "surface-2", "surface-3", "surface-4"];

let browser;
let page;
let devtools;

before(async () => {
  browser = await chromium.launch();
  page = await browser.newPage();
  // The element styles are the kind a project has, which the parts have to survive.
  await page.setContent(`<!doctype html><html lang="en"><title>Fields</title>
    <style>${read("dist/tokens.css")}</style>
    <style>${read("components/button.css")}</style>
    <style>${css}</style>
    <style>
      body { margin: 0; color: var(--thud-foreground); background: var(--surface); }
      label, legend, p, input, select, textarea { margin: 40px; padding: 40px; font: italic 10px serif; color: rgb(1 2 3); }
      fieldset { margin: 40px; padding: 40px; border: 9px solid; }
    </style>
    ${examples}`);
  devtools = await page.context().newCDPSession(page);
});

after(() => browser?.close());

/** What the browser tells assistive technology about a control. */
async function exposed(id) {
  const { root } = await devtools.send("DOM.getDocument");
  const { nodeId } = await devtools.send("DOM.querySelector", { nodeId: root.nodeId, selector: `#${id}` });
  const { nodes } = await devtools.send("Accessibility.getPartialAXTree", { nodeId, fetchRelatives: false });
  const [node] = nodes;
  return {
    name: node.name?.value,
    description: node.description?.value ?? "",
    invalid: node.properties.find(({ name }) => name === "invalid")?.value.value,
  };
}

/** Every field, and the text of the parts in it. */
const fields = () =>
  page.locator(".thud-field").evaluateAll((elements) =>
    elements.map((field) => {
      const text = (part) => field.querySelector(`.thud-${part}`)?.textContent ?? "";
      const control = field.matches("fieldset") ? field : field.querySelector("input, select, textarea");
      return { id: control.id, group: control === field, label: text("label"), hint: text("hint"), error: text("error") };
    }),
  );

test("every id is used once, and every label, hint and error belongs to a control", async () => {
  const problems = await page.evaluate(() => {
    const ids = [...document.querySelectorAll("[id]")].map(({ id }) => id);
    const repeated = ids.filter((id, index) => ids.indexOf(id) !== index);
    const loose = [
      ...[...document.querySelectorAll("label.thud-label")].filter((label) => !label.control),
      ...[...document.querySelectorAll(".thud-hint, .thud-error")].filter(
        ({ id }) => !document.querySelector(`[aria-describedby~="${id}"]`),
      ),
    ];
    return [...repeated, ...loose.map(({ outerHTML }) => outerHTML)];
  });
  assert.deepEqual(problems, []);
});

test("every field is named by its label alone, and described by its hint and then its error", async () => {
  const all = await fields();
  assert.ok(all.length > 0, "found no examples");
  assert.ok(all.some(({ group }) => group), "found no group");
  for (const { id, label, hint, error } of all) {
    const { name, description } = await exposed(id);
    assert.equal(name, label);
    assert.equal(description, [hint, error].filter(Boolean).join(" "), label);
  }
});

test("a control is marked invalid exactly when it has an error", async () => {
  for (const { id, group, label, error } of await fields()) {
    if (!group) assert.equal((await exposed(id)).invalid, error ? "true" : "false", label);
  }
});

test("an error says that it is one, so color isn't the only difference from a hint", async () => {
  const errors = (await page.locator(".thud-error").allTextContents()).filter(Boolean);
  assert.ok(errors.length > 0, "found no errors");
  assert.deepEqual(errors.filter((text) => !text.startsWith("Error: ")), []);
});

test("a required control without an error says so, because Safari assumes it has one", async () => {
  const unmarked = await page
    .locator(":is(.thud-input, .thud-select):required:not([aria-invalid])")
    .evaluateAll((inputs) => inputs.map(({ outerHTML }) => outerHTML));
  assert.deepEqual(unmarked, []);
});

test("in high contrast mode, a disabled input or select looks different", async () => {
  const color = (id) => page.locator(`#${id}`).evaluate((element) => getComputedStyle(element).color);
  await page.emulateMedia({ forcedColors: "active" });
  const colors = await Promise.all(["answer", "email", "position", "round"].map(color));
  await page.emulateMedia({ forcedColors: "none" });
  const [input, enabledInput, select, enabledSelect] = colors;
  assert.notEqual(input, enabledInput);
  assert.notEqual(select, enabledSelect);
});

test("a select always has one arrow: the system's, or the browser's in high contrast mode", async () => {
  const arrow = () =>
    page.locator("#round").evaluate((element) => {
      const { appearance, backgroundImage } = getComputedStyle(element);
      return { browser: appearance !== "none", system: backgroundImage !== "none" };
    });
  const normal = await arrow();
  await page.emulateMedia({ forcedColors: "active" });
  const highContrast = await arrow();
  await page.emulateMedia({ forcedColors: "none" });
  assert.deepEqual(normal, { browser: false, system: true });
  assert.deepEqual(highContrast, { browser: true, system: false });
});

test("a hint and an error message work without a field around them", async () => {
  assert.equal((await exposed("played")).description, "Choose the round you heard it in.");
  assert.equal((await exposed("year")).description, "Error: Enter a year with four digits.");
});

test("filling in the empty error is enough to add it to the description", async () => {
  await page.locator("#slug-error").evaluate((element) => (element.textContent = "Error: Remove the space."));
  const { description } = await exposed("slug");
  await page.locator("#slug-error").evaluate((element) => (element.textContent = ""));
  assert.match(description, /week-12\. Error: Remove the space\.$/);
});

for (const mode of ["light", "dark"]) {
  test(`every part is readable on every surface in ${mode} mode, and its outline and focus ring stand out`, async () => {
    await page.evaluate((scheme) => (document.documentElement.style.colorScheme = scheme), mode);
    const failures = [];
    for (const surface of surfaces) {
      await page.evaluate((name) => document.body.style.setProperty("--surface", `var(--thud-${name})`), surface);
      const need = (minimum, one, two, what) => {
        const ratio = contrast(one, two);
        if (ratio < minimum) failures.push(`${what} on ${surface}: ${ratio.toFixed(2)}, needs ${minimum}`);
      };
      for (const text of await page.locator(".thud-label, .thud-hint, .thud-error").all()) {
        const { text: color, surface: behind, name } = await paint(text);
        need(4.5, color, behind, name);
      }
      // WCAG exempts disabled controls, but a locked answer still has to be read.
      for (const input of await page.locator(".thud-input, .thud-select").all()) {
        const { text, fill, border, surface: around, name } = await paint(input);
        need(4.5, text, fill, `text of ${name}`);
        need(3, border, around, `outline of ${name}`);
        need(3, border, fill, `inside of the outline of ${name}`);
        if (await input.isDisabled()) continue;
        await input.focus();
        const { ring, ringStyle, ringWidth } = await paint(input);
        if (ringStyle !== "solid" || ringWidth < 2) failures.push(`no focus ring on ${name}`);
        need(3, ring, around, `focus ring of ${name}`);
      }
    }
    assert.deepEqual(failures, []);
  });
}

/** Lays out some markup at phone width, and measures the elements that match. */
const measure = (html, selector) =>
  page.evaluate(
    ([markup, query]) => {
      const box = document.createElement("div");
      box.style.width = "320px";
      box.innerHTML = markup;
      document.body.append(box);
      const sizes = [...box.querySelectorAll(query)].map((element) => {
        const { width, height } = element.getBoundingClientRect();
        return { width, height, overflows: element.scrollWidth > element.clientWidth };
      });
      box.remove();
      return sizes;
    },
    [html, selector],
  );

test("an empty error takes up no space, including its gap", async () => {
  const field = (error) => `<div class="thud-field"><label class="thud-label">Name</label>${error}<input class="thud-input"></div>`;
  const [without] = await measure(field(""), ".thud-field");
  const [empty] = await measure(field('<p class="thud-error"></p>'), ".thud-field");
  const [filled] = await measure(field('<p class="thud-error">Enter a name.</p>'), ".thud-field");
  assert.equal(empty.height, without.height);
  assert.ok(filled.height > empty.height);
});

test("the error outline is thicker as well as red, and doesn't change the control's size", async () => {
  const width = (id) => page.locator(`#${id}`).evaluate((element) => parseFloat(getComputedStyle(element).borderTopWidth));
  assert.ok((await width("opens")) > (await width("slug")));
  for (const [tag, name] of [["input", "thud-input"], ["select", "thud-select"]]) {
    const [normal] = await measure(`<${tag} class="${name}"></${tag}>`, tag);
    const [invalid] = await measure(`<${tag} class="${name}" aria-invalid="true"></${tag}>`, tag);
    assert.deepEqual(invalid, normal);
  }
});

test("a field fits a phone-width container, even with long unbroken text", async () => {
  const long = "x".repeat(200);
  for (const tag of ["div", "fieldset"]) {
    const html = `<${tag} class="thud-field">
      <${tag === "div" ? "label" : "legend"} class="thud-label">${long}</${tag === "div" ? "label" : "legend"}>
      <p class="thud-hint">${long}</p><p class="thud-error">${long}</p>
      <input class="thud-input"><textarea class="thud-input"></textarea><input class="thud-input" type="datetime-local">
      <select class="thud-select"><option>A</option></select><select class="thud-select"><option>${long}</option></select>
    </${tag}>`;
    const [field] = await measure(html, ".thud-field");
    assert.deepEqual([field.width, field.overflows], [320, false], tag);
    for (const { width } of await measure(html, ".thud-input, .thud-select")) assert.equal(width, 320, tag);
  }
});

test("outside a field, a select is as wide as its longest option, and still fits its container", async () => {
  const select = (option) => `<div><select class="thud-select"><option>${option}</option></select></div>`;
  const [[short], [longer], [longest]] = await Promise.all(
    ["A", "Minor pentatonic", "x".repeat(200)].map((option) => measure(select(option), "select")),
  );
  assert.ok(short.width < longer.width && longer.width < 320);
  assert.equal(longest.width, 320);
});

test("every kind of one-line input, and a select, is as tall as a button", async () => {
  const types = ["text", "email", "password", "url", "tel", "search", "number", "date", "time", "datetime-local"];
  const html = types.map((type) => `<input class="thud-input" type="${type}">`).join("");
  const sizes = await measure(`${html}<textarea class="thud-input" rows="1"></textarea><select class="thud-select"></select>`, ".thud-input, .thud-select");
  const [button] = await measure('<button class="thud-button">Search</button>', "button");
  assert.deepEqual(
    sizes.map(({ height }) => height),
    sizes.map(() => button.height),
  );
});

test("a label looks the same, and sits as far from its hint, on a <label> and a <legend>", async () => {
  const look = (tag, label) =>
    page.evaluate(
      ([outer, inner]) => {
        const box = document.createElement("div");
        box.innerHTML = `<${outer} class="thud-field"><${inner} class="thud-label">Name</${inner}><p class="thud-hint">Hint</p></${outer}>`;
        document.body.append(box);
        const [name, hint] = [".thud-label", ".thud-hint"].map((query) => box.querySelector(query));
        const { font, color } = getComputedStyle(name);
        const top = name.getBoundingClientRect();
        const result = { font, color, left: top.left, height: top.height, gap: hint.getBoundingClientRect().top - top.bottom };
        box.remove();
        return result;
      },
      [tag, label],
    );
  assert.deepEqual(await look("fieldset", "legend"), await look("div", "label"));
});

test("a project's element styles don't reach the parts", async () => {
  const leaks = await page.locator(".thud-label, .thud-hint, .thud-error, .thud-input, .thud-select").evaluateAll((elements) =>
    elements
      .filter((element) => {
        const { color, fontStyle, marginTop, paddingLeft } = getComputedStyle(element);
        return color === "rgb(1, 2, 3)" || fontStyle === "italic" || marginTop === "40px" || paddingLeft === "40px";
      })
      .map(({ outerHTML }) => outerHTML),
  );
  assert.deepEqual(leaks, []);
});
