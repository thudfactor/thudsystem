# 16. Add conventional atoms on their first use

- Status: Proposed
- Date: 2026-12-29

Amends [ADR 7](0007-one-off-or-system.md), which says a small component joins the
system when at least two projects need it. Molecules and larger components still
follow ADR 7.

## Context

ADR 7 counts projects. That has caused trouble twice while the system is new:

- It would have kept conventional button variants out until each had been built
  twice. [ADR 14](0014-conventional-variants.md) made an exception.
- It can't see the parts that components share. A label, a hint and an error message
  go with text inputs, selects and groups of radio buttons. Their reuse is across
  components, often inside one project, so ADR 7 doesn't count it.

The second problem hides parts inside the first component that needs them. The first
draft of the text field had `thud-field-hint` and `thud-field-error`, and the select
would have had to borrow them or copy them.

The two-project test guards against collecting things that only one project needs.
That risk is low for an atom that nearly every design system has.

## Decision

**An atom belongs in the system when it is conventional and something uses it now.**
One use is enough, in a project or in another component of the system.

An atom is conventional when it is common in established design systems and its
purpose can be described without naming a project or another component. "Help for
filling in a control" passes. "Help for the slug field" doesn't.

| Size     | Joins the system when                                                            |
| -------- | -------------------------------------------------------------------------------- |
| Atom     | It is conventional, and something uses it now.                                   |
| Molecule | At least two projects need it.                                                   |
| Larger   | At least two projects need it, and there is a reason composition wasn't enough. |

**A part that works in more than one component is its own atom.** It has its own class,
stylesheet and documentation page. The component that arranges the parts refers to
those pages instead of repeating them.

## Consequences

- A project can use a hint or an error message without using a whole field.
- There are more, smaller pages. Someone building a form needs one that shows the
  parts together.
- "Conventional" is a judgment, as it is in ADR 14. "Why it is in the system", on the
  documentation page, is where to argue for it.
- An atom's first use may show that it needs changes. Before version 1.0, that is
  cheap.

## Alternatives considered

- **Keep ADR 7, and count components as well as projects.** A smaller change that
  covers the label, hint and error. It would still keep out a conventional atom until
  its second use.
- **Suspend ADR 7 until version 1.0.** Simpler for now, but it would also let in
  larger components, which are the ones that are hard to share.
