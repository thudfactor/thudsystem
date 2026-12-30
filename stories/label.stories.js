import docs from "../docs/components/label.md?raw";
import { examplesFrom } from "./examples.js";

const example = examplesFrom(docs);

export default { title: "Components/Label" };

export const Label = { render: () => example("HTML contract") };
