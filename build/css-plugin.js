// Writes one CSS custom property per token. A token whose value differs between
// themes becomes light-dark(light, dark).
const PREFIX = "--thud-";
const name = (id) => PREFIX + id.replaceAll(".", "-");
const generic = new Set(["sans-serif", "serif", "monospace", "system-ui"]);

function literal({ $type, $value: v }) {
  switch ($type) {
    case "color": return `oklch(${v.components.join(" ")})`;
    case "dimension": return v.value === 0 ? "0" : `${v.value}${v.unit}`;
    case "number": return String(v);
    case "fontFamily": return [v].flat().map((f) => (generic.has(f) ? f : `"${f}"`)).join(", ");
    default: throw new Error(`No CSS output for token type "${$type}"`);
  }
}
const alias = (t) => /^\{(.+)\}$/.exec(t.originalValue?.$value ?? "")?.[1];
const css = (t) => (alias(t) ? `var(${name(alias(t))})` : literal(t));

export default function cssPlugin() {
  return {
    name: "thud-css",
    async build({ resolver, outputFile }) {
      const light = resolver.apply({ theme: "light" });
      const dark = resolver.apply({ theme: "dark" });
      const lines = Object.keys(light).map((id) => {
        const [l, d] = [css(light[id]), css(dark[id])];
        return `  ${name(id)}: ${l === d ? l : `light-dark(${l}, ${d})`};`;
      });
      // Colors too vivid for an sRGB screen carry a tuned "hex" fallback, used in
      // place of the browser's own clipping, which would shift the color.
      const fallbacks = Object.values(light)
        .filter((token) => token.originalValue?.$value?.hex)
        .map((token) => `    ${name(token.id)}: ${token.originalValue.$value.hex};`);
      const narrow = fallbacks.length
        ? `\n@media not all and (color-gamut: p3) {\n  :root {\n${fallbacks.join("\n")}\n  }\n}\n`
        : "";
      outputFile("tokens.css", `/* Generated from tokens/ by npm run build. Do not edit. */\n:root {\n${lines.join("\n")}\n}\n${narrow}`);
    },
  };
}
