import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { after, before, test } from "node:test";
import { chromium } from "playwright";

const docs = readFileSync(new URL("../docs/components/field.md", import.meta.url), "utf8");

// As with the button, the documentation's examples are the fixtures.
const examples = [...docs.matchAll(/^```html\n([\s\S]+?)^```/gm)].map(([, html]) => html).join("\n");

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

/** The text and attributes written in each example field. */
const written = () =>
  page.locator(".thud-field").evaluateAll((fields) =>
    fields.map((field) => {
      const text = (part) => field.querySelector(`.thud-field-${part}`)?.textContent ?? "";
      return { id: field.querySelector(".thud-input").id, label: text("label"), hint: text("hint"), error: text("error") };
    }),
  );

test("every field is named by its label alone, and described by its hint and then its error", async () => {
  const fields = await written();
  assert.ok(fields.length > 0, "found no examples");
  for (const { id, label, hint, error } of fields) {
    const { name, description } = await exposed(id);
    assert.equal(name, label);
    assert.equal(description, [hint, error].filter(Boolean).join(" "), label);
  }
});

test("a field is marked invalid exactly when it has an error", async () => {
  for (const { id, label, error } of await written()) {
    assert.equal((await exposed(id)).invalid, error ? "true" : "false", label);
  }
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
test.todo("a project's own input, label and paragraph styles don't leak in");
