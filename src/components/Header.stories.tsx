"use client";

import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Header, type HeaderProps } from "./Header";

// Опис і правила використання: Header.mdx (вкладка Docs).
// Вузький екран: кнопка Viewport у тулбарі Storybook.
function HeaderDemo(args: HeaderProps) {
  const [lang, setLang] = useState(args.lang);
  return <Header {...args} lang={lang} onLangChange={setLang} />;
}

const meta = {
  title: "Components/Header",
  component: Header,
  render: (args) => <HeaderDemo key={args.lang} {...args} />,
  // Шапка розрахована на макет 1920: від xl масштабуємо її, як на сторінці.
  decorators: [
    (Story) => (
      <div className="mx-auto xl:stage">
        <Story />
      </div>
    ),
  ],
  // На вкладці Docs показуємо в окремій рамці, щоб ширина екрана була справжньою.
  parameters: { layout: "fullscreen", docs: { story: { inline: false, iframeHeight: 420 } } },
  argTypes: {
    lang: { control: "select", options: ["uk", "en"] },
    logoName: { control: "text" },
    logoRole: { control: "text" },
    orderLabel: { control: "text" },
  },
  args: {
    logoName: "Яна Панченко",
    logoRole: "UX/UI дизайнер",
    links: [
      { label: "Роботи", href: "#cases", marked: true },
      { label: "Послуги", href: "#services" },
      { label: "Процес", href: "#process" },
      { label: "Про мене", href: "#about" },
    ],
    lang: "uk",
    orderLabel: "Замовити",
    orderHref: "#contact",
  },
} satisfies Meta<typeof Header>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
