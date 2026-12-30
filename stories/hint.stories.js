import docs from "../docs/components/hint.md?raw";
import { examplesFrom } from "./examples.js";

const example = examplesFrom(docs);

export default { title: "Components/Hint" };

export const Hint = { render: () => example("HTML contract") };
