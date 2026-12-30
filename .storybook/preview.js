import "../dist/tokens.css";
import "./preview.css";

// Every component's CSS, so that a new component needs no change here.
import.meta.glob("../components/*.css", { eager: true });

// The examples link to pages that only exist in the projects.
document.addEventListener("click", (event) => {
  if (event.target.closest("#storybook-root a, .docs-story a")) event.preventDefault();
});

/** @type {import('@storybook/html-vite').Preview} */
export default {
  globalTypes: {
    colorScheme: {
      description: "Light or dark",
      toolbar: {
        icon: "mirror",
        dynamicTitle: true,
        items: [
          { value: "light dark", title: "Same as my device" },
          { value: "light", title: "Light" },
          { value: "dark", title: "Dark" },
        ],
      },
    },
  },
  initialGlobals: { colorScheme: "light dark" },
  decorators: [
    (story, { globals }) => {
      document.documentElement.style.colorScheme = globals.colorScheme;
      return story();
    },
  ],
  parameters: {
    // The page color comes from the tokens instead.
    backgrounds: { disable: true },
  },
};
