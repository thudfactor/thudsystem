/** @type {import('stylelint').Config} */
export default {
  extends: ["stylelint-config-standard"],
  plugins: ["stylelint-plugin-use-baseline"],
  rules: {
    // ADR 4: the system's CSS must be Baseline Widely Available.
    "plugin/use-baseline": [true, { available: "widely", severity: "error" }],
    // A leading underscore marks a component's private properties.
    "custom-property-pattern": "^(_|thud-)[a-z0-9-]+$",
  },
};
