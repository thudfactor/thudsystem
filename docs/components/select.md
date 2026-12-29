# Select

A list to choose one thing from, which stays closed until someone opens it.

## When to use it

- For choosing one of about six or more options, such as the round in `ten-tunes`.
- For fewer options, when space is tight, such as the filters above a table.

It needs a [label](label.md). To lay out the two with a hint and an error, use a
[field](field.md).

## When not to use it

- **For a few options with room to show them.** Use radio buttons, which let people
  compare the options without opening anything.
- **For choosing several things.** Use checkboxes. With a mouse, `<select multiple>`
  only works while holding a key, and this component doesn't style it.
- **For a menu of actions or links.** Choosing an option shouldn't do something that
  people don't expect, such as open another page.
- **For something people know by heart,** such as a year of birth. Typing is faster, so use
  a [text input](text-input.md).

## Why it is in the system

`ten-tunes` and `fretr` both use one, in Svelte and React. Thudfactor has styles for
one.

## HTML contract

```html
<div class="thud-field">
  <label class="thud-label" for="round">Round</label>
  <select class="thud-select" id="round" name="round">
    <option value="12">Week 12 (open)</option>
    <option value="11">Week 11 (closed)</option>
  </select>
</div>
```

| Part                   | Required?               | Notes                                    |
| ---------------------- | ----------------------- | ---------------------------------------- |
| `class="thud-select"`  | Yes                     | On a `<select>` without `multiple` or `size`. |
| `id`                   | Yes                     | The label's `for` points to it.          |
| `aria-describedby`     | With a hint or error    | The `id` of the hint, then of the error. |
| `aria-invalid="true"`  | While there is an error | Also makes the outline red and thicker.  |
| `aria-invalid="false"` | With `required`, when there is no error | See [Required](text-input.md#required). |

### With no answer chosen yet

A select starts on its first option, so people can send that by accident. If there is no
safe default, make the first option an instruction with an empty `value`, and add
`required`:

```html
<div class="thud-field">
  <label class="thud-label" for="verdict">Verdict</label>
  <p class="thud-error" id="verdict-error">Error: Choose a verdict.</p>
  <select class="thud-select" id="verdict" name="verdict" required aria-invalid="true" aria-describedby="verdict-error">
    <option value="">Choose a verdict</option>
    <option value="correct">Correct</option>
    <option value="incorrect">Incorrect</option>
  </select>
</div>
```

The instruction doesn't replace the label. It disappears as soon as someone chooses.

### With the label beside it

In a toolbar, wrap each label and select in an element of your own, so that they stay
together. Then a pair moves to the next line as a whole when there isn't room, and a
label never ends up on a different line from its select.

```html
<div class="toolbar">
  <div class="pair">
    <label class="thud-label" for="root">Root</label>
    <select class="thud-select" id="root" name="root">
      <option>A</option>
      <option>B</option>
    </select>
  </div>
  <div class="pair">
    <label class="thud-label" for="scale">Scale</label>
    <select class="thud-select" id="scale" name="scale">
      <option>Major</option>
      <option>Minor pentatonic</option>
    </select>
  </div>
</div>
```

```css
.toolbar {
  display: flex;
  flex-wrap: wrap;
  gap: var(--thud-space-2xs) var(--thud-space-xs);
}

.pair {
  display: flex;
  gap: var(--thud-space-2xs);
  align-items: center;
  min-width: 0;
}
```

If the labels are long, or there are more than a few pairs, put the labels above in
[fields](field.md) instead. The controls then line up on a phone.

## Variants and states

There are no variants. An error is shown by `aria-invalid`, as above.

### Width

In a field, a select is as wide as the field. Anywhere else it is as wide as its longest
option, but never wider than what contains it. A chosen option that doesn't fit is cut
short, and the open list shows it in full.

### Disabled

```html
<div class="thud-field">
  <label class="thud-label" for="position">Position</label>
  <select class="thud-select" id="position" name="position" disabled>
    <option>1</option>
  </select>
</div>
```

A disabled select can't be focused, and isn't sent with the form. There is no read-only
select. If the answer is only there to be read, show it as text.

## What is styled, and what isn't

Only the closed select is styled. The browser or phone draws the open list, so people get
the one they know.

- **The system draws the arrow.** Safari's engine paints its own button over the
  background color unless `appearance` is `none`, and that also removes its arrow.
- **In high contrast mode, the browser draws all of it,** because the system's arrow is a
  background image, which that mode removes.
- **`appearance: base-select` would style the open list too.** Firefox doesn't have it, so
  it doesn't meet the
  [browser-support policy](../adr/0004-baseline-widely-available.md), and it replaces the
  phone's own list.

## Accessibility

- The element is a real `<select>`, so the keyboard, typing to find an option, and the
  role all come from the browser.
- Changing a select must not open a page or send a form by itself. Someone using arrow keys
  passes through every option on the way
  ([WCAG 3.2.2, On Input](https://www.w3.org/WAI/WCAG22/Understanding/on-input.html)).
  Updating something in place, such as the fretboard in `fretr`, is fine.
- Tests check the contrast of the text, outline and focus ring in light and dark
  mode, in Chromium. The arrow is the same color as the text.
- Its appearance was also checked in Firefox and in WebKitGTK, which uses Safari's engine.
- **Not yet tested by hand** with a screen reader or voice control, in Safari itself, or on
  a phone.

## Behavior

None.
