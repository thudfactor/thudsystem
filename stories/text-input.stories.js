import docs from "../docs/components/text-input.md?raw";
import { examplesFrom } from "./examples.js";

const example = examplesFrom(docs);

export default { title: "Components/Text input" };

export const OneLine = { render: () => example("HTML contract") };
export const SeveralLines = { render: () => example("HTML contract", 2) };
export const ReadOnly = { render: () => example("Read-only and disabled") };
export const Disabled = { render: () => example("Read-only and disabled", 2) };
