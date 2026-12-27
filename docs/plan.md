# Plan

Status: draft, 2026-12-27

## Goals

In priority order:

1. Show how a design system is run: written rules, use-case documentation,
   recorded decisions and versioning.
2. Show an architecture that works across stacks.
3. Give personal projects a shared visual language.

## Agreed so far

- The source of truth for the visual language is the live Thudfactor site. The
  design brief in that repository is obsolete.
- The first consumers are `ten-tunes`, `fretr`, `mazes` and `expanding-notan`.
- The shared layer is tokens, CSS and an HTML contract.
- Team governance and compliance are out of scope, except for rules that a
  machine can check.
- The docs site uses Storybook.

## Proposed, not yet decided

- Add a custom element only when the platform can't supply the behavior and at
  least two frameworks need it.
- Use one HTML Storybook, with tests that compare each framework's output with
  the reference markup.
- The test for whether something is a one-off or belongs in the system.

## Steps

1. Write the rules: ADRs, the one-off vs. system test, a use-case template for
   component docs, and an audit of the five projects.
2. Release tokens as v0.1 from the live site. Adopt them in `ten-tunes` and
   `fretr`.
3. Take button, select and dialog through the rules. Revise any rule that
   doesn't hold up.
4. Publish the docs site, with the ADRs and use-case guidance as main content.
