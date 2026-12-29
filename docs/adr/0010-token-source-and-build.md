# 10. Token source and build

- Status: Accepted
- Date: 2026-12-28

## Context

[ADR 2](0002-share-tokens-css-and-html.md) says tokens are generated from one
source. The source format and the tool both need choosing. The live site's
semantic colors use `light-dark()`, which lets an inverted region work by changing
`color-scheme` alone.

## Decision

- The source is JSON in the Design Tokens Community Group format, version
  2025.10, in `tokens/`. A resolver file combines the light and dark values.
- [Terrazzo](https://terrazzo.app) reads and validates the source.
- A small plugin in this repository writes the CSS. It keeps references between
  tokens as `var()`, and combines light and dark values into `light-dark()`.

## Consequences

- The source is a standard format that other tools can read.
- The output is one `:root` block of custom properties, with no second block for
  dark mode.
- A project has to set `color-scheme`. Without it, `light-dark()` always gives the
  light value.
- The format stores sizes as plain numbers, so the type scale's formula becomes a
  test instead of a calculation in the browser.
- The plugin is ours to maintain.

## Alternatives considered

- **Terrazzo's own CSS plugin.** It works, but writes every token twice, once per
  theme, and has no `light-dark()` option.
- **Style Dictionary.** The longest-established tool. Its default CSS output
  turned the OKLCH colors into hex, and `light-dark()` would need custom code
  there too.
- **A script with no tool.** Little code, but we would also have to write the
  validation.
