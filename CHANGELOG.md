# Changelog

This project follows the versioning rules in
[ADR 6](docs/adr/0006-versioning-and-deprecation.md).

## 0.1.0 (unreleased)

The first release: color, type, spacing and border tokens taken from the live
Thudfactor site.

### Different from the live site

- Every name has the `--thud-` prefix.
- There are new ramps that no semantic token uses yet: `dress`, a green, and the
  bright ramps `engineering-bright`, `command-bright`, `sciences-bright`,
  `dress-bright`, `cerulean` and `jade`.
- Ten steps in the bright ramps have a tuned fallback for screens that can't show
  the full color.
