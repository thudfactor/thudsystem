# 17. Ship one stylesheet

- Status: Accepted
- Date: 2026-12-30

Adds import paths to the public API in [ADR 6](0006-versioning-and-deprecation.md).

## Context

Each component had its own file to import. A project had to know that a select in a
field needs the tokens and five component files, and nothing warned it if one was
missing.

Separate files also let each project choose their order, and the order mattered. The
gap under a `<legend>` disappeared when the label's CSS came after the field's, and both
projects that used the field imported it that way.

Splitting the files saves little. The tokens and all seven components are 22 KB, or
under 5 KB compressed.

## Decision

`npm run build` joins the tokens and every file in `components/` into
`dist/thudsystem.css`. The package exports two paths:

| Path                        | For                                         |
| --------------------------- | ------------------------------------------- |
| `thudsystem/thudsystem.css` | Most projects. The tokens and all components. |
| `thudsystem/tokens.css`     | A project that wants only the tokens.       |

The bundle already has the tokens in it, so a project imports one or the other.

These paths are public API, so removing or renaming one is a breaking change. The files
in `components/` are source, and can be renamed or split freely.

## Consequences

- A project needs one import, and a new component arrives with an upgrade.
- Every project loads the CSS for components it doesn't use. If the bundle grows enough
  for that to matter, separate files can be added without breaking anything. Taking them
  away later would be a breaking change, which is why they go before the first release.
- A project that uses cascade layers puts the tokens and components in the same layer.
  A token it overrides has to be in that layer, a later one, or no layer.
- Everyone gets the components in the same order, and the tests run against that file.

## Alternatives considered

- **Keep every file public.** Nothing changes for the projects, but each filename is
  another promise to keep.
- **The bundle and the separate files.** Two ways to do the same thing, and importing
  both would load a component twice.
- **Leave the tokens out of the bundle.** No repetition between the two files, but
  every project would need both, and forgetting the tokens breaks every component.
