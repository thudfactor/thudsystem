# Field

Arranges a control with its [label](label.md), [hint](hint.md) and
[error message](error-message.md).

## When to use it

- Around each question in a form, whatever kind of control answers it.

## When not to use it

- **For a control in a toolbar,** where the label goes beside it. Use the parts without
  the field, and [keep each pair together](select.md#with-the-label-beside-it).
- **To lay out a whole form.** The project does that.

## Why it is in the system

`ten-tunes` and Thudfactor both have fields. `ten-tunes` styles them separately in
several files, and the parts are easy to connect wrongly. The errors for "Opens at" and
"Closes at" are on the page but not linked to their inputs, so a screen reader doesn't
read them with the field.

## HTML contract

Most fields need only a label and a control:

```html
<div class="thud-field">
  <label class="thud-label" for="subtitle">Subtitle (optional)</label>
  <input class="thud-input" id="subtitle" name="subtitle" type="text">
</div>
```

Add a hint, an error message or both. They go in this order, and the control's
`aria-describedby` lists them in the same order:

```html
<div class="thud-field">
  <label class="thud-label" for="slug">Slug</label>
  <p class="thud-hint" id="slug-hint">Lowercase letters, numbers and single hyphens, such as week-12.</p>
  <p class="thud-error" id="slug-error"></p>
  <input class="thud-input" id="slug" name="slug" type="text" required aria-invalid="false" aria-describedby="slug-hint slug-error">
</div>
```

| Part                 | Required? | Notes                                                    |
| -------------------- | --------- | -------------------------------------------------------- |
| `class="thud-field"` | Yes       | On a `<div>`, or on the `<fieldset>` around a group.     |
| Label                | Yes       |                                                          |
| Hint                 | No        |                                                          |
| Error message        | No        | Leave it out only if nothing can be wrong.               |
| Control              | Yes       | One control, or one group of radio buttons or checkboxes. |

### With an error

```html
<div class="thud-field">
  <label class="thud-label" for="opens">Opens at</label>
  <p class="thud-hint" id="opens-hint">Enter New York time.</p>
  <p class="thud-error" id="opens-error">Error: Enter a time before the round closes.</p>
  <input class="thud-input" id="opens" name="opensAt" type="datetime-local" required aria-invalid="true" aria-describedby="opens-hint opens-error">
</div>
```

### Around a group

The label is a `<legend>`, and the `<fieldset>` takes `aria-describedby`. It doesn't
take `aria-invalid`, which isn't allowed there, so the
["Error:" prefix](error-message.md#the-error-prefix) is what marks the message as an error.

```html
<fieldset class="thud-field" id="format" aria-describedby="format-hint format-error">
  <legend class="thud-label">Format</legend>
  <p class="thud-hint" id="format-hint">SVG stays sharp at any size.</p>
  <p class="thud-error" id="format-error">Error: Choose a format.</p>
  <label><input type="radio" name="format" value="png"> PNG</label>
  <label><input type="radio" name="format" value="svg"> SVG</label>
</fieldset>
```

### With a button beside the control

Wrap the two in an element of your own, and lay that out in the project.

```html
<div class="thud-field">
  <label class="thud-label" for="song">Song title</label>
  <div class="search-row">
    <input class="thud-input" id="song" name="q" type="search">
    <button type="submit" class="thud-button">Search</button>
  </div>
</div>
```

## Variants and states

None. The parts carry the states.

## Accessibility

- **The hint and error go above the control.** Below it, an on-screen keyboard or a list
  of suggestions can cover them.
- **Not yet tested by hand** with a screen reader or voice control.

## Behavior

None. A project with many fields should wrap this in a small component of its own that
generates the ids.

### On a page with a sticky header

The browser scrolls to a field when it gets focus, but doesn't allow for a sticky or
fixed bar, so the field can end up underneath. If the page has one, reserve its space on
the element that scrolls, which is usually the page itself:

```css
html {
  scroll-padding-top: 4.5rem; /* The bar's height, plus a small gap. */
}
```

- For a bar at the bottom, use `scroll-padding-bottom`.
- This also covers links to a place on the page, and
  [scrolling to an error](error-message.md#behavior).
- If a bar hides a focused control completely, the page fails
  [WCAG 2.4.11, Focus Not Obscured](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html).
