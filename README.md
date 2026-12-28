# Thudsystem

A design system for projects built with Astro, Svelte and React. The projects
share design tokens, CSS and an HTML contract, not a component framework.

Status: tokens only, not yet released. See [the plan](docs/plan.md) and
[the decisions behind it](docs/adr/).

## Using the tokens

Import `dist/tokens.css`, and set `color-scheme` so that colors follow the
reader's light or dark preference:

```css
@import "thudsystem/tokens.css";

:root {
  color-scheme: light dark;
}

body {
  color: var(--thud-foreground);
  background: var(--thud-background);
  font-family: var(--thud-font-text);
  font-size: var(--thud-fontsize-md);
  line-height: var(--thud-lineheight-md);
}
```

Without `color-scheme`, every color stays in its light version.

If no system token fits, define one in your project and point it at a ramp color.
Leave off the `--thud-` prefix, which is only for the system's own tokens:

```css
:root {
  --fretr-octave-1: var(--thud-command-200);
}
```

## Working on the system

```sh
npm install
npm test
```

`npm test` builds `dist/tokens.css` from the files in `tokens/`, then checks that:

- the type and spacing scales still follow their formulas
- the color pairs in `tokens/color-pairs.json` have enough contrast
- no token has been removed since the last release without a version change and a
  changelog entry

Commit `dist/` along with any change to `tokens/`.
