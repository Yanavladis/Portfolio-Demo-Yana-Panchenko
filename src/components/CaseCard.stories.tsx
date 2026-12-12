import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { CaseCard } from "./CaseCard";
import caseFoxtrot from "../assets/case-foxtrot.jpg";
import caseLookAtMe from "../assets/case-lookatme.jpg";
import caseParkCoffee from "../assets/case-parkcoffee.jpg";

const covers = {
  Foxtrot: caseFoxtrot,
  "Look At Me": caseLookAtMe,
  "Park Coffee": caseParkCoffee,
};

// Опис і правила використання: CaseCard.mdx (вкладка Docs).
const meta = {
  title: "Components/CaseCard",
  component: CaseCard,
  decorators: [
    (Story) => (
      <div className="w-full max-w-lg">
        <Story />
      </div>
    ),
  ],
  argTypes: {
    image: { control: "select", options: Object.keys(covers), mapping: covers },
    title: { control: "text" },
    text: { control: "text" },
    role: { control: "text" },
    year: { control: "number" },
    tags: { control: "object" },
  },
  args: {
    image: caseLookAtMe,
    alt: "Look At Me — редизайн сайту перукарні",
    title: "Редизайн сайту для перукарні - Look At Me",
    text: "Створено стильний та функціональний інтерфейс, який відповідає преміальному рівню послуг.",
    href: "#",
    role: "UX/UI designer",
    year: 2026,
    tags: ["Landing page", "Redesign"],
  },
} satisfies Meta<typeof CaseCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
