# 12. Two border colors

- Status: Accepted
- Date: 2026-12-28

## Context

The system has border widths but no border color. `ten-tunes` uses one gray in 20
places: two are field outlines, nine are the edges of dialogs, fieldsets and other
panels, and nine are lines between things. `expanding-notan` already uses a
stronger gray for controls and a lighter one for lines.

These jobs have different needs. WCAG 1.4.11 asks for 3:1 contrast on an outline
that people need in order to find a control. A line between table rows has no
minimum, and lines as strong as field outlines compete with the content.

## Decision

| Token | Light | Dark | Use for |
| --- | --- | --- | --- |
| `--thud-bordercolor-control` | `smoky-studio-600` | `smoky-studio-400` | The outline of a field, such as an input or a select |
| `--thud-bordercolor-divider` | `smoky-studio-300` | `smoky-studio-700` | Lines between things, and the edges of dialogs, fieldsets and panels |

Ask what happens if the line disappears. If someone could no longer tell that
there is a control, or where it ends, use `control`. Otherwise use `divider`.

A border that carries meaning, such as an accent bar on a notice, uses an accent
color instead. A button outlined in its own text color can keep `currentcolor`.

## Consequences

- A test checks that `control` has at least 3:1 contrast on the page, `ground` and
  `surface-1` to `surface-4`, in light and dark mode. It isn't meant for the `e2`
  surfaces, where it falls short.
- `divider` has no contrast test. It is about 1.8:1 on the page in light mode and
  2.4:1 in dark, so it can't be the only sign of anything important.
- The lines in `ten-tunes` get lighter when it moves to `divider`.

## Alternatives considered

- **One color.** Every table line would have to be as strong as a field outline.
- **Only the control color.** Two projects already need a divider, which is the
  signal to promote it under [ADR 9](0009-token-names-and-what-is-public.md).
- **Names starting with `border-`.** `--thud-border-thin` and its siblings are
  widths. `bordercolor` follows `fontsize` and `lineheight` instead.
