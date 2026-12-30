import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { createServer } from "node:http";
import { extname } from "node:path";
import { after, before, test } from "node:test";
import { chromium } from "playwright";
import { readExamples } from "./helpers.js";

const site = new URL("../storybook-static/", import.meta.url);
const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json" };
const pages = Object.values(JSON.parse(readFileSync(new URL("index.json", site), "utf8")).entries);
const components = readdirSync(new URL("../components/", import.meta.url)).map((file) => file.replace(".css", ""));

let browser;
let page;
let server;

before(async () => {
  server = createServer(async (request, response) => {
    const path = `.${new URL(request.url, "http://localhost").pathname}`;
    try {
      const body = await readFile(new URL(path, site));
      response.writeHead(200, { "content-type": types[extname(path)] ?? "application/octet-stream" }).end(body);
    } catch {
      response.writeHead(404).end();
    }
  });
  await new Promise((done) => server.listen(0, done));
  browser = await chromium.launch();
  page = await browser.newPage();
});

after(async () => {
  await browser?.close();
  server?.close();
});

/** Opens one page of the Storybook, and fails with Storybook's own message if it breaks. */
async function open(id, viewMode, globals = "") {
  await page.goto(`http://localhost:${server.address().port}/iframe.html?id=${id}&viewMode=${viewMode}&globals=${globals}`);
  const root = viewMode === "docs" ? "#storybook-docs" : "#storybook-root";
  await page.locator(`${root} > *, .sb-show-errordisplay`).first().waitFor({ state: "attached" });
  const broken = await page.locator(".sb-show-errordisplay #error-message").allTextContents();
  assert.deepEqual(broken, [], id);
}

test("every story opens", async () => {
  const stories = pages.filter(({ type }) => type === "story");
  assert.ok(stories.length > 0, "found no stories");
  for (const { id } of stories) await open(id, "story");
});

for (const component of components) {
  test(`the ${component} page shows every example in its documentation, live`, async () => {
    await open(`components-${component}--docs`, "docs");
    const examples = readExamples(component).match(/class="thud-/g);
    await page.locator('.docs-story [class^="thud-"]').nth(examples.length - 1).waitFor({ state: "attached" });
    assert.equal(await page.locator('.docs-story [class^="thud-"]').count(), examples.length);
  });
}

test("the toolbar's light and dark settings reach the components", async () => {
  const background = async (scheme) => {
    await open("components-button--outlined", "story", `colorScheme:${scheme}`);
    return page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  };
  assert.notEqual(await background("light"), await background("dark"));
});
