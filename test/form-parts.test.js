import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { after, before, test } from "node:test";
import { chromium } from "playwright";

// As with the button, the documentation's examples are the fixtures.
const examples = ["label", "hint", "error-message", "text-input", "field"]
  .map((name) => readFileSync(new URL(`../docs/components/${name}.md`, import.meta.url), "utf8"))
  .flatMap((docs) => [...docs.matchAll(/^```html\n([\s\S]+?)^```/gm)])
  .map(([, html]) => html)
  .join("\n");

let browser;
let page;
let devtools;

before(async () => {
  browser = await chromium.launch();
  page = await browser.newPage();
  await page.setContent(`<!doctype html><html lang="en"><title>Fields</title>${examples}`);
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

test("a hint and an error message work without a field around them", async () => {
  assert.equal((await exposed("played")).description, "Choose the round you heard it in.");
  assert.equal((await exposed("year")).description, "Enter a year with four digits.");
});

test("filling in the empty error is enough to add it to the description", async () => {
  await page.locator("#slug-error").evaluate((element) => (element.textContent = "Remove the space."));
  const { description } = await exposed("slug");
  await page.locator("#slug-error").evaluate((element) => (element.textContent = ""));
  assert.match(description, /week-12\. Remove the space\.$/);
});

// To write with the CSS.
for (const mode of ["light", "dark"]) {
  test.todo(`label, hint, error and typed text are readable on every surface in ${mode} mode`);
  test.todo(`the outline, error outline and focus ring stand out from every surface in ${mode} mode`);
}
test.todo("an empty error takes up no space, including its gap");
test.todo("the error outline differs from the normal one without relying on color");
test.todo("a field fills its container, and never overflows a phone-width one");
test.todo("a long unbroken error or hint wraps");
test.todo("input, date input and one-line textarea are the same height");
test.todo("a control beside a button is the same height as the button");
test.todo("a label looks the same on a <label> and a <legend>");
test.todo("a project's own input, label and paragraph styles don't leak in");
