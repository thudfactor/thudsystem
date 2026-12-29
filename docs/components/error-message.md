# Error message

Says what is wrong with one control, and how to fix it.

## When to use it

- When the answer in one control, or one group of controls, can't be accepted.

## When not to use it

- **For a problem with the whole form or page,** such as "Network error". That will be
  a notice.
- **For instructions that are always true.** Use a [hint](hint.md).

## Why it is in the system

It is a standard part of form controls in established design systems. `ten-tunes` has
error messages in eight forms and form parts, and it is used by the [field](field.md).

## HTML contract

```html
<p class="thud-error" id="year-error">Enter a year with four digits.</p>
<input id="year" name="year" type="text" inputmode="numeric" aria-label="Year" aria-invalid="true" aria-describedby="year-error">
```

| Part                 | Required? | Notes                                                          |
| -------------------- | --------- | -------------------------------------------------------------- |
| `class="thud-error"` | Yes       | On a `<p>`. Always in the markup, and empty when nothing is wrong. |
| `id`                 | Yes       | The control's `aria-describedby` has to list it.               |

The control needs `aria-invalid="true"` while there is an error, and only then.

An empty message takes no space, so `aria-describedby` can list it all the time and
never has to change. It has to be completely empty: a space or line break inside the
element makes it take up room.

## Variants and states

None.

Say what to do, not only what is wrong: "Enter a time before the round closes", not
"Invalid time".

## Accessibility

- **Use `aria-describedby`, not `aria-errormessage`,** which screen readers
  [don't read out reliably](https://adrianroselli.com/2023/04/exposing-field-errors.html).
- Red is never the only sign of an error. The message says what is wrong.
- **Not yet tested by hand** with a screen reader or voice control.

## Behavior

None. When someone submits a form with errors, the project should move focus to the
first control that has one. Its name, hint and error are then read together, so the
message doesn't need `role="alert"`.
