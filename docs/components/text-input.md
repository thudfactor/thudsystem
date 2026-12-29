# Text input

A box to type in.

## When to use it

- For one line, on an `<input>` whose type is `text`, `email`, `password`, `url`,
  `tel`, `search` or `number`, or a date or time.
- For more than one line, on a `<textarea>`.
- For text to copy, such as the feed address in `ten-tunes`. Add `readonly`.

It needs a [label](label.md). To lay out the two with a hint and an error, use a
[field](field.md).

## When not to use it

- **For choosing from a list.** Use a [select](select.md) or radio buttons.
- **For yes or no.** Use a checkbox.

## Why it is in the system

Every design system for the web has one. `ten-tunes` and Thudfactor both use it.

## HTML contract

```html
<label class="thud-label" for="email">Email address</label>
<input class="thud-input" id="email" name="email" type="email" autocomplete="email" required aria-invalid="false">
```

```html
<label class="thud-label" for="comment">Comment</label>
<textarea class="thud-input" id="comment" name="body" rows="4" required aria-invalid="false"></textarea>
```

| Part                  | Required?             | Notes                                               |
| --------------------- | --------------------- | --------------------------------------------------- |
| `class="thud-input"`  | Yes                   |                                                     |
| `id`                  | Yes                   | The label's `for` points to it.                     |
| `aria-describedby`    | With a hint or error  | The `id` of the hint, then of the error.            |
| `aria-invalid="true"` | While there is an error | Also makes the outline red and thicker.                     |
| `aria-invalid="false"` | With `required`, when there is no error | See [Required](#required). |
| `rows`                | No                    | The starting height. [Keep it to 3 or 4](#starting-height). |

## Variants and states

There are no variants. An error is shown by `aria-invalid`, as above.

### Required

Put `aria-invalid="false"` on a `required` control until it has an error. Safari and
Firefox otherwise tell screen readers that an empty required field is invalid as soon as
the page loads, before anyone has typed.

This doesn't fix Firefox, which ignores `"false"` on a field that its own validation
rejects. Leave `required` on anyway. Replacing it with `aria-required="true"` fixes
Firefox, but the browser then no longer stops an empty form from being sent.

### Read-only and disabled

```html
<label class="thud-label" for="feed">RSS feed URL</label>
<input class="thud-input" id="feed" type="url" readonly value="https://example.com/feed.xml">
```

```html
<label class="thud-label" for="answer">Song</label>
<input class="thud-input" id="answer" name="song" type="text" disabled value="Heart of Glass">
```

Prefer `readonly` for something the person may want to read or copy. A disabled input
can't be focused, and isn't sent with the form.

### Starting height

Start a `<textarea>` at 3 or 4 rows. Then its whole [field](field.md) is more likely to
fit on a phone with the keyboard open, so the label and error stay in view while someone
fixes a mistake. Longer text scrolls inside the box, and with a mouse the person can drag
it taller.

A height media query or container query doesn't help. On iPhones and in Chrome on
Android, the keyboard shrinks only the *visual viewport*, the part of the page that can
be seen. Media queries follow the *layout viewport*, which
[stays the same size](https://developer.chrome.com/blog/viewport-resize-behavior), and so
do the containers in it.

If a box has to start taller, [scroll to its label](error-message.md#behavior) when there
is an error.

## Accessibility

- Use the most specific `type` and `autocomplete`. They choose the on-screen keyboard
  and let the browser fill in the answer.
- Tests check the contrast of the text, outline and focus ring in light and dark mode,
  in Chromium.
- In high contrast mode, a disabled input takes the system's color for disabled text, and
  an error still has a thicker outline.
- **Not yet tested by hand** with a screen reader or voice control, or in Safari or
  Firefox.

## Behavior

None.
