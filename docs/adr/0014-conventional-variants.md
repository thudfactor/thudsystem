# 14. Add conventional variants before they are needed

- Status: Proposed. [ADR 16](0016-what-joins-the-system.md) proposes to replace it
- Date: 2026-12-28

Amends [ADR 7](0007-one-off-or-system.md), which says a small component joins the
system when at least two projects need it.

## Context

ADR 7 doesn't say whether its two-project test also applies to each variant of a
component. Applied that way, a primary button would stay out of the system until a
second project had built its own, which is the drift ADR 7 is meant to prevent.

Some variants are predictable. Most design systems have primary, outlined, ghost
and link-styled buttons, so a project is likely to want them sooner or later.

## Decision

**The two-project test applies to a component, not to its variants.** Once a
component is in the system, it can have a conventional variant that no project uses
yet.

A variant is conventional when it is common in established design systems and its
purpose can be described without naming a project. A variant that only makes sense
in one project stays in that project.

Each variant still needs a "when to choose it" entry on the component's
documentation page.

## Consequences

- Projects can pick a variant instead of building one.
- Some variants will ship before anyone has used them, so their first real use may
  show that they need changes. Before version 1.0, that is cheap.
- "Conventional" is a judgment. The documentation entry is where to argue for it.

## Alternatives considered

- **Two projects for every variant.** Stricter, but each variant would be built
  twice before it was shared.
