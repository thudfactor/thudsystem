import { defineConfig } from "@terrazzo/cli";
import cssPlugin from "./build/css-plugin.js";

export default defineConfig({
  tokens: ["./tokens/thudsystem.resolver.json"],
  outDir: "./dist",
  plugins: [cssPlugin()],
});
