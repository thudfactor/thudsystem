# 8. One type and spacing scale

- Status: Proposed
- Date: 2026-12-28

## Context

The live Thudfactor site has a type scale built on a `1.25rem` base and a
spacing scale derived from it. The other projects use smaller text, with body
text at the browser default of `1rem` and controls mostly at `0.8125rem` to
`0.875rem`. Their sizes were chosen project by project, not as part of a design.

## Decision

The system uses Thudfactor's type and spacing scales unchanged. Projects migrate
to them, which means larger text in general.

| Type step | Size | | Space step | Size |
|---|---|---|---|---|
| `xs` | 0.8rem | | `3xs` | 0.25rem |
| `sm` | 1rem | | `2xs` | 0.5rem |
| `md` (body text) | 1.25rem | | `xs` | 1rem |
| `lg` | 1.5625rem | | `sm` | 1.5rem |
| `xl` | 1.953rem | | `md` | 2rem |
| `2xl` | 2.441rem | | `lg` | 3rem |
| `3xl` | 3.052rem | | `xl` | 4rem |
| `4xl` | 3.815rem | | `2xl` | 6rem |
| | | | `3xl` | 8rem |

There is no separate scale, base size or density setting for apps.

When migrating, start from these and adjust by eye:

- Body text at `1rem` moves to `md`.
- Controls and secondary text at `0.8125rem` to `0.9375rem` move to `sm`.
- Spacing of `0.75rem` moves to `2xs` or `xs`. There is no step between them.

## Consequences

- Every project gets the same sizes, and components are designed against one
  scale.
- Migration changes layouts, not just values. Tables, toolbars and other dense
  areas need checking, especially in `ten-tunes` and `expanding-notan`.
- If a dense layout can't be made to work, that is evidence for a new step or a
  new ADR. It isn't a reason to set a size by hand.

## Alternatives considered

- **Role tokens that each project points at different steps.** More flexible, but
  it would keep the small text the projects have now.
- **The same formula with a `1rem` base for apps.** The smallest text would be
  0.64rem, about 10px.
- **A separate scale for apps.** Two scales to maintain, and every component would
  have to work with both.
- **Adding a `0.75rem` spacing step.** It would make migration easier, but it
  isn't needed until a layout shows that it is.
