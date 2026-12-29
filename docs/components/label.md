# Label

The visible name of a control, or of a group of controls.

## When to use it

- Above any control that a person fills in or chooses from. Use a `<label>`.
- Above a group of radio buttons or checkboxes. Use a `<legend>`.

## When not to use it

- **For help.** Use a [hint](hint.md). Everything inside a label is part of the
  control's name, and a screen reader reads it out in full each time.
- **For one radio button or checkbox.** Its text sits beside it, and will be part of
  that component.

## Why it is in the system

Every form control needs a name, so established design systems style labels. It is
used by the [field](field.md).

## HTML contract

```html
<label class="thud-label" for="nickname">Display name</label>
<input id="nickname" name="nickname" type="text">
```

| Part                 | Required?             | Notes                            |
| -------------------- | --------------------- | -------------------------------- |
| `class="thud-label"` | Yes                   | On a `<label>` or `<legend>`.    |
| `for`                | Yes, on a `<label>`   | The `id` of the control.         |

## Variants and states

None. Mark a field that can be left empty by ending the label with "(optional)".

## Accessibility

- Don't put a link in a label. Pressing a label focuses its control, so a link there
  is easy to press by accident.
- **Not yet tested by hand** with a screen reader or voice control.

## Behavior

None.
