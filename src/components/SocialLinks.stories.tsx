import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { SocialLinks } from "./SocialLinks";

// Опис і правила використання: SocialLinks.mdx (вкладка Docs).
const meta = {
  title: "Components/SocialLinks",
  component: SocialLinks,
  argTypes: { links: { control: "object" } },
  args: {
    links: [
      {
        network: "linkedin",
        href: "https://www.linkedin.com/in/yana-panchenko-designer",
      },
      {
        network: "instagram",
        href: "https://www.instagram.com/design_yanavladis",
      },
      { network: "behance", href: "https://www.behance.net/yanapanchenko2" },
    ],
  },
} satisfies Meta<typeof SocialLinks>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
