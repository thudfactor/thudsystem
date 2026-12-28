# 2. Share tokens, CSS and an HTML contract

- Status: Accepted
- Date: 2026-12-28

## Context

The five projects use three frameworks and four approaches to styling: layered
CSS, scoped CSS, styled-components and Tailwind. A component library written in
one framework would leave out most of them. See [the audit](../audit.md).

All of them render HTML and can read CSS custom properties.

## Decision

The system ships three layers:

1. **Tokens**, as CSS custom properties generated from one source file.
2. **CSS** for each component, built on those tokens.
3. **An HTML contract** for each component: the elements, classes, attributes
   and ARIA that the CSS and accessibility depend on.

Projects write the contract's HTML in whatever framework they use. A framework
wrapper is a convenience and never the definition of a component.

## Consequences

- Any project that renders HTML can use the system.
- Markup is repeated in each framework, so it can drift from the contract.
  [ADR 5](0005-document-in-html-storybook.md) covers how drift is caught.
- Class names and markup become public API, so changing them is a breaking
  change. See [ADR 6](0006-versioning-and-deprecation.md).

## Alternatives considered

- **Tokens only.** Simpler, but every project would rebuild every component,
  including its accessibility.
- **Web Components for everything.** One implementation, but simple components
  would need JavaScript they have no use for. See
  [ADR 3](0003-when-to-use-a-custom-element.md).
- **One library per framework.** Three implementations is too much for one
  maintainer.
