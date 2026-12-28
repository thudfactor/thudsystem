import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { contrast, readNarrowTokens, readTokens, resolve } from "./helpers.js";

// Vivid colors look different on wide-gamut (P3) and sRGB screens, so check both.
const screens = [
  { name: "P3", tokens: readTokens(), clip: false },
  { name: "sRGB", tokens: readNarrowTokens(), clip: true },
];
const { minimum: standard, groups } = JSON.parse(readFileSync(new URL("../tokens/color-pairs.json", import.meta.url), "utf8"));

test("the contrast calculation matches known values", () => {
  assert.equal(contrast("oklch(1 0 0)", "oklch(0 0 0)").toFixed(1), "21.0");
  assert.equal(contrast("oklch(1 0 0)", "oklch(1 0 0)").toFixed(1), "1.0");
  assert.equal(contrast("#767676", "#ffffff").toFixed(2), "4.54");
});

for (const { name, tokens, clip } of screens) {
  for (const mode of ["light", "dark"]) {
    test(`documented color pairs meet their minimum contrast in ${mode} mode on ${name} screens`, () => {
      const failures = groups.flatMap(({ color, on, minimum = standard }) =>
        color.flatMap((foreground) =>
          on.flatMap((background) => {
            const ratio = contrast(resolve(tokens, foreground, mode), resolve(tokens, background, mode), { clip });
            return ratio < minimum ? [`${foreground} on ${background}: ${ratio.toFixed(2)}, needs ${minimum}`] : [];
          }),
        ),
      );
      assert.deepEqual(failures, []);
    });
  }
}
