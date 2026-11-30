import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { HomePage } from "./HomePage";

// Опис: HomePage.mdx (вкладка Docs). Вузький екран: кнопка Viewport у тулбарі Storybook.
const meta = {
  title: "Sections/FirstScreen",
  component: HomePage,
  parameters: { layout: "fullscreen", docs: { story: { inline: false, iframeHeight: 900 } } },
  argTypes: { lang: { control: "select", options: ["uk", "en"] } },
  args: { lang: "uk" },
} satisfies Meta<typeof HomePage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
