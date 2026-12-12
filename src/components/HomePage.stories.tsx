import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { HomePage } from "./HomePage";
import { PageFrame } from "./PageFrame";
import { Footer } from "./sections/Footer";
import { Nav } from "./sections/Nav";
import { LanguageProvider } from "../i18n/LanguageProvider";
import type { Lang } from "../i18n/dictionary";
import type { WorkSummary } from "../lib/work";
import caseFoxtrot from "../assets/case-foxtrot.jpg";
import caseLookAtMe from "../assets/case-lookatme.jpg";
import caseParkCoffee from "../assets/case-parkcoffee.jpg";

// Приклад даних, які на сайті приходять із Keystatic.
const cover = (image: { src: string; width: number; height: number }) => ({
  src: image.src,
  width: image.width,
  height: image.height,
});
const works: WorkSummary[] = [
  {
    slug: "look-at-me-redesign",
    title: "Редизайн сайту для перукарні - Look At Me",
    role: "UX/UI designer",
    year: 2026,
    order: 1,
    tags: ["Landing page"],
    summary:
      "Стильний і функціональний інтерфейс, що відповідає преміальному рівню послуг.",
    cover: cover(caseLookAtMe),
    coverAlt: "Головна сторінка сайту перукарні Look At Me",
    ogImage: null,
  },
  {
    slug: "foxtrot-merch-landing",
    title: "Лендінг мерчу для Foxtrot",
    role: "UX/UI designer",
    year: 2026,
    order: 2,
    tags: ["Landing page", "Merch"],
    summary:
      "Яскравий візуальний стиль та інтуїтивно зрозумілий інтерфейс для лендінгу мерчу.",
    cover: cover(caseFoxtrot),
    coverAlt: "Перший екран лендінгу мерчу Foxtrot",
    ogImage: null,
  },
  {
    slug: "park-coffee-landing",
    title: "Лендінг для кав'ярні Park Coffee",
    role: "UX/UI designer",
    year: 2026,
    order: 3,
    tags: ["Landing page", "Cafe"],
    summary:
      "Зручні сценарії бронювання столика допомагають гостям швидко обрати час для візиту.",
    cover: cover(caseParkCoffee),
    coverAlt: "Перший екран лендінгу кав'ярні Park Coffee",
    ogImage: null,
  },
];

type StoryProps = {
  /** Мова сторінки: українська або англійська. */
  lang?: Lang;
};

// На сайті шапку, футер, фон і мову дає src/app/(site)/layout.tsx; тут їх збираємо так само.
function HomePageInLayout({ lang = "uk" }: StoryProps) {
  return (
    <LanguageProvider initialLang={lang}>
      <PageFrame header={<Nav />} footer={<Footer />}>
        <HomePage works={works} />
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
