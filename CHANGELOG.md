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
- There is a green ramp, `--thud-dress-50` to `--thud-dress-950`. No semantic
  token uses it yet.
