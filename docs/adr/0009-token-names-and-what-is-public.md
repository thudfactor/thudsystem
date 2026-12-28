# 9. Token names and what is public

- Status: Proposed
- Date: 2026-12-28

## Context

Token names are public API under [ADR 6](0006-versioning-and-deprecation.md), so
they are expensive to change. Projects already use short names of their own.
`expanding-notan` defines `--accent` and `--surface`, for example.

The color tokens come in two levels. Ramps, such as `command-600`, name a color.
Semantic tokens, such as `accent-4`, name a use and point to a ramp color.

## Decision

- **Every token starts with `--thud-`.** The rest of the name is the one the live
  site uses, so `--space-md` becomes `--thud-space-md`.
- **Ramps and semantic tokens are both public.** Projects need the ramps to make
  semantic tokens of their own.
- **Use a system semantic token when one fits.** When none does, define one in
  the project and point it at a ramp color:

  ```css
  :root {
    --fretr-octave-1: var(--thud-command-200);
  }
  ```

- **A project's own tokens don't use the `--thud-` prefix**, so it is always clear
  who owns a name.
- **Repetition is a signal.** When two projects define a semantic token for the
  same purpose, consider promoting it to the system.

## Consequences

- Names can't collide with a project's own.
- Moving Thudfactor to the system means adding the prefix everywhere, which can
  be done by search and replace.
- Removing or renaming a ramp is a breaking change, and editing a ramp color can
  affect projects directly.
- A script can list each project's tokens that point at a ramp. Deciding whether
  two of them share a purpose still takes judgment.

## Alternatives considered

- **No prefix.** Shorter, and Thudfactor wouldn't change, but collisions are
  likely.
- **Semantic tokens only.** The palette could change freely, but a project with a
  need the system hadn't foreseen would have to set raw colors.
