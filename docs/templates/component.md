# Component name

One sentence on what it is for.

## When to use it

The situations it was designed for, with a real example from a project.

## When not to use it

The likely misuses, and what to use instead.

## Why it is in the system

Name the projects that use it. If it was added sooner than ADR 16's default, say how
it meets the three tests.

For a component that does a whole job, such as a comment form, give the reason that
sharing its parts isn't enough.

## HTML contract

The reference markup. Say which elements, classes and attributes are required
and which are optional.

## Variants and states

Each variant, and when to choose it. Include focus, disabled and error states
where they apply.

## Accessibility

Keyboard behavior, names and roles, and anything the project has to supply. List
what was tested by hand, because automated checks catch only some problems.

## Behavior

"None" for most components. If there is a custom element, name the behavior that
justified it (ADR 3) and say what happens without JavaScript.
