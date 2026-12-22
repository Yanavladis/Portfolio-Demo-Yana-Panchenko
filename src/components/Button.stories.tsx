import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Button } from "./Button";

// Одна історія на компонент: усі варіанти й стани перемикаються в панелі Controls.
// Стани справжні (CSS-переходи Tailwind, 200 мс): наведіть мишу, затисніть кнопку або пройдіть клавішею Tab.
// Hover: заливка й невеликий підйом. Pressed: стискання. Focus: контур одразу. Disabled: вимкнені стани й не реагує.
// Опис і правила використання: Button.mdx (вкладка Docs).
const meta = {
  title: "Components/Button",
  component: Button,
  argTypes: {
    variant: { control: "select", options: ["primary", "secondary", "ghost"] },
    size: { control: "select", options: ["md", "lg"] },
    disabled: { control: "boolean" },
    disabledReason: { control: "text" },
    children: { control: "text" },
  },
  args: {
    children: "Обговорити проєкт",
    variant: "primary",
    size: "lg",
    disabled: false,
    disabledReason: "Спершу заповніть форму",
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
