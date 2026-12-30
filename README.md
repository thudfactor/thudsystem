# Thudsystem

A design system for projects built with Astro, Svelte and React. The projects
share design tokens, CSS and an HTML contract, not a component framework.

Status: early. It has tokens, a button, and the parts of a form field. The
[changelog](CHANGELOG.md) lists what has been released. See also [the plan](docs/plan.md)
and [the decisions behind it](docs/adr/).

## Using it in a project

Install it from GitHub, at the release you want:

```sh
npm install github:thudfactor/thudsystem#v0.1.0
```

Import the stylesheet, which has the tokens and every component. Set `color-scheme` so
that colors follow the reader's light or dark preference:

```css
@import "thudsystem/thudsystem.css";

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

If your project uses cascade layers, import it into one that comes after your element
styles: `@import "thudsystem/thudsystem.css" layer(components);`

If you want only the tokens, import `thudsystem/tokens.css` instead.

### A dark region on a light page

To switch one region, set `color-scheme` on it, and set `background` and `color` again,
even though the tokens are the same ones the page uses:

```css
.dark-region {
  color-scheme: dark;
  color: var(--thud-foreground);
  background: var(--thud-background);
}
```

Without the `color` line, the text can disappear. The tokens switch inside the region,
but `color` is inherited from the page as a finished color, which doesn't. Any other
color that inherits, such as `accent-color`, `caret-color`, `fill` or `stroke`, needs
the same. The system's components set their own `color`, so they switch without help.

If no system token fits, define one in your project and point it at a ramp color.
Leave off the `--thud-` prefix, which is only for the system's own tokens:

```css
:root {
  --fretr-octave-1: var(--thud-command-200);
}
```

## Using a component

Write the markup from its documentation:

- [Button](docs/components/button.md)
- [Field](docs/components/field.md), which arranges a control with these parts:
  - [Label](docs/components/label.md)
  - [Hint](docs/components/hint.md)
  - [Error message](docs/components/error-message.md)
  - [Text input](docs/components/text-input.md)
  - [Select](docs/components/select.md)

## Seeing the components

They are at <https://thudfactor.github.io/thudsystem/>, as they are on `main`. To see your
own changes:

```sh
npm install
npm run storybook
```

This opens every component on its own at <http://localhost:6006>, in light or dark, next
to its documentation. The "About" page explains how Storybook works with plain HTML.

The examples come from the HTML in `docs/components/`, so edit them there. A new example
also needs a story: one line in the component's file in `stories/`, naming the heading the
example is under. `npm test` fails if one is missing.

## Working on the system

```sh
npm install
npm test
```

`npm run build` writes `dist/tokens.css` from the files in `tokens/`, then joins it with
every file in `components/` to make `dist/thudsystem.css`. `npm test` runs the build,
checks that the CSS follows
[the browser-support policy](docs/adr/0004-baseline-widely-available.md), then tests that:

- the type and spacing scales still follow their formulas
- the color pairs in `tokens/color-pairs.json` have enough contrast
- no import path, token, class name or `data-` attribute has been removed since the last release
  without a version change and a changelog entry that gives its exact name
- the examples in each component's documentation have enough contrast, a visible
  focus ring and a large enough target, in a real browser
- the Storybook builds, and has a story for each of those examples

The browser tests need Chromium. Install it once with
`npx playwright install chromium`.

Commit `dist/` along with any change to `tokens/` or `components/`.

## License

[All rights reserved](LICENSE). This repository is public so that people can read it. It
isn't open source, and using any part of it needs written permission.
