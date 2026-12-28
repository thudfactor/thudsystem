# 11. Corner radius and nested corners

- Status: Accepted
- Date: 2026-12-28

## Context

Every project sets corner radius by hand. `ten-tunes` uses `0.375rem` 27 times,
and Thudfactor uses at least a dozen different values.

Rounded boxes also sit inside other rounded boxes. The gap between two curves
looks even only when the inner radius is the outer radius minus everything
between the two edges. That depends on the padding and border in each place, so
no fixed token can be right everywhere.

## Decision

There are four steps, chosen by what the box is:

| Token | Value | Use for |
| --- | --- | --- |
| `--thud-radius-sm` | `0.5rem` | Controls, such as buttons and fields |
| `--thud-radius-md` | `1rem` | Dialogs and panels |
| `--thud-radius-lg` | `2rem` | Feature cards |
| `--thud-radius-full` | `999px` | Badges and other shapes with round ends |

The outermost box takes a token. A box that follows its container's corner
calculates its radius from that token:

```css
.card {
  --card-radius: var(--thud-radius-lg);
  --card-padding: var(--thud-space-2xs);
  --card-border: var(--thud-border-normal);

  border: var(--card-border) solid;
  border-radius: var(--card-radius);
  padding: var(--card-padding);
}

.card > img {
  border-radius: max(0px, var(--card-radius) - var(--card-padding) - var(--card-border));
}
```

`max()` stops the result going below zero. When the padding is as large as the
radius, the inner corner is square. A box that doesn't sit in its container's
corner, such as a button in the middle of a card, takes its own token.

## Consequences

- Nested corners are exact in every browser the system supports, with no fallback.
- A container has to keep its radius, padding and border in custom properties, so
  that its children can use them.
- Projects have to repeat the `max()` expression in each place.

## Alternatives considered

- **A CSS `@function`.** It would give the calculation a name, but it needs the
  same three values and gives the same result. Firefox doesn't support it, so
  [ADR 4](0004-baseline-widely-available.md) rules it out for the system. A project
  can use it in its own CSS, but the fallback needs care. This version gives square
  corners in a browser without `@function`:

  ```css
  border-radius: var(--thud-radius-sm);
  border-radius: --nested(var(--thud-radius-lg), var(--thud-space-2xs));
  ```

  A declaration that contains `var()` is always accepted when the CSS is read, so
  the second line replaces the first, then fails. The function call has to go
  inside `@supports (border-radius: --nested(1px, 1px))` instead. Reconsider this
  when `@function` is Baseline Widely Available.
- **A smaller fixed token for inner corners.** Simple, but it is only right for one
  combination of padding and border.
- **One radius for everything.** It suits the plainer projects, but large cards
  and small fields need different curves to look related.
