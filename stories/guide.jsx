import { Canvas, Markdown } from "@storybook/addon-docs/blocks";
import { splitDocs } from "./examples.js";

const repository = "https://github.com/thudfactor/thudsystem/blob/main/docs";

/** Points links between the Markdown files at the matching page. */
const fixLinks = (text) =>
  text
    .replace(/\]\(([\w-]+)\.md/g, "](?path=/docs/components-$1--docs")
    .replace(/\]\(\.\.\//g, `](${repository}/`);

/** A component's documentation, with each HTML example replaced by its live story. */
export function Guide({ docs, stories }) {
  return splitDocs(docs).map(({ text, html }, index) => {
    if (text) return <Markdown key={index}>{fixLinks(text)}</Markdown>;
    const story = Object.values(stories).find(({ render, args }) => render?.(args ?? {}) === html);
    if (!story) throw new Error(`This example has no story:\n${html}`);
    return <Canvas key={index} of={story} sourceState="shown" source={{ code: html, language: "html" }} />;
  });
}
