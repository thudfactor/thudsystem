/** Splits a component's documentation into its text and its HTML examples. */
export const splitDocs = (docs) =>
  docs.split(/^(```html\n[\s\S]+?^```)$/m).map((part) => {
    const html = /^```html\n([\s\S]+)```$/.exec(part)?.[1];
    return html ? { html } : { text: part };
  });

/**
 * Finds the examples in a component's documentation by the heading they are under.
 * example("Busy", 2) is the second HTML example under "Busy".
 */
export const examplesFrom = (docs) => (heading, position = 1, language = "html") => {
  const section = docs.split(/^#+ /m).find((part) => part.startsWith(`${heading}\n`)) ?? "";
  const examples = [...section.matchAll(new RegExp(`^\`\`\`${language}\\n([\\s\\S]+?)^\`\`\``, "gm"))];
  const found = examples[position - 1]?.[1];
  if (!found) throw new Error(`No ${language} example ${position} under "${heading}"`);
  return found;
};

/** Adds CSS that a project would supply, such as the layout around a component. */
export const withProjectCss = (css) => (story) => `<style>${css}</style>${story()}`;
