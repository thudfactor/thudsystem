import { readFileSync } from "node:fs";
import postcss from "postcss";
import selectorParser from "postcss-selector-parser";

/** Reads a stylesheet into a map of custom property name to raw value. */
export function parseTokens(css) {
  return new Map([...css.matchAll(/--thud-([\w-]+):\s*([^;]+);/g)].map(([, name, value]) => [name, value]));
}

/**
 * The class names in a stylesheet, and the data attributes used with each one, written
 * as selectors: `.thud-button` and `.thud-button[data-size="small"]`.
 */
export function parseClasses(css) {
  const names = new Set();

  const visit = (container, inherited) => {
    container.each((node) => {
      if (node.type === "atrule" && node.nodes && !node.name.endsWith("keyframes")) visit(node, inherited);
      if (node.type !== "rule") return;

      const found = [];
      selectorParser((root) => {
        root.each((selector) => {
          // An attribute belongs to the class before it. In a nested rule such as
          // &[data-size="small"], that is a class of the rule around it.
          let owners = inherited;
          selector.walk((part) => {
            if (part.type === "class") {
              owners = [`.${part.value}`];
              found.push(...owners);
              names.add(owners[0]);
            }
            if (part.type === "attribute" && part.attribute.startsWith("data-")) {
              const value = part.value === undefined ? "" : `${part.operator}"${part.value}"`;
              for (const owner of owners) names.add(`${owner}[${part.attribute}${value}]`);
            }
          });
        });
      }).processSync(node.selector);

      visit(node, found.length ? found : inherited);
    });
  };

  visit(postcss.parse(css), []);
  return names;
}

const [main, narrow = ""] = readFileSync(new URL("../dist/tokens.css", import.meta.url), "utf8").split("@media");

/** The tokens as a wide-gamut (P3) screen sees them. */
export const readTokens = () => parseTokens(main);

/** The tokens as an sRGB screen sees them, with the tuned fallbacks applied. */
export const readNarrowTokens = () => new Map([...parseTokens(main), ...parseTokens(narrow)]);

/** Follows var() references, and picks the light or dark side of light-dark(). */
export function resolve(tokens, name, mode) {
  const value = tokens.get(name);
  if (value === undefined) throw new Error(`Unknown token: ${name}`);
  const pair = /^light-dark\((var\([^)]+\)|\w+\([^)]*\)), (.+)\)$/.exec(value);
  const chosen = pair ? pair[mode === "light" ? 1 : 2] : value;
  const reference = /^var\(--thud-([\w-]+)\)$/.exec(chosen);
  return reference ? resolve(tokens, reference[1], mode) : chosen;
}

/** Relative luminance of a color. With clip, colors outside sRGB are cut off the way browsers do it. */
function luminance(color, clip) {
  const [red, green, blue] = color.startsWith("#") ? linearFromHex(color) : linearFromOklch(color);
  const limit = (x) => (clip ? Math.min(1, Math.max(0, x)) : x);
  return 0.2126 * limit(red) + 0.7152 * limit(green) + 0.0722 * limit(blue);
}

function linearFromHex(hex) {
  return [1, 3, 5].map((i) => {
    const channel = parseInt(hex.slice(i, i + 2), 16) / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
}

function linearFromOklch(color) {
  const [L, C, H] = /^oklch\(([^)]+)\)$/.exec(color)[1].split(" ").map(Number);
  const hue = (H * Math.PI) / 180;
  const a = C * Math.cos(hue);
  const b = C * Math.sin(hue);
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ];
}

/** WCAG 2 contrast ratio between two colors. */
export function contrast(one, two, { clip = true } = {}) {
  const [dark, light] = [luminance(one, clip), luminance(two, clip)].sort((x, y) => x - y);
  return (light + 0.05) / (dark + 0.05);
}

/**
 * The HTML examples from components' documentation. They are the test fixtures, so
 * they can't fall out of step with the CSS.
 */
export const readExamples = (...components) =>
  components
    .map((name) => readFileSync(new URL(`../docs/components/${name}.md`, import.meta.url), "utf8"))
    .flatMap((docs) => [...docs.matchAll(/^```html\n([\s\S]+?)^```/gm)])
    .map(([, html]) => html)
    .join("\n");

/** Colors as they are painted, with transparent layers flattened onto the page. */
export const paint = (locator) =>
  locator.evaluate((element) => {
    const context = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
    const flatten = (...layers) => {
      for (const color of layers) {
        context.fillStyle = color;
        context.fillRect(0, 0, 1, 1);
      }
      const channels = [...context.getImageData(0, 0, 1, 1).data].slice(0, 3);
      return `#${channels.map((channel) => channel.toString(16).padStart(2, "0")).join("")}`;
    };
    const style = getComputedStyle(element);
    const surface = getComputedStyle(document.body).backgroundColor;
    return {
      surface: flatten(surface),
      fill: flatten(surface, style.backgroundColor),
      text: flatten(surface, style.backgroundColor, style.color),
      border: flatten(surface, style.borderTopColor),
      ring: flatten(surface, style.outlineColor),
      ringStyle: style.outlineStyle,
      ringWidth: parseFloat(style.outlineWidth),
      name: element.outerHTML,
      variant: element.dataset.variant ?? "outlined",
    };
  });
