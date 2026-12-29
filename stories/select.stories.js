import docs from "../docs/components/select.md?raw";
import { examplesFrom, withProjectCss } from "./examples.js";

const example = examplesFrom(docs);

export default { title: "Components/Select" };

export const InAField = { render: () => example("HTML contract") };
export const NoAnswerYet = { render: () => example("With no answer chosen yet") };
export const LabelBeside = {
  render: () => example("With the label beside it"),
  decorators: [withProjectCss(example("With the label beside it", 1, "css"))],
};
export const Disabled = { render: () => example("Disabled") };
