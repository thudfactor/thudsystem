# 6. Versioning and deprecation

- Status: Accepted
- Date: 2026-12-28

## Context

Projects need to know whether an upgrade is safe. Semantic versioning only
answers that if "breaking" has been defined, and in a CSS system it isn't
obvious what counts.

## Decision

The system uses semantic versioning. Its public API is:

- token names
- component class names and `data-` attributes
- the documented HTML contract
- custom element names, attributes and events
- import paths, such as `thudsystem/thudsystem.css` (added by
  [ADR 17](0017-one-stylesheet.md))

| Change                                             | Version                    |
| -------------------------------------------------- | -------------------------- |
| Remove or rename anything in the public API        | Major                      |
| Require different markup for an existing component | Major                      |
| Add a token, component or variant                  | Minor                      |
| Deprecate something                                | Minor                      |
| Change a token's value                             | A judgment call, see below |
| Fix a bug without changing the API                 | Patch                      |

### Changes to a token's value

The name stays the same, so nothing fails to build, but a project can still end
up looking wrong or becoming hard to read. The question is whether the change is
a tweak or a big change. That can mostly be read from the token source, without
looking at the projects that use it.

| Change to a color token                                                     | Default  |
| --------------------------------------------------------------------------- | -------- |
| One step along the same ramp, such as `command-900` to `command-800`        | Minor    |
| Several steps along the same ramp                                           | Judgment |
| To a different ramp                                                         | Major    |
| Adding or removing `light-dark()`                                           | Major    |
| Any change that takes a documented color pair below its WCAG contrast level | Major    |

The contrast row overrides the others.

If a ramp color itself is edited, every token that points to it changes too.
That is a judgment call, and so is a change to a value that isn't a color, such
as spacing or type size.

CI works out which row applies. For a judgment call, a person or an agent decides
by asking whether a project would have to check or change anything after
upgrading. The same process can override a default. Either way, the changelog
entry gives the decision and the reason, and says if an agent made it. CI fails
if a judgment or an override has no entry.

The rule is the same for global semantic tokens and component tokens. Level is
easy to check, but it says little about how disruptive a change is. How many
places a token is used in the projects would say more, but measuring it means
searching other repositories, so it isn't part of the rule.

### Deprecation

Before something is removed, at least one minor release marks it as deprecated
and names its replacement. A major release includes a migration guide.

While the version is below 1.0, breaking changes can ship in a minor release,
but the changelog still has to list them.

## Consequences

- CI can compare token and class names with the last release and fail if one
  disappears without a major version.
- Most color changes can be classified from this repository alone.
- The contrast check needs a documented list of which colors are meant to be
  used together.
- CI can make sure a judgment about a value was made and written down. It can't
  tell whether the judgment was right.
- Similar changes may be judged differently at first. The changelog entries
  become the precedents, and a pattern in them can become a rule in a later ADR.

## Alternatives considered

- **Every value change is minor.** Easy to check, but it would let a change that
  makes text unreadable ship as a safe upgrade.
- **Every value change is major.** Also easy to check, but frequent major
  versions would teach projects to ignore them.
- **A numeric threshold for color difference.** Ramp steps already give a unit
  that people working on the system can see and reason about.
- **Deciding by reach.** More accurate, but it depends on code outside this
  repository.
