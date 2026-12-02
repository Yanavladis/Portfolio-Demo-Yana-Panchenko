"use client";

import Image from "next/image";
import { AboutSection } from "./AboutSection";
import { CaseCard } from "./CaseCard";
import { CaseList } from "./CaseList";
import { Chip } from "./Chip";
import { CtaSwitch } from "./CtaSwitch";
import { Header } from "./Header";
import { ServicesSection } from "./ServicesSection";
import { SocialLinks } from "./SocialLinks";
import {
  ChatGptIcon,
  ClaudeIcon,
  FigmaIcon,
  GeminiIcon,
  IllustratorIcon,
  PhotoshopIcon,
} from "./ToolIcons";
import { LanguageProvider, useLanguage } from "../i18n/LanguageProvider";
import type { Lang } from "../i18n/dictionary";
import heroBg from "../assets/hero-bg.webp";
import heroBgTablet from "../assets/hero-bg-tablet.webp";
import aboutCubes from "../assets/about-cubes.webp";
import portrait from "../assets/portrait.webp";
import caseFoxtrot from "../assets/case-foxtrot.jpg";
import caseKinder from "../assets/case-kinder.jpg";
import caseLookAtMe from "../assets/case-lookatme.jpg";
import caseParkCoffee from "../assets/case-parkcoffee.jpg";
import caseTravelPlan from "../assets/case-travelplan.jpg";

/** Лінії й зірки на фоні першого екрана: малюнок у координатах макета 1920 × 1324. */
function HeroDecor() {
  const lines = [975, 1091, 1558, 1674];
  const stars = [
    [955, 803],
    [1072, 659],
    [1654, 728],
    [1538, 591],
  ];
  return (
    <svg
      viewBox="0 0 1920 1324"
      aria-hidden="true"
      className="pointer-events-none absolute left-0 top-0 hidden w-full xl:block"
    >
      <defs>
        <linearGradient id="hero-line" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: "var(--color-surface)" }} />
          <stop
            offset="1"
            style={{ stopColor: "var(--color-surface)", stopOpacity: 0 }}
          />
        </linearGradient>
        <linearGradient id="hero-star" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" style={{ stopColor: "var(--color-surface)" }} />
          <stop
            offset="1"
            style={{ stopColor: "var(--color-surface)", stopOpacity: 0 }}
          />
        </linearGradient>
      </defs>
      {lines.map((x) => (
        <rect
          key={x}
          x={x}
          y="0"
          width="1"
          height="1324"
          fill="url(#hero-line)"
          opacity="0.5"
        />
      ))}
      {stars.map(([x, y]) => (
        <path
          key={`${x}-${y}`}
          transform={`translate(${x} ${y})`}
          d="M20 0 L20.71 19.29 L40 20 L20.71 20.71 L20 40 L19.29 20.71 L0 20 L19.29 19.29 Z"
          fill="var(--color-surface)"
          stroke="url(#hero-star)"
          strokeWidth="0.5"
          strokeLinejoin="round"
        />
      ))}
    </svg>
  );
}

const gradText =
  "w-max bg-linear-to-r from-accent to-ink bg-clip-text text-transparent";

function Hero() {
  const { t } = useLanguage();
  return (
    <section className="relative flex flex-col px-4 pt-2 max-md:h-hero-mobile-height max-md:pt-title-top-mobile md:max-xl:h-hero-tablet-height md:max-xl:px-tablet-margin md:max-xl:pt-title-top-tablet xl:block xl:h-hero-height xl:p-0">
      <HeroDecor />

      <Image
        src={portrait}
        alt="Яна Панченко — UX/UI дизайнер"
        priority
        className="z-1 mx-auto mt-6 h-auto w-full max-w-lg max-md:absolute max-md:right-photo-mobile-right max-md:top-photo-mobile-top max-md:m-0 max-md:w-photo-mobile-width max-md:max-w-none md:max-xl:absolute md:max-xl:right-photo-tablet-right md:max-xl:top-photo-tablet-top md:max-xl:m-0 md:max-xl:w-photo-tablet-width md:max-xl:max-w-none xl:absolute xl:right-photo-right xl:top-photo-top xl:m-0 xl:h-photo-height xl:w-photo-width xl:max-w-none"
      />

      <div className="relative z-2 order-first max-md:contents md:max-xl:contents xl:absolute xl:left-page xl:top-hero-top">
        <div className="relative max-md:z-2 md:max-xl:z-2">
          <h1 className="flex flex-col whitespace-nowrap text-heading font-extrabold uppercase max-md:text-heading/12 md:max-xl:text-title xl:text-display">
            <span className="max-xl:w-max max-xl:bg-linear-to-r max-xl:from-accent max-xl:to-ink max-xl:bg-clip-text max-xl:text-transparent">
              {t("hero.t1")}
            </span>
            <span className={`${gradText} max-md:mt-2 md:max-xl:mt-4 xl:mt-4`}>
              {t("hero.t2")}
            </span>
            <span className={gradText}>{t("hero.t3")}</span>
          </h1>
          <p className="mt-3 text-body max-md:absolute max-md:left-tag-mobile-x max-md:top-tag-mobile-y max-md:mt-0 max-md:w-tag-mobile-width max-md:text-micro md:max-xl:absolute md:max-xl:left-tag-tablet-x md:max-xl:top-tag-tablet-y md:max-xl:mt-0 md:max-xl:w-tag-width md:max-xl:text-tag xl:absolute xl:left-tag-x xl:top-tag-y xl:mt-0 xl:w-tag-width xl:text-body">
            {t("hero.tag")}
          </p>
          <svg
            viewBox="0 0 60 60"
            aria-hidden="true"
            className="absolute hidden size-arrow text-accent max-md:left-arrow-mobile-x max-md:top-arrow-mobile-y max-md:block max-md:size-arrow-mobile md:max-xl:left-arrow-tablet-x md:max-xl:top-arrow-tablet-y md:max-xl:block md:max-xl:size-arrow-tablet xl:left-arrow-x xl:top-arrow-y xl:block"
          >
            <path
              d="M6 54 L54 6 M12 6 H54 V48"
              fill="none"
              stroke="currentColor"
              strokeWidth="6"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <p className="mt-4 max-w-lg text-body max-md:hidden md:max-xl:relative md:max-xl:z-2 md:max-xl:mt-4 md:max-xl:max-w-lead-tablet-width xl:w-lead-width xl:max-w-none xl:text-lead">
          {t("hero.lead")}
        </p>
        <div className="mt-6 max-w-lg max-md:relative max-md:z-2 max-md:mt-auto max-md:max-w-none md:max-xl:relative md:max-xl:z-2 md:max-xl:-ml-4 md:max-xl:mt-auto md:max-xl:max-w-none xl:mt-hero-gap xl:max-w-none">
          <CtaSwitch
            primaryLabel={t("hero.works")}
            primaryHref="#cases"
            secondaryLabel={t("hero.discuss")}
            secondaryHref="#contact"
          />
        </div>
      </div>

      <ul className="relative z-2 mt-6 flex flex-wrap gap-3 max-md:absolute max-md:left-4 max-md:top-chips-mobile-top max-md:mt-0 max-md:w-chips-mobile-width max-md:flex-col max-md:flex-nowrap md:max-xl:absolute md:max-xl:left-tablet-margin md:max-xl:top-chips-tablet-top md:max-xl:-ml-1 md:max-xl:mt-0 md:max-xl:w-chips-tablet-width md:max-xl:flex-col md:max-xl:flex-nowrap md:max-xl:gap-card-pad xl:absolute xl:right-page xl:top-hero-top xl:mt-0 xl:w-chips-width xl:flex-col xl:flex-nowrap xl:gap-chip-gap">
        {(["chip.city", "chip.mode", "chip.remote"] as const).map((key) => (
          <li key={key} className="xl:w-full">
            <Chip>{t(key)}</Chip>
          </li>
        ))}
      </ul>

      <div className="relative z-2 mt-4 flex justify-start max-md:absolute max-md:right-4 max-md:top-social-mobile-top max-md:mt-0 md:max-xl:absolute md:max-xl:right-tablet-margin md:max-xl:top-social-tablet-top md:max-xl:mt-0 xl:absolute xl:right-page xl:top-social-top xl:mt-0 xl:justify-end">
        <SocialLinks />
      </div>
    </section>
  );
}

/** Кейси в порядку показу. Щоб додати проєкт, додай сюди рядок і ключі `caseN.title` / `caseN.text` у словник. */
const CASES = [
  { n: 2, image: caseLookAtMe, alt: "Look At Me — редизайн сайту перукарні" },
  { n: 1, image: caseFoxtrot, alt: "Merch landing page — Foxtrot" },
  { n: 3, image: caseParkCoffee, alt: "Park Coffee — лендінг для кав'ярні" },
  { n: 4, image: caseKinder, alt: "Kinder Clubs — сервіс для пошуку дитячих гуртків" },
  { n: 5, image: caseTravelPlan, alt: "TravelPlan — мобільний застосунок для подорожей" },
] as const;

function Cases() {
  const { t } = useLanguage();
  return (
    <section
      id="cases"
      aria-labelledby="cases-title"
      className="edge-fade relative z-3 mx-4 mt-8 max-md:mt-section max-md:px-3 rounded-card bg-linear-to-b from-surface/30 to-canvas/70 p-4 shadow-cases backdrop-blur-md md:max-xl:mx-tablet-margin md:max-xl:mt-cases-tablet-top md:max-xl:px-card-pad md:max-xl:py-section xl:mx-page xl:mt-0 xl:px-card-pad xl:py-section"
    >
      <CaseList
        title={t("cases.title")}
        titleId="cases-title"
        labels={{
          prev: t("cases.prev"),
          next: t("cases.next"),
          start: t("cases.start"),
          end: t("cases.end"),
          list: t("cases.list"),
        }}
      >
        {CASES.map(({ n, image, alt }) => (
          <CaseCard
            key={n}
            href="#"
            image={image}
            alt={alt}
            title={t(`case${n}.title`)}
            text={t(`case${n}.text`)}
          />
        ))}
      </CaseList>
    </section>
  );
}

const CERTIFICATE_URL =
  "https://docs.google.com/document/d/1qCOdJOiGG_Fs3zGsIclE8sX-hOJrafu_w2bOfwv2wuw/edit?usp=sharing";

/** Іконки послуг (контур 24 × 24, колір з `currentColor`). */
function ServiceIcon({ children }: { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  );
}

const SERVICE_ICONS = [
  <ServiceIcon key="s1">
    <path d="M12 19l7-7 3 3-7 7-3-3z" />
    <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
    <path d="M2 2l7.6 7.6" />
    <circle cx="11" cy="11" r="2" />
  </ServiceIcon>,
  <ServiceIcon key="s2">
    <rect x="2" y="3" width="20" height="14" rx="2" />
    <path d="M8 21h8M12 17v4" />
  </ServiceIcon>,
  <ServiceIcon key="s3">
    <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z" />
  </ServiceIcon>,
  <ServiceIcon key="s4">
    <path transform="translate(1 1)" d="M3 3l7.1 17.5 2.5-7.4 7.4-2.5L3 3z" />
  </ServiceIcon>,
  <ServiceIcon key="s5">
    <path d="M12 2l10 5-10 5L2 7l10-5z" />
    <path d="M2 12l10 5 10-5" />
    <path d="M2 17l10 5 10-5" />
  </ServiceIcon>,
  <ServiceIcon key="s6">
    <path d="M6.5 5h11M6.5 19h11M5 6.5v11M19 6.5v11" />
    <rect x="2.5" y="2.5" width="3.5" height="3.5" />
    <rect x="18" y="2.5" width="3.5" height="3.5" />
    <rect x="2.5" y="18" width="3.5" height="3.5" />
    <rect x="18" y="18" width="3.5" height="3.5" />
  </ServiceIcon>,
];

const TOOLS = [
  { name: "Adobe Photoshop", icon: <PhotoshopIcon /> },
  { name: "Chat GPT", icon: <ChatGptIcon /> },
  { name: "Figma", icon: <FigmaIcon /> },
  { name: "Gemini", icon: <GeminiIcon /> },
  { name: "Adobe Illustrator", icon: <IllustratorIcon /> },
  { name: "Claude", icon: <ClaudeIcon /> },
];

function Services() {
  const { t } = useLanguage();
  return (
    <ServicesSection
      servicesTitle={t("services.title")}
      toolsTitle={t("tools.title")}
      services={([1, 2, 3, 4, 5, 6] as const).map((n, i) => ({
        title: t(`services.s${n}.title`),
        text: t(`services.s${n}.text`),
        icon: SERVICE_ICONS[i],
      }))}
      tools={TOOLS}
      certificateTitle={t("certificate.title")}
      certificateText={t("certificate.text")}
      certificateButton={t("certificate.button")}
      certificateHref={CERTIFICATE_URL}
    />
  );
}

function About() {
  const { t } = useLanguage();
  return (
    <AboutSection
      title={t("about.title")}
      name={t("about.name")}
      role={t("about.role")}
      text={t("about.text")}
      stats={([1, 2, 3] as const).map((n) => ({
        value: t(`about.stat${n}.value`),
        label: t(`about.stat${n}.label`),
      }))}
      principles={([1, 2, 3] as const).map((n) => ({
        title: t(`about.p${n}.title`),
        text: t(`about.p${n}.text`),
      }))}
      image={aboutCubes}
    />
  );
}

function Page() {
  const { t, lang, setLang } = useLanguage();
  const onLangChange = (next: Lang) => setLang(next);
  return (
    <div className="overflow-x-hidden">
      <div
        id="top"
        className="relative isolate mx-auto overflow-hidden bg-canvas pb-8 max-md:mobile-stage max-md:pb-4 md:max-xl:tablet-stage md:max-xl:pb-block xl:stage xl:pb-0"
      >
        <Image
          src={heroBg}
          alt=""
          priority
          className="absolute inset-0 -z-10 size-full object-cover max-md:bottom-auto max-md:h-bg-mobile-height max-md:mask-b-from-80% md:max-xl:hidden"
        />
        <Image
          src={heroBgTablet}
          alt=""
          className="absolute inset-x-0 top-0 -z-10 hidden h-bg-tablet-height w-full object-cover mask-b-from-70% md:max-xl:block"
        />
        <div className="relative z-5 px-4 py-4 max-md:pb-0 md:max-xl:px-tablet-margin md:max-xl:pb-0 md:max-xl:pt-header-top xl:absolute xl:inset-x-0 xl:top-0 xl:px-page xl:pb-0 xl:pt-header-top">
          <Header
            logoName={t("logo.name")}
            logoRole={t("logo.role")}
            links={[
              { label: t("nav.works"), href: "#cases", marked: true },
              { label: t("nav.services"), href: "#services" },
              { label: t("nav.process"), href: "#process" },
              { label: t("nav.about"), href: "#about" },
            ]}
            lang={lang}
            onLangChange={onLangChange}
            orderLabel={t("nav.order")}
            orderHref="#contact"
          />
        </div>
        <main>
          <Hero />
          <Cases />
          <About />
          <Services />
        </main>
      </div>
    </div>
  );
}

export type HomePageProps = {
  /** Мова сторінки: українська або англійська. */
  lang?: Lang;
};

/**
 * Перший екран сайту: шапка, головний блок із заголовком, фото, чипсами й соцмережами та блок «Кейси».
 * Збирається з компонентів Header, Chip, SocialLinks, CtaSwitch і CaseCard.
 */
export function HomePage({ lang = "uk" }: HomePageProps) {
  return (
    <LanguageProvider initialLang={lang}>
      <Page />
    </LanguageProvider>
  );
}
