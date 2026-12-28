# 3. When to use a custom element

- Status: Accepted
- Date: 2026-12-28

## Context

Some components need behavior, and rewriting that behavior in each framework is
wasteful and error-prone. Custom elements solve this, but once they are
available it is tempting to use them for everything, including components that
need no JavaScript at all.

## Decision

Start with HTML and CSS. Add a custom element only when both of these are true:

1. The component needs behavior that HTML and CSS can't supply within the
   [browser-support policy](0004-baseline-widely-available.md).
2. Projects in at least two frameworks need that behavior. Astro and Svelte
   count as two, even though an Astro site can render Svelte components.

When a custom element is justified, it:

- wraps working HTML and enhances it, rather than rendering its own content
- uses the light DOM, so the system's CSS applies as usual
- leaves the content readable if its JavaScript never runs

The component's documentation says which behavior justified the element.

## Consequences

- A button, a callout or a card will never be a custom element.
- Behavior that only one framework needs stays in that project.
- An element can be removed later, when the platform catches up.
- Light DOM gives no style encapsulation. A project's CSS can affect the
  element's contents.

## Alternatives considered

- **Shadow DOM components.** Better isolation, but harder to style from outside
  and harder to render on the server.
- **No custom elements.** Simplest, but behavior would be rewritten in each
  framework.
