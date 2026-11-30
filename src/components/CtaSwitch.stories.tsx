import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { CtaSwitch } from "./CtaSwitch";

// Опис і правила використання: CtaSwitch.mdx (вкладка Docs).
const meta = {
  title: "Components/CtaSwitch",
  component: CtaSwitch,
  argTypes: {
    initial: { control: "select", options: ["primary", "secondary"] },
    primaryLabel: { control: "text" },
    secondaryLabel: { control: "text" },
  },
  args: {
    primaryLabel: "Дивитись роботи",
    primaryHref: "#cases",
    secondaryLabel: "Обговорити проєкт",
    secondaryHref: "#contact",
    initial: "primary",
  },
} satisfies Meta<typeof CtaSwitch>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
