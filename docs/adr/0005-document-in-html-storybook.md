# 5. Document components in one HTML Storybook

- Status: Accepted
- Date: 2026-12-28

## Context

The docs site uses Storybook. Storybook can run a separate instance for each
framework and join them in one sidebar, but Astro is not on its list of
supported frameworks, and each instance is another build to maintain.

## Decision

- One Storybook, using `@storybook/html-vite`.
- Each story is a function that returns the component's reference markup. That
  markup is the HTML contract from [ADR 2](0002-share-tokens-css-and-html.md).
- Each component has an MDX page based on the
  [component template](../templates/component.md).
- Where a framework wrapper exists, a test renders it and compares the result
  with the reference markup.

## Consequences

- The docs show exactly what a project has to produce, whatever its framework.
- Controls are declared by hand, because there are no prop types to read.
- Storybook alone doesn't show that a wrapper is correct. The comparison test
  does, and only for wrappers that have one.
- Markup written directly in a project, without a wrapper, is not checked.

## Alternatives considered

- **A Storybook per framework, composed together.** Worth revisiting if the
  wrappers grow enough to need their own documentation.
- **A custom Astro docs site.** More control over presentation, but it would
  mean rebuilding controls and accessibility checks.
