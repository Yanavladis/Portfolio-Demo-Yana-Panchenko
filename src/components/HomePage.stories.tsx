import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { HomePage } from "./HomePage";
import { PageFrame } from "./PageFrame";
import { Footer } from "./sections/Footer";
import { Nav } from "./sections/Nav";
import { LanguageProvider } from "../i18n/LanguageProvider";
import type { Lang } from "../i18n/dictionary";

type StoryProps = {
  /** Мова сторінки: українська або англійська. */
  lang?: Lang;
};

// На сайті шапку, футер, фон і мову дає src/app/(site)/layout.tsx; тут їх збираємо так само.
function HomePageInLayout({ lang = "uk" }: StoryProps) {
  return (
    <LanguageProvider initialLang={lang}>
      <PageFrame header={<Nav />} footer={<Footer />}>
        <HomePage />
      </PageFrame>
    </LanguageProvider>
  );
}

// Опис: HomePage.mdx (вкладка Docs). Вузький екран: кнопка Viewport у тулбарі Storybook.
const meta = {
  title: "Sections/FirstScreen",
  component: HomePageInLayout,
  parameters: {
    layout: "fullscreen",
    docs: { story: { inline: false, iframeHeight: 900 } },
  },
  argTypes: { lang: { control: "select", options: ["uk", "en"] } },
  args: { lang: "uk" },
} satisfies Meta<typeof HomePageInLayout>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
