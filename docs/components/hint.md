# Hint

Help for filling in a control, shown all the time.

## When to use it

- To give the format, limits or reason before someone starts, such as "Lowercase
  letters, numbers and single hyphens".
- With any control: a text input, a select, or a group of radio buttons.

## When not to use it

- **To say what went wrong.** Use an [error message](error-message.md).
- **To name the control.** Use a [label](label.md).
- **For quiet text in general,** such as a date under a heading. Use
  `--thud-foreground-muted`.

## Why it is in the system

It is a standard part of form controls in established design systems. `ten-tunes` and
Thudfactor both have hints, and it is used by the [field](field.md).

## HTML contract

```html
<p class="thud-hint" id="played-hint">Choose the round you heard it in.</p>
<select class="thud-select" id="played" name="played" aria-label="Round" aria-describedby="played-hint">
  <option>Week 12</option>
</select>
```

| Part                | Required? | Notes                                            |
| ------------------- | --------- | ------------------------------------------------ |
| `class="thud-hint"` | Yes       | On a `<p>`.                                      |
| `id`                | Yes       | The control's `aria-describedby` has to list it. |

## Variants and states

None. The hint stays when there is an error, because that is when people need it most.

## Accessibility

- `aria-describedby` makes a screen reader read the hint after the control's name.
- Don't use a placeholder instead. It disappears on the first keystroke.
- A screen reader reads a hint as plain text, so it won't say that a link is there.
  Put links elsewhere.
- **Not yet tested by hand** with a screen reader or voice control.

## Behavior

None.
