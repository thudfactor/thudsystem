import docs from "../docs/components/button.md?raw";
import { examplesFrom } from "./examples.js";

const example = examplesFrom(docs);

export default { title: "Components/Button" };

/** Try the options together. The controls are listed here because plain HTML has no prop types to read. */
export const Playground = {
  args: { label: "Export", variant: "outlined", danger: false, small: false, state: "ready" },
  argTypes: {
    variant: { control: "select", options: ["outlined", "primary", "ghost", "link"] },
    state: { control: "radio", options: ["ready", "disabled", "busy"] },
  },
  render: ({ label, variant, danger, small, state }) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "thud-button";
    button.textContent = label;
    if (variant !== "outlined") button.dataset.variant = variant;
    if (danger) button.dataset.tone = "danger";
    if (small) button.dataset.size = "small";
    if (state === "disabled") button.disabled = true;
    if (state === "busy") {
      button.ariaDisabled = "true";
      button.dataset.state = "busy";
    }
    return button;
  },
};

export const Outlined = { render: () => example("HTML contract") };
export const Link = { render: () => example("HTML contract", 2) };
export const Variants = { render: () => example("Variant: how much it stands out") };
export const Danger = { render: () => example("Tone: what happens") };
export const Small = { render: () => example("Size") };
export const Disabled = { render: () => example("Disabled") };
export const Busy = { render: () => example("Busy") };
export const BusyWithStatus = { render: () => example("Busy", 2) };
