# Button

Starts an action, or leads to an important next page.

## When to use it

- To do something on this page: save, submit, open a dialog, delete. Use a
  `<button>`.
- To make an important link stand out, such as "Play this round" in `ten-tunes`.
  Use an `<a>`.

Choose the element by what it does. If it goes somewhere, it is a link, however it
looks.

## When not to use it

- **For links inside a sentence or a menu.** Use an ordinary link.
- **For choosing one option from several.** Use radio buttons.
- **For an on/off setting that is part of a form.** Use a checkbox.

## Why it is in the system

`ten-tunes`, `expanding-notan`, `mazes` and Thudfactor all have buttons.

## HTML contract

```html
<button type="button" class="thud-button">Cancel</button>
```

```html
<a class="thud-button" href="/play/12">Play this round</a>
```

| Part                   | Required?          | Values                             |
| ---------------------- | ------------------ | ---------------------------------- |
| `class="thud-button"`  | Yes                |                                    |
| `type`                 | Yes, on `<button>` | `button`, `submit`                 |
| `data-variant`         | No                 | `primary`, `ghost`, `link`         |
| `data-tone`            | No                 | `danger`                           |
| `data-size`            | No                 | `small`                            |
| `aria-disabled="true"` | No                 | See [Busy](#busy)                  |
| `data-state`           | No                 | `busy`, along with `aria-disabled` |

## Variants and states

### Variant: how much it stands out

| Variant            | Choose it for                                                     |
| ------------------ | ----------------------------------------------------------------- |
| Outlined (default) | Most buttons.                                                     |
| `primary`          | The main action. See [how many to use](#how-many-primary-buttons).  |
| `ghost`            | Buttons in a toolbar or list, where several outlines would crowd. |
| `link`             | A minor action next to other buttons, such as "Skip for now".     |

```html
<button type="submit" class="thud-button" data-variant="primary">Export</button>
<button type="button" class="thud-button" data-variant="ghost">Rotate</button>
<button type="button" class="thud-button" data-variant="link">Skip for now</button>
```

#### How many primary buttons

Use at most one in a form, dialog or section, so that the main action is clear.

The exception is one action with several versions. In `expanding-notan`, the main
action after a cut is to reflect it, and the person picks an edge: left, right, top
or bottom. No edge matters more than another, so all four are primary. "Hole only"
and "Cancel" are different actions, so they stay outlined.

### Tone: what happens

Use `danger` when the action deletes something or can't be undone. It works with
every variant. Use the outlined one to open a confirmation, and `primary` for the
button that confirms.

```html
<button type="button" class="thud-button" data-tone="danger">Delete comment</button>
<button type="submit" class="thud-button" data-variant="primary" data-tone="danger">Delete comment</button>
<button type="button" class="thud-button" data-variant="ghost" data-tone="danger">Delete comment</button>
<button type="button" class="thud-button" data-variant="link" data-tone="danger">Delete comment</button>
```

### Size

Use `small` in tables, toolbars and other tight spaces.

```html
<button type="button" class="thud-button" data-size="small">Edit</button>
```

### Disabled

```html
<button type="button" class="thud-button" disabled>Accept</button>
```

Use `disabled` only for a button that is unavailable when the page loads, and say
why nearby. For a form, leave the button enabled and explain what is missing when
someone submits it.

### Busy

```html
<button type="submit" class="thud-button" data-variant="primary" aria-disabled="true" data-state="busy">Export</button>
```

Use this while the button's action is in progress.

- **Don't add `disabled`.** The button can lose keyboard focus.
- **Don't change the label.** It is the button's accessible name. Someone using
  voice control says the name they see, and a screen reader may not announce that it
  changed.
- **Ignore further presses.** `aria-disabled` doesn't block them, so the project's
  script has to.
- **Announce progress somewhere else,** in a status element that is on the page
  before the action starts:

```html
<button type="submit" class="thud-button" aria-disabled="true" data-state="busy">Send sign-in link</button>
<p role="status">Sending…</p>
```

## Accessibility

- A `<button>` responds to Enter and Space. An `<a>` responds only to Enter.
- An icon on its own needs an accessible name, such as `aria-label="Close"`.
- Color is never the only sign of danger. The label names the action.
- The busy bar holds still for people who ask for reduced motion.
- High contrast mode replaces the system's colors. There, a primary button has a thicker
  outline, and a disabled one takes the color for disabled text. `danger` looks like any
  other button, so the label has to name the action.

Tests check text and outline contrast, the focus ring and the minimum target size,
in light and dark mode, and that the variants stay distinct in Chromium's version of high
contrast mode. **Not yet tested by hand** with a screen reader or voice
control.

## Behavior

None. The project's script sets the busy state and ignores repeated presses.
