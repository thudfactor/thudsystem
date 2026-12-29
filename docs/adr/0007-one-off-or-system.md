# 7. One-off or system

- Status: Accepted, amended by [ADR 14](0014-conventional-variants.md) and
  [ADR 16](0016-conventional-atoms.md)
- Date: 2026-12-28

## Context

Not everything that could be shared should be. Without a test, the system either
collects things only one project needs or lets the same component drift apart in
several places.

Drift is the main risk. When two projects build the same thing with no source of
truth, small differences appear that nobody chose.

## Decision

The system focuses on small components: atoms, such as a button, and molecules,
such as a labeled field. Projects compose larger components themselves.

**A small component belongs in the system when at least two projects need it.**
That is two of the five projects today. Revisit the number if the number of
projects changes much.

**A larger component is a one-off by default.** It joins the system only if at
least two projects need it and there is a written reason why composing it from
smaller parts isn't enough. Good reasons include:

- the projects share a server-side API
- the component has exactly the same purpose in each project
- a regulation or similar commitment requires it to be the same everywhere

When copies already exist, sort their differences before deciding. A difference
that nobody chose is drift, and the system should remove it. A difference that a
project needs is a requirement, and a shared component would have to support it.
If most differences are requirements, share the parts instead of the whole.

### What to write down

The reason goes under "Why it is in the system" on the component's documentation
page.

- **Small component:** name the projects that use it.
- **Larger component:** name the projects, give the reason, and say why
  composition wasn't enough.

This test covers components. Tokens don't need two users.

## Example: the comment components

`thudfactor` and `ten-tunes` each have `Comment`, `CommentForm`,
`CommentSection` and `CommentThread`.

| Difference                                                                                   | Kind        |
| -------------------------------------------------------------------------------------------- | ----------- |
| `thudfactor` asks for a name and email. `ten-tunes` uses the signed-in player.               | Requirement |
| `thudfactor` posts to an API. `ten-tunes` posts to its own server, for reasons in its ADR 8. | Requirement |
| `ten-tunes` lets people delete comments.                                                     | Requirement |
| The avatar's corners are 36% in one and 50% in the other.                                    | Drift       |
| Author links are `nofollow` in one and `ugc nofollow` in the other.                          | Drift       |
| Fields, hints and buttons are styled separately in each.                                     | Drift       |

The form, section and thread stay one-offs, because their differences are mostly
requirements. The button, the labeled field and the avatar belong in the system.
A single comment, with its avatar, byline and body, is a borderline case: both
projects need it, and most of its differences are drift.

## Consequences

- The system stays small, and projects keep control of their larger features.
- Something only one project needs stays there until a second project needs it.
- Projects can still compose the same parts differently. That is accepted.
- CI can check that the reason was written down, but not that it is a good one.
