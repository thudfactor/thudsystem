/** @type {import('@storybook/html-vite').StorybookConfig} */
export default {
  framework: "@storybook/html-vite",
  stories: ["../stories/*.mdx", "../stories/*.stories.js"],
  addons: ["@storybook/addon-docs", "@storybook/addon-a11y"],
  storySorts: [
    { order: ["About", "Decisions", "Components", ["Button", "Field", "Label", "Hint", "Error message", "Text input", "Select"]] },
  ],
  core: { disableTelemetry: true },
  // Minifying rewrites light-dark() into something that ignores the toolbar's light and dark.
  viteFinal: (config) => ({ ...config, build: { ...config.build, cssMinify: false } }),
};
