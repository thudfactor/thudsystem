import assert from "node:assert/strict";
import { test } from "node:test";
import { readTokens } from "./helpers.js";

// The formulas behind the scales in ADRs 8 and 11. The token files store plain
// sizes, so these tests are what keeps the sizes and the formulas in step.
const BASE = 1.25;
const RATIO = 1.25;
const RHYTHM = 2; // base font size (1.25rem) times base line height (1.6)

const tokens = readTokens();
const rem = (name) => parseFloat(tokens.get(name));

test("each type size is the ratio times the one before it", () => {
  const steps = ["xs", "sm", "md", "lg", "xl", "2xl", "3xl", "4xl"];
  steps.forEach((step, i) => {
    assert.equal(rem(`fontsize-${step}`), BASE * RATIO ** (i - 2), step);
  });
});

test("each space is a multiple of the rhythm unit", () => {
  const multiples = { "3xs": 0.125, "2xs": 0.25, xs: 0.5, sm: 0.75, md: 1, lg: 1.5, xl: 2, "2xl": 3, "3xl": 4 };
  for (const [step, multiple] of Object.entries(multiples)) {
    assert.equal(rem(`space-${step}`), multiple * RHYTHM, step);
  }
});

test("each corner radius is twice the one before it", () => {
  const steps = { sm: 0.5, md: 1, lg: 2 };
  for (const [step, size] of Object.entries(steps)) {
    assert.equal(tokens.get(`radius-${step}`), `${size}rem`, step);
  }
});
