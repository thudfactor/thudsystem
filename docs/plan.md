# Plan

Updated: 2026-12-29

## Goals

In priority order:

1. Show how a design system is run: written rules, use-case documentation,
   recorded decisions and versioning.
2. Show an architecture that works across stacks.
3. Give personal projects a shared visual language.

## Agreed so far

- The source of truth for the visual language is the live Thudfactor site. The
  design brief in that repository is obsolete.
- The projects that use it are Thudfactor, `ten-tunes`, `fretr`, `mazes` and
  `expanding-notan`.
- The shared layer is tokens, CSS and an HTML contract.
- Team governance and compliance are out of scope, except for rules that a
  machine can check.
- The docs site uses Storybook.

The rules themselves are in [the ADRs](adr/).

## Steps

1. **Done.** Write the rules: ADRs, the one-off vs. system test, a use-case template for
   component docs, and an audit of the five projects.
2. **Done.** Take tokens from the live site, and try them in `ten-tunes` and `fretr`.
   [What the trials showed](trials.md).
3. **Done.** Take the first components through the rules: a button, and a field with its
   label, hint, error message, text input and select. The rules that didn't hold up were
   revised, and [ADR 16](adr/0016-what-joins-the-system.md) replaced two of them.
4. **Done.** Show the components in Storybook. Where to host it is still open
   ([issue 13](https://github.com/thudfactor/thudsystem/issues/13)).
5. Release 0.1.0 ([issue 12](https://github.com/thudfactor/thudsystem/issues/12)), and
   point the projects at it instead of at a commit.

Then the work pauses. What comes later, such as a dialog, a notice and a theme switcher,
is in [the issues](https://github.com/thudfactor/thudsystem/issues).
