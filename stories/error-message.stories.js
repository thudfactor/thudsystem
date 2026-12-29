import docs from "../docs/components/error-message.md?raw";
import { examplesFrom } from "./examples.js";

const example = examplesFrom(docs);

export default { title: "Components/Error message" };

export const ErrorMessage = { render: () => example("HTML contract") };
