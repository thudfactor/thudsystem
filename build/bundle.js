// Joins the tokens and every component's CSS into the one file that projects import.
// Runs after Terrazzo has written dist/tokens.css.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const root = new URL("../", import.meta.url);
const read = (path) => readFileSync(new URL(path, root), "utf8").trim();

const components = readdirSync(new URL("components/", root)).filter((file) => file.endsWith(".css")).sort();
const parts = [
  "/* Generated from tokens/ and components/ by npm run build. Do not edit. */",
  read("dist/tokens.css"),
  ...components.map((file) => read(`components/${file}`)),
];

writeFileSync(new URL("dist/thudsystem.css", root), `${parts.join("\n\n")}\n`);
