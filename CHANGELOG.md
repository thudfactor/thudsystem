# Changelog

This project follows the versioning rules in
[ADR 6](docs/adr/0006-versioning-and-deprecation.md).

## 0.1.0 (unreleased)

The first release: color, type, spacing and border tokens taken from the live
Thudfactor site.

### Different from the live site

- In light mode, `--thud-accent-1` to `--thud-accent-4` are one ramp step darker,
  from 600 to 700. The links that use them are darker too. At 600, they fell
  below the WCAG AA contrast ratio for normal text on every surface color.
- Every name has the `--thud-` prefix.
- There are new ramps that no semantic token uses yet: `dress`, a green, and the
  bright ramps `engineering-bright`, `command-bright`, `sciences-bright`,
  `dress-bright`, `cerulean` and `jade`.
- Ten steps in the bright ramps have a tuned fallback for screens that can't show
  the full color.
