# Changelog

This project follows the versioning rules in
[ADR 6](docs/adr/0006-versioning-and-deprecation.md).

## 0.1.0 (2026-12-30)

The first release: color, type, spacing, border and corner radius tokens. Most
are taken from the live Thudfactor site. It also has the first components: a
[button](docs/components/button.md), and a [field](docs/components/field.md) with its
label, hint, error message, text input and [select](docs/components/select.md).

Import `thudsystem/thudsystem.css` for everything, or `thudsystem/tokens.css` for only the
tokens. There are no separate files for components
([ADR 17](docs/adr/0017-one-stylesheet.md)).

### Known gaps

- No component has been tested by hand with a screen reader or voice control. The automated
  tests run only in Chromium.
  [Issue 28](https://github.com/thudfactor/thudsystem/issues/28) lists what to try.

### Different from the live site

- There is a corner radius scale: `sm`, `md`, `lg` and `full`. The live site sets
  its corners by hand.
- There are two border colors: `--thud-bordercolor-control` for the outline of a
  field, and `--thud-bordercolor-divider` for quieter lines.
- There is a quieter text color for hints, dates and captions,
  `--thud-foreground-muted`.
- There is a color for errors and destructive actions, `--thud-danger`.
- Every name has the `--thud-` prefix.
- There are new ramps: `dress`, a green, and the bright ramps
  `engineering-bright`, `command-bright`, `sciences-bright`, `dress-bright`,
  `cerulean` and `jade`.
- Ten steps in the bright ramps have a tuned fallback for screens that can't show
  the full color.
