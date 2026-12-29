# Text field

A place to type, with its label, hint and error message.

## When to use it

- For anything the person types: a name, an address, a comment, a date.
- For one line, use an `<input>`. For more than one, use a `<textarea>`. The rest of
  the markup is the same.
- For text to copy, such as the feed address in `ten-tunes`. Add `readonly`.

## When not to use it

- **For choosing from a list.** Use a select or radio buttons.
- **For yes or no.** Use a checkbox.
- **For a message about the whole form,** such as "Network error". Put that next to
  the submit button. The field's error is only for something wrong with that field.

## Why it is in the system

`ten-tunes` and Thudfactor both have text fields. `ten-tunes` styles them separately
in 11 files.

The parts are easy to connect wrongly. In `ten-tunes`, the errors for "Opens at" and
"Closes at" are on the page but not linked to their inputs, so a screen reader
doesn't read them with the field. In other fields the error replaces the hint, which
takes the instructions away just when someone needs them.

## HTML contract

```html
<div class="thud-field">
  <label class="thud-field-label" for="slug">Slug</label>
  <p class="thud-field-hint" id="slug-hint">Lowercase letters, numbers and single hyphens, such as week-12.</p>
  <p class="thud-field-error" id="slug-error"></p>
  <input class="thud-input" id="slug" name="slug" type="text" required aria-describedby="slug-hint slug-error">
</div>
```

| Part               | Required?          | Notes                                                       |
| ------------------ | ------------------ | ----------------------------------------------------------- |
| `thud-field`       | Yes                | Wraps one control and the text about it.                    |
| `thud-field-label` | Yes                | A `<label>` whose `for` is the control's `id`.              |
| `thud-field-hint`  | No                 | Help that is always true. It stays when there is an error.  |
| `thud-field-error` | If it can go wrong | Always in the markup. Empty, and takes no space, until then. |
| `thud-input`       | Yes                | On the `<input>` or `<textarea>`.                           |

The control needs:

- **`aria-describedby`**, listing the `id` of the hint and then the error, whichever
  the field has. It never changes, because an empty error adds nothing.
- **`aria-invalid="true"`** only while there is an error. This is also what turns the
  outline red.

An empty error has to be completely empty. A space or line break inside the element
makes it take up room.

### With no hint, and nothing to go wrong

```html
<div class="thud-field">
  <label class="thud-field-label" for="subtitle">Subtitle (optional)</label>
  <input class="thud-input" id="subtitle" name="subtitle" type="text">
</div>
```

### Several lines

`rows` sets the starting height. The person can drag it taller.

```html
<div class="thud-field">
  <label class="thud-field-label" for="comment">Comment</label>
  <p class="thud-field-hint" id="comment-hint">Markdown is supported. Up to 5,000 characters.</p>
  <p class="thud-field-error" id="comment-error"></p>
  <textarea class="thud-input" id="comment" name="body" rows="6" required maxlength="5000" aria-describedby="comment-hint comment-error"></textarea>
</div>
```

### With a button beside it

Wrap the control and the button in an element of your own, and lay that out in the
project.

```html
<div class="thud-field">
  <label class="thud-field-label" for="feed">RSS feed URL</label>
  <div class="feed-row">
    <input class="thud-input" id="feed" type="url" readonly value="https://example.com/feed.xml">
    <button type="button" class="thud-button">Copy</button>
  </div>
</div>
```

## Variants and states

There are no variants.

### Error

```html
<div class="thud-field">
  <label class="thud-field-label" for="opens">Opens at</label>
  <p class="thud-field-hint" id="opens-hint">Enter New York time.</p>
  <p class="thud-field-error" id="opens-error">Enter a time before the round closes.</p>
  <input class="thud-input" id="opens" name="opensAt" type="datetime-local" required aria-invalid="true" aria-describedby="opens-hint opens-error">
</div>
```

Say what to do, not only what is wrong: "Enter a time before the round closes", not
"Invalid time".

### Read-only and disabled

```html
<div class="thud-field">
  <label class="thud-field-label" for="answer">Song</label>
  <input class="thud-input" id="answer" name="song" type="text" disabled value="Heart of Glass">
</div>
```

Prefer `readonly` for something the person may want to read or copy. A disabled
field can't be focused, and isn't sent with the form.

## Accessibility

- **The hint and error go above the control.** Below it, an on-screen keyboard or a
  list of suggestions can cover them.
- **The label is only the name of the field.** Help inside the `<label>` becomes part
  of the name, and is read out in full each time. A link inside it is easy to press
  by accident.
- **Mark optional fields** with "(optional)" in the label. Put `required` on the rest.
- **Don't use a placeholder for a label or hint.** It disappears on the first
  keystroke.
- **Use `aria-describedby`, not `aria-errormessage`,** which screen readers
  [don't read out reliably](https://adrianroselli.com/2023/04/exposing-field-errors.html).
- Red is never the only sign of an error. The message says what is wrong.

**Not yet tested by hand** with a screen reader or voice control.

## Behavior

None. When someone submits a form with errors, the project should move focus to the
first field that has one. Its name, hint and error are then read together, so the
error doesn't need `role="alert"`.
