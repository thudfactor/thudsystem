# 15. Use attributes for variants and state

- Status: Accepted
- Date: 2026-12-28

## Context

A component needs a way to say which variant it is and what state it is in.
`expanding-notan` uses modifier classes, such as `btn--primary`. Thudfactor's Astro
components use data attributes, such as `data-variant` and `data-position`.

Nothing stops markup from having two modifier classes that contradict each other.
An attribute has one value.

## Decision

- **A class names the component:** `class="thud-button"`.
- **Data attributes choose between its options:** `data-variant="primary"`. Each
  attribute answers one question, and leaving it out gives the default.
- **State uses a standard attribute if there is one:** `disabled`, `aria-disabled`,
  `aria-pressed`, `aria-expanded`, `aria-invalid`.
- **`data-state` covers states that have no suitable standard attribute.** It is
  only for styling. Assistive technology doesn't read it, so the documentation says
  how the state is announced.

Use the same attribute name for the same question in every component: `data-variant`,
`data-size`, `data-tone`, `data-position`, `data-state`.

## Consequences

- The attributes and their values are public, so removing or renaming one is a
  breaking change ([ADR 6](0006-versioning-and-deprecation.md)).
- A test can compare the values in the CSS with the values in the documentation.
- Styling from ARIA attributes means a state can't look right while being missing
  for assistive technology.
- A misspelled value fails silently and gives the default.

## Alternatives considered

- **Modifier classes.** Familiar, but they can contradict each other, and state
  would be written twice: once as a class and once as ARIA.
