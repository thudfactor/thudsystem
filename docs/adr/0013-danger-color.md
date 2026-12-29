# 13. One color for danger

- Status: Accepted
- Date: 2026-12-28

## Context

Three projects mark errors or destructive actions, each with its own color.
`ten-tunes` uses `accent-2`, which is also the color of its site name and current
page link, so an error doesn't stand out. Thudfactor's comment form uses an orange
of its own, and `expanding-notan` a red.

## Decision

`--thud-danger` is `engineering-bright-700` in light mode and
`engineering-bright-300` in dark. Use it for:

- error messages, and the outline of a field with an error
- buttons that delete something or can't be undone

It works as text on the page, `ground` and `surface-1` to `surface-4`. It also works
as a solid background, with `--thud-background` as the text color.

**Color is never the only sign.** An error says what is wrong in words, and a
destructive button names its action, such as "Delete comment".

## Consequences

- Danger looks different from the accents, though all the reds are related.
- A test holds both uses to 4.5:1 in light and dark mode.
- There is no success or warning color. No project needs one yet.

## Alternatives considered

- **Steps 600 and 400.** They pass the contrast test and are more vivid, but 400
  clashed with the dark page and was uncomfortable to read, most of all as a solid
  button.
- **Keeping `accent-2`.** No new token, but danger would look like decoration.
