import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { SocialLinks } from "./SocialLinks";

// Опис і правила використання: SocialLinks.mdx (вкладка Docs).
const meta = {
  title: "Components/SocialLinks",
  component: SocialLinks,
  argTypes: { links: { control: "object" } },
  args: {
    links: [
      { network: "linkedin", href: "#" },
      { network: "instagram", href: "#" },
      { network: "behance", href: "#" },
    ],
  },
} satisfies Meta<typeof SocialLinks>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
