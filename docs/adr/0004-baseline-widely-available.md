# 4. Require Baseline Widely Available CSS and HTML

- Status: Accepted
- Date: 2026-12-28

## Context

`ten-tunes` requires CSS and HTML features to be Baseline Widely Available and
enforces that with lint rules. A shared system has to meet the strictest policy
among the projects that use it, or it would break that project's rule.

## Decision

- The system's CSS and HTML must be Baseline Widely Available.
- Stylelint enforces this for CSS, with `stylelint-plugin-use-baseline`.
- An exception needs a lint disable comment at the point of use, with a reason
  and a fallback.

## Consequences

- The live site's tokens can be adopted as they are. `oklch()`, `light-dark()`
  and `pow()` all pass the lint rule today.
- Some of the live site's component CSS can't be adopted without a fallback,
  including `@starting-style`, `text-box-trim` and anchor positioning.
- `thudfactor` can keep using newer features in its own CSS. The policy applies
  only to what the system ships.
