# 16. What joins the system, and when

- Status: Accepted
- Date: 2026-12-29

Supersedes [ADR 7](0007-one-off-or-system.md) and
[ADR 14](0014-conventional-variants.md).

## Context

ADR 7 says a small component joins the system when two projects need it. That guards
against collecting things only one project needs, but it ignores what waiting costs.
Waiting means building something twice, noticing the repetition, building it again in
the system, and then changing both projects to use it.

For a toast, that may be worth it. For a warning color, it is far more work than the
color. ADR 14 already made one exception, for button variants. The label, hint and
error message of a form field need another, because their reuse is across components
and ADR 7 counts only projects.

So the number of projects is a clue, not the question. The question is **which costs
less: adding this now and possibly getting it wrong, or waiting until we know more?**

## Decision

**By default, wait until two projects need it.**

**Add it sooner when all three of these are true:**

1. **It is conventional.** Established design systems have it, and its purpose can be
   described without naming a project. We can predict what it needs to do.
2. **It is small.** It is a token, a variant or some CSS, with no script. If the guess
   is wrong, it is cheap to change.
3. **It belongs to something the system already has.** Either it completes a set, as
   `warning` does beside `danger`, or several components need it as a part, as they do
   a hint.

The third test separates parts from things that stand alone. A gap in a set gets
filled by each project in its own way, which is how drift starts. Nothing is missing
without a toast.

**A component that does a whole job, such as a comment form, stays in the projects,**
even when two have one. It joins only with a written reason why sharing its parts isn't
enough. ADR 7 gives examples of good reasons.

### How much to write down

The paperwork should cost less than the change.

- **Added sooner:** say how it meets the three tests in the pull request. It doesn't
  need an issue or an ADR.
- **Every component:** say why it is in the system on its documentation page.
- **A hard case:** add it to the table below, so that the next one is easier.

## Decided so far

| What                                    | Decision    | Why                                                                           |
| --------------------------------------- | ----------- | ----------------------------------------------------------------------------- |
| Button                                  | In          | Four projects have one.                                                       |
| Ghost and link button variants          | In, sooner  | They complete the button's set.                                               |
| Label, hint and error message           | In, sooner  | Every form control needs them.                                                |
| `success` and `warning` tones           | In, sooner  | They complete the set that `danger` started.                                  |
| Toast                                   | Wait        | Conventional, but it stands alone, and it needs a script to time and announce it. |
| Comment form, section and thread        | Projects    | Two projects have them, but most of the differences are requirements (ADR 7). |

## Consequences

- One rule replaces a rule and its exceptions.
- It covers tokens too, which ADR 7 left out. A color that only one project needs stays
  in that project.
- Some things will ship before anyone uses them, and a few will be wrong. Before
  version 1.0, that is cheap.
- The tests need judgment, so two people could disagree. The table is there to keep
  decisions consistent. If an entry turns out badly, change it and say why.
- CI can check that a reason was written down, but not that it is a good one.

## Alternatives considered

- **Keep ADR 7 and add exceptions.** Each one is easy to justify, but together they
  hide the reasoning they share.
- **Add every conventional atom on its first use.** Simpler, but "atom" describes size,
  not whether anything is missing without it.
- **No rule until version 1.0.** Honest about how early this is, but it gives no help
  with a toast.
