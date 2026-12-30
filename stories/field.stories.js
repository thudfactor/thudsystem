import docs from "../docs/components/field.md?raw";
import { examplesFrom, withProjectCss } from "./examples.js";

const example = examplesFrom(docs);

export default { title: "Components/Field" };

export const LabelAndControl = { render: () => example("HTML contract") };
export const WithHint = { render: () => example("HTML contract", 2) };
export const WithError = { render: () => example("With an error") };
export const Group = { render: () => example("Around a group") };
export const WithButton = {
  render: () => example("With a button beside the control"),
  decorators: [withProjectCss(".search-row { display: flex; gap: var(--thud-space-2xs); }")],
};
