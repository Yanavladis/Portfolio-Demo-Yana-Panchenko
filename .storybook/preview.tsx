import type { Preview } from "@storybook/nextjs-vite";
import { montserrat } from "../src/app/fonts";
import "../src/app/globals.css";

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
  // next/font віддає змінну шрифту класом на <html> у layout,
  // а Storybook layout не бачить, тому обгортаємо історії тут.
  decorators: [
    (Story, context) => (
      <div
        className={`${montserrat.variable} bg-canvas font-sans text-ink ${
          context.parameters.layout === "fullscreen" ? "" : "p-8"
        }`}
      >
        <Story />
      </div>
    ),
  ],
};

export default preview;
