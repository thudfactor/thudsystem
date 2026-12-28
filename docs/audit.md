# Audit of the five projects

Taken 2026-12-27 from each repository's default branch, by searching the source
and linting the CSS. Content files and unused palettes were left out. Counts are
approximate, and nothing was checked visually.

## Stacks and styling

| Project | Framework | Styling | Custom properties defined |
|---|---|---|---|
| `thudfactor` | Astro 7, some Svelte 5 | Layered CSS (CUBE) | About 190, mostly palette |
| `ten-tunes` | SvelteKit, Svelte 5 | Global and scoped CSS | 6 |
| `expanding-notan` | Svelte 5 | Global and scoped CSS | 8 |
| `mazes` | React 19 | styled-components | 7, mostly shadows |
| `fretr` | React 19 | Tailwind 3 | None |

## Shared controls

Files containing each element:

| Element | `thudfactor` | `ten-tunes` | `expanding-notan` | `mazes` | `fretr` |
|---|---|---|---|---|---|
| Button | Yes | Yes | Yes | Yes | No |
| Select | Yes | Yes | No | No | Yes |
| Dialog | Yes | Yes | Yes | No | No |
| Text or choice input | Yes | Yes | Yes | Yes | No |

- **Button** is the clearest need. At least 13 files in `ten-tunes` style their
  own. `expanding-notan` has the most complete version, with primary, danger,
  ghost and large variants.
- **Select** is the only one of the three planned components that already appears
  in Astro, Svelte and React.
- **Dialog** has no React user yet. It appears in Astro and Svelte, which is
  enough to meet the two-framework condition in
  [ADR 3](adr/0003-when-to-use-a-custom-element.md).

## What the live site offers as tokens

- **Color:** six ramps in OKLCH, with semantic tokens for foreground, background,
  accents, surfaces and links. Four ramps are in use: `sciences`, `engineering`,
  `command` and `italian-grape`. No references to `oceans-embrace` or
  `smoky-studio` turned up.
- **Type:** a ratio-based scale with eight sizes, and matching line heights.
- **Space:** a scale derived from the base font size and line height.
- **Borders:** three widths.
- **Missing:** border radius, shadow, motion, focus style, and status colors such
  as danger. Radius is set by hand in at least a dozen ways, and the other projects
  need focus and danger styles.

## Decisions the tokens will need

- **Default size.** The live site's body text is `1.25rem`, which suits reading.
  The other projects are apps, with body text at the browser default of `1rem` and
  controls mostly at `0.8125rem` to `0.875rem`. The live scale already has steps
  at `0.8rem` and `1rem`, so the scale itself can be shared. What differs is which
  step each project uses for body text and controls.
- **Spacing gap.** The live spacing scale has `0.25`, `0.5`, `1`, `1.5` and
  `2rem`, which `ten-tunes` also uses. It has nothing at `0.75rem`, the value
  `ten-tunes` uses most.
- **Names.** Short names risk collisions. `expanding-notan` already defines
  `--accent` and `--surface`. See [ADR 9](adr/0009-token-names-and-what-is-public.md).

## Defects found along the way

In `thudfactor/src/styles/layers/elements.css`:

- **Link hover color.** It uses `--link-decoration-hover`, but the token is named
  `--link-hover-decoration`, so the declaration has no effect as intended.
- **Stray character.** Line 106 reads `w &:first-of-type`, which looks like a typo.

Also in `thudfactor`:

- **Dialog.** `Dialog.astro` finds its element with
  `document.querySelector("dialog")`, so its script handles only the first dialog
  on a page.
- **Linting.** `.stylelintrc.yaml` requires a `tdbc-` prefix that no style uses,
  and Stylelint isn't installed.
