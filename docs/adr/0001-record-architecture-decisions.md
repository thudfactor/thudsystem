# 1. Record architecture decisions

- Status: Accepted
- Date: 2026-12-28

## Context

This system will be used by several projects and read by people who weren't
there when it was made. They need to see why it is the way it is, including
what was rejected.

## Decision

Significant decisions are recorded as ADRs in `docs/adr/`, following the format
already used in `ten-tunes`:

- Files are numbered in sequence.
- Each has a title, status, context, decision and consequences. Add the
  alternatives considered when there were real ones.
- Status is `Accepted`, `Deprecated` or `Superseded`. A new ADR is written as
  `Accepted`. It is a proposal while its pull request is open, and merging the
  pull request accepts it.
- The date is the day the ADR was accepted. While its pull request is open, it
  is the day it was proposed.
- An accepted ADR is not rewritten. A new ADR supersedes it.

A change needs an ADR if it alters the public API rules, the architecture, the
browser-support policy, or the test for what belongs in the system. Adding a
component does not need one. Its documentation records why it was added.

## Consequences

- Decisions can be reviewed next to the code they affect.
- Rules that a machine can check should be checked by one. The ADR holds the
  reason, and the check does the enforcing.
