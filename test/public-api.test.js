import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { parseClasses, parseTokens } from "./helpers.js";

const root = new URL("../", import.meta.url);
const git = (...args) =>
  execFileSync("git", args, { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
const read = (path) => readFileSync(new URL(path, root), "utf8");

function lastRelease() {
  try {
    return git("describe", "--tags", "--abbrev=0", "--match", "v*");
  } catch {
    return null;
  }
}

/** Every public name: tokens, class names, and the data attributes used with each class. */
export const publicNames = ({ tokens, components }) => [
  ...[...parseTokens(tokens).keys()].map((name) => `--thud-${name}`),
  ...components.flatMap((css) => [...parseClasses(css)]),
];

/** The part of the changelog written since a release. */
export function entriesSince(changelog, version) {
  const heading = changelog.split("\n").findIndex((line) => line.split(" ")[0] === "##" && line.split(" ")[1] === version);
  if (heading === -1) throw new Error(`The changelog has no "## ${version}" heading`);
  return changelog.split("\n").slice(0, heading).join("\n");
}

/** Whether the text has this exact name, and not only a longer one that contains it. */
const mentions = (text, name) => text.split(name).slice(1).some((rest) => !/^[\w[-]/.test(rest));

/** Public names removed without the version or changelog entry that ADR 6 requires. */
export function undeclaredRemovals({ before, after, from, to, changelog }) {
  const gone = new Set(before.filter((name) => !after.includes(name)));
  // Removing a class removes its attributes too, so only the class has to be listed.
  const removed = [...gone].filter((name) => !name.includes("[") || !gone.has(name.split("[")[0]));

  const [oldMajor, oldMinor] = from.split(".").map(Number);
  const [major, minor] = to.split(".").map(Number);
  const allowed = major > oldMajor || (major === 0 && minor > oldMinor);
  if (!allowed || !removed.length) return removed;

  const entries = entriesSince(changelog, from);
  return removed.filter((name) => !mentions(entries, name));
}

const changelog = (entry) => `# Changelog\n\n## Next\n\n${entry}\n\n## 1.0.0 (2027-01-01)\n\n## 0.1.0 (2026-12-31)\n\nAdded --thud-b.\n`;

test("removals need a major version, or a minor one before 1.0, and a changelog entry", () => {
  const check = (from, to, entry = "") =>
    undeclaredRemovals({ before: ["--thud-a", "--thud-b"], after: ["--thud-a"], from, to, changelog: changelog(entry) });
  assert.deepEqual(check("1.0.0", "1.1.0", "--thud-b"), ["--thud-b"]);
  assert.deepEqual(check("1.0.0", "2.0.0"), ["--thud-b"]);
  assert.deepEqual(check("1.0.0", "2.0.0", "--thud-b"), []);
  assert.deepEqual(check("0.1.0", "0.1.1", "--thud-b"), ["--thud-b"]);
  assert.deepEqual(check("0.1.0", "0.2.0", "--thud-b"), []);
});

test("a changelog entry has to be new, and give the exact name", () => {
  const check = (name, entry) =>
    undeclaredRemovals({ before: [name], after: [], from: "0.1.0", to: "0.2.0", changelog: changelog(entry) });
  assert.deepEqual(check("--thud-b", ""), ["--thud-b"], "0.1.0 mentions it, but that entry is about adding it");
  assert.deepEqual(check("--thud-b", "Removed `--thud-b-2`."), ["--thud-b"]);
  assert.deepEqual(check("--thud-b", "Removed `--thud-b-2` and `--thud-b`."), []);
  assert.deepEqual(check(".thud-b", 'Removed `.thud-b[data-size="small"]`.'), [".thud-b"]);
  assert.throws(() => entriesSince("# Changelog", "0.1.0"), /no "## 0.1.0" heading/);
});

test("a removed class covers its attributes, but a removed attribute has to be listed", () => {
  const before = [".thud-b", '.thud-b[data-size="small"]'];
  const check = (after) =>
    undeclaredRemovals({ before, after, from: "0.1.0", to: "0.2.0", changelog: changelog("Removed `.thud-b`.") });
  assert.deepEqual(check([]), []);
  assert.deepEqual(check([".thud-b"]), ['.thud-b[data-size="small"]']);
});

test("class names and data attributes are found wherever a stylesheet uses them", () => {
  const css = `
    /* .thud-comment */
    .thud-a:where([data-variant="link"][data-tone=danger]:not(:disabled)) { color: red }
    .thud-a, .thud-b[data-open]::after { color: red }
    @media (forced-colors: active) { .thud-c > .thud-d:is([data-state="busy"], [aria-busy="true"]) { color: red } }
    .thud-e { --_fill: red; &[data-size="small"] { color: red } @media print { &:where([data-size="large"]) { color: red } } }
    @keyframes thud-spin { from { opacity: 0 } }`;
  assert.deepEqual([...parseClasses(css)].sort(), [
    ".thud-a",
    '.thud-a[data-tone="danger"]',
    '.thud-a[data-variant="link"]',
    ".thud-b",
    ".thud-b[data-open]",
    ".thud-c",
    ".thud-d",
    '.thud-d[data-state="busy"]',
    ".thud-e",
    '.thud-e[data-size="large"]',
    '.thud-e[data-size="small"]',
  ]);
});

const tag = lastRelease();

test("nothing public has disappeared since the last release", { skip: tag ? false : "no release yet" }, () => {
  const released = git("ls-tree", "--name-only", tag, "components/").split("\n").filter((path) => path.endsWith(".css"));
  const current = readdirSync(new URL("components/", root)).filter((file) => file.endsWith(".css"));

  const removals = undeclaredRemovals({
    before: publicNames({
      tokens: git("show", `${tag}:dist/tokens.css`),
      components: released.map((path) => git("show", `${tag}:${path}`)),
    }),
    after: publicNames({
      tokens: read("dist/tokens.css"),
      components: current.map((file) => read(`components/${file}`)),
    }),
    from: tag.slice(1),
    to: JSON.parse(read("package.json")).version,
    changelog: read("CHANGELOG.md"),
  });
  assert.deepEqual(removals, [], `ADR 6: raise the version, and list these names in the changelog: ${removals.join(", ")}`);
});
