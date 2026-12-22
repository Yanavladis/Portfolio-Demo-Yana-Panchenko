import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Chip } from "./Chip";

// Опис і правила використання: Chip.mdx (вкладка Docs).
const meta = {
  title: "Components/Chip",
  component: Chip,
  decorators: [
    (Story) => (
      <div className="w-chips-width">
        <Story />
      </div>
    ),
  ],
  argTypes: {
    children: { control: "text" },
    compact: { control: "boolean" },
  },
  args: { children: "Київ, Україна" },
} satisfies Meta<typeof Chip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

/** Менший чип для розміщення поверх фото. */
export const Compact: Story = { args: { compact: true } };
