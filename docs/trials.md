# What the first two trials showed

Date: 2026-12-28. The tokens were tried on a `thudsystem-tokens` branch in
`fretr` (Astro/React, Tailwind) and `ten-tunes` (SvelteKit, plain CSS).

## The scales hold up

- [ADR 8](adr/0008-one-type-and-spacing-scale.md) named dense screens in
  `ten-tunes` as a risk. No page scrolls sideways at 1280px or 390px. On a phone,
  the scrolling tables need 6 to 21px more width than before.
- Most pages are 5 to 35% taller, so long lists take more scrolling.
- Nothing needed a `0.75rem` space. It became `2xs` in gaps and `xs` in padding.

## Tokens to consider adding

| Missing | `ten-tunes` | `fretr` | Suggestion |
|---|---|---|---|
| Corner radius | `0.375rem`, 27 times | `rounded-md`, the same `0.375rem` | Add it |
| Border color | `--tunes-border`, 20 uses | Uses `--fretr-wire`, the same gray in light mode, for some edges | Add it, after checking the purposes match |
| Muted text | `--tunes-muted`, 32 uses | None | Wait for a second project |
| Danger | `--tunes-danger`, 11 uses | None | Wait for a second project |

`smoky-studio-600` is too light for text on `surface-1` (4.12:1), so muted text
needs `smoky-studio-700` in light mode.

## What tokens don't fix

- **Buttons.** 15 `ten-tunes` files contain buttons, and all 15 style their own
  buttons. Some still have the browser's gray background and others a system
  color, on the same site.
- **Form controls.** Text fields and selects mostly keep the browser's colors,
  which look out of place on the dark blue background.
- **Notices.** The box with a thick left border is written out 10 times.

These support starting step 3 with the button, and suggest adding text fields
and notices to the list.
