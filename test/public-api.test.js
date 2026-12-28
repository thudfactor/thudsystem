import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { parseTokens, readTokens } from "./helpers.js";

const git = (...args) => execFileSync("git", args, { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

function lastRelease() {
  try {
    return git("describe", "--tags", "--abbrev=0", "--match", "v*");
  } catch {
    return null;
  }
}

/** Token names removed without the version or changelog that ADR 6 requires. */
export function undeclaredRemovals({ before, after, from, to, changelog }) {
  const removed = [...before.keys()].filter((name) => !after.has(name));
  const [oldMajor, oldMinor] = from.split(".").map(Number);
  const [major, minor] = to.split(".").map(Number);
  const allowed = major > oldMajor || (major === 0 && minor > oldMinor);
  return allowed ? removed.filter((name) => !changelog.includes(`--thud-${name}`)) : removed;
}

test("removals need a major version, or a minor one before 1.0, and a changelog entry", () => {
  const before = new Map([["a", "1"], ["b", "1"]]);
  const after = new Map([["a", "1"]]);
  const check = (from, to, changelog = "") => undeclaredRemovals({ before, after, from, to, changelog });
  assert.deepEqual(check("1.0.0", "1.1.0", "--thud-b"), ["b"]);
  assert.deepEqual(check("1.0.0", "2.0.0"), ["b"]);
  assert.deepEqual(check("1.0.0", "2.0.0", "--thud-b"), []);
  assert.deepEqual(check("0.1.0", "0.1.1", "--thud-b"), ["b"]);
  assert.deepEqual(check("0.1.0", "0.2.0", "--thud-b"), []);
});

const tag = lastRelease();

test("no token has disappeared since the last release", { skip: tag ? false : "no release yet" }, () => {
  const removals = undeclaredRemovals({
    before: parseTokens(git("show", `${tag}:dist/tokens.css`)),
    after: readTokens(),
    from: tag.slice(1),
    to: JSON.parse(read("package.json")).version,
    changelog: read("CHANGELOG.md"),
  });
  assert.deepEqual(removals, []);
});
