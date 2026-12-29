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
<p class="thud-error" id="year-error">Error: Enter a year with four digits.</p>
<input id="year" name="year" type="text" inputmode="numeric" aria-label="Year" aria-invalid="true" aria-describedby="year-error">
```

| Part                 | Required? | Notes                                                          |
| -------------------- | --------- | -------------------------------------------------------------- |
| `class="thud-error"` | Yes       | On a `<p>`. Always in the markup, and empty when nothing is wrong. |
| Text                 | While there is an error | Starts with [`Error: `](#the-error-prefix).       |
| `id`                 | Yes       | The control's `aria-describedby` has to list it.               |

The control needs `aria-invalid="true"` while there is an error, and only then. When
there isn't one, [a `required` control needs `aria-invalid="false"`](text-input.md#required).

An empty message takes no space, so `aria-describedby` can list it all the time and
never has to change. It has to be completely empty: a space or line break inside the
element makes it take up room.

## Variants and states

None.

### The "Error:" prefix

Start every message with "Error: ", then say what to do, not only what is wrong: "Error:
Enter a time before the round closes", not "Error: Invalid time".

Without the prefix, only color separates an error from a [hint](hint.md), and both can be
instructions. High contrast mode removes the color. A group of radio buttons has no other
sign, because a `<fieldset>` doesn't get the red outline that a text input does.

Write the prefix in the markup, together with the message, so that the element stays empty
when nothing is wrong. The CSS doesn't add it, because text in CSS isn't part of the page's
content: some tools that translate, copy or read out the page would miss it.

## Accessibility

- **Use `aria-describedby`, not `aria-errormessage`,** which screen readers
  [don't read out reliably](https://adrianroselli.com/2023/04/exposing-field-errors.html).
- Red is never the only sign of an error. The message starts with "Error:", which a screen
  reader reads out too.
- **Not yet tested by hand** with a screen reader or voice control.

## Behavior

None in the system. When someone submits a form with errors, the project should move
focus to the first control that has one. Its name, hint and error are then read
together, so the message doesn't need `role="alert"`.

Scroll to the whole [field](field.md) too. Moving focus scrolls only the control into
view, so on a short screen, such as a phone with its keyboard open, the label and error
above it can stay hidden:

```js
const control = form.querySelector('[aria-invalid="true"]');

control?.focus({ preventScroll: true });
control?.closest(".thud-field")?.scrollIntoView({ block: "nearest" });
```

- Run this after the errors are on the page. In Svelte, `await tick()` first.
- This doesn't find a [group](field.md#around-a-group), because a `<fieldset>` can't take
  `aria-invalid`. For a group, focus its first radio button or checkbox, then scroll to
  the field in the same way.
- If the field can be taller than the screen, such as one with a `<textarea>` that
  [starts tall](text-input.md#starting-height), scroll to its label afterwards, also with
  `block: "nearest"`. Otherwise the label and error can stay hidden.
- If the page has a sticky header, [reserve space for it](field.md#on-a-page-with-a-sticky-header),
  or it can cover the label and error.
