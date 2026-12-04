import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Star } from "./Star";

// Опис і правила використання: Star.mdx (вкладка Docs).
const meta = {
  title: "Components/Star",
  component: Star,
  argTypes: {
    tone: { control: "inline-radio", options: ["accent", "ink"] },
    className: { control: "text" },
  },
  args: { tone: "accent", className: "size-icon" },
} satisfies Meta<typeof Star>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
