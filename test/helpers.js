import { readFileSync } from "node:fs";

/** Reads a stylesheet into a map of custom property name to raw value. */
export function parseTokens(css) {
  return new Map([...css.matchAll(/--thud-([\w-]+):\s*([^;]+);/g)].map(([, name, value]) => [name, value]));
}

export const readTokens = () => parseTokens(readFileSync(new URL("../dist/tokens.css", import.meta.url), "utf8"));

/** Follows var() references, and picks the light or dark side of light-dark(). */
export function resolve(tokens, name, mode) {
  const value = tokens.get(name);
  if (value === undefined) throw new Error(`Unknown token: ${name}`);
  const pair = /^light-dark\((var\([^)]+\)|\w+\([^)]*\)), (.+)\)$/.exec(value);
  const chosen = pair ? pair[mode === "light" ? 1 : 2] : value;
  const reference = /^var\(--thud-([\w-]+)\)$/.exec(chosen);
  return reference ? resolve(tokens, reference[1], mode) : chosen;
}

/** Relative luminance of an oklch() color, clipped to sRGB. */
function luminance(color) {
  const [L, C, H] = /^oklch\(([^)]+)\)$/.exec(color)[1].split(" ").map(Number);
  const hue = (H * Math.PI) / 180;
  const a = C * Math.cos(hue);
  const b = C * Math.sin(hue);
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  const clip = (x) => Math.min(1, Math.max(0, x));
  const red = clip(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s);
  const green = clip(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s);
  const blue = clip(-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s);
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

/** WCAG 2 contrast ratio between two oklch() colors. */
export function contrast(one, two) {
  const [dark, light] = [luminance(one), luminance(two)].sort((x, y) => x - y);
  return (light + 0.05) / (dark + 0.05);
}
