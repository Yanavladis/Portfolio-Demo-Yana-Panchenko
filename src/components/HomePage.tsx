"use client";

import Image from "next/image";
import { CaseCard } from "./CaseCard";
import { Chip } from "./Chip";
import { CtaSwitch } from "./CtaSwitch";
import { Header } from "./Header";
import { SocialLinks } from "./SocialLinks";
import { LanguageProvider, useLanguage } from "../i18n/LanguageProvider";
import type { Lang } from "../i18n/dictionary";
import heroBg from "../assets/hero-bg.webp";
import portrait from "../assets/portrait.webp";
import caseFoxtrot from "../assets/case-foxtrot.jpg";
import caseLookAtMe from "../assets/case-lookatme.jpg";
import caseParkCoffee from "../assets/case-parkcoffee.jpg";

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
          <stop offset="1" style={{ stopColor: "var(--color-surface)", stopOpacity: 0 }} />
        </linearGradient>
        <linearGradient id="hero-star" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" style={{ stopColor: "var(--color-surface)" }} />
          <stop offset="1" style={{ stopColor: "var(--color-surface)", stopOpacity: 0 }} />
        </linearGradient>
      </defs>
      {lines.map((x) => (
        <rect key={x} x={x} y="0" width="1" height="1324" fill="url(#hero-line)" opacity="0.5" />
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

const gradText = "w-max bg-linear-to-r from-grad-from via-grad-mid to-grad-to bg-clip-text text-transparent";

function Hero() {
  const { t } = useLanguage();
  return (
    <section className="relative flex flex-col px-4 pt-2 xl:block xl:h-hero-height xl:p-0">
      <HeroDecor />

      <Image
        src={portrait}
        alt="Яна Панченко — UX/UI дизайнер"
        priority
        className="z-1 mx-auto mt-6 h-auto w-full max-w-lg xl:absolute xl:right-photo-right xl:top-photo-top xl:m-0 xl:h-photo-height xl:w-photo-width xl:max-w-none"
      />

      <div className="relative z-2 order-first xl:absolute xl:left-page xl:top-hero-top">
        <h1 className="flex flex-col whitespace-nowrap text-heading font-extrabold uppercase xl:text-display">
          <span>{t("hero.t1")}</span>
          <span className={`${gradText} xl:mt-4`}>{t("hero.t2")}</span>
          <span className={gradText}>{t("hero.t3")}</span>
        </h1>
        <p className="mt-3 text-body xl:absolute xl:left-tag-x xl:top-tag-y xl:mt-0 xl:w-tag-width">
          {t("hero.tag")}
        </p>
        <svg
          viewBox="0 0 60 60"
          aria-hidden="true"
          className="absolute hidden size-arrow text-grad-from xl:left-arrow-x xl:top-arrow-y xl:block"
        >
          <path
            d="M6 54 L54 6 M12 6 H54 V48"
            fill="none"
            stroke="currentColor"
            strokeWidth="6"
            strokeLinejoin="round"
          />
        </svg>
        <p className="mt-4 max-w-lg text-body xl:w-lead-width xl:max-w-none xl:text-lead">{t("hero.lead")}</p>
        <div className="mt-6 max-w-lg xl:mt-hero-gap xl:max-w-none">
          <CtaSwitch
            primaryLabel={t("hero.works")}
            primaryHref="#cases"
            secondaryLabel={t("hero.discuss")}
            secondaryHref="#contact"
          />
        </div>
      </div>

      <ul className="relative z-2 mt-6 flex flex-col items-end gap-3 xl:absolute xl:right-page xl:top-hero-top xl:mt-0 xl:w-chips-width xl:items-stretch xl:gap-chip-gap">
        {(["chip.city", "chip.mode", "chip.remote"] as const).map((key) => (
          <li key={key} className="w-full max-xl:max-w-xs">
            <Chip>{t(key)}</Chip>
          </li>
        ))}
      </ul>

      <div className="relative z-2 mt-6 flex justify-end xl:absolute xl:right-page xl:top-social-top xl:mt-0">
        <SocialLinks />
      </div>
    </section>
  );
}

function Cases() {
  const { t } = useLanguage();
  return (
    <section
      id="cases"
      aria-labelledby="cases-title"
      className="edge-fade relative z-3 mx-4 mt-8 rounded-card bg-linear-to-b from-surface/30 to-canvas/70 p-4 shadow-cases backdrop-blur-md xl:mx-page xl:mt-0 xl:px-card-pad xl:py-section"
    >
      <h2 id="cases-title" className="mb-card-pad text-lead font-bold">
        {t("cases.title")}
      </h2>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3 xl:gap-gutter">
        <CaseCard
          href="#"
          image={caseFoxtrot}
          alt="Merch landing page — Foxtrot"
          title={t("case1.title")}
          text={t("case1.text")}
        />
        <CaseCard
          href="#"
          image={caseLookAtMe}
          alt="Look At Me — редизайн сайту перукарні"
          title={t("case2.title")}
          text={t("case2.text")}
        />
        <CaseCard
          href="#"
          image={caseParkCoffee}
          alt="Park Coffee — лендінг для кав'ярні"
          title={t("case3.title")}
          text={t("case3.text")}
        />
      </div>
    </section>
  );
}

function Page() {
  const { t, lang, setLang } = useLanguage();
  const onLangChange = (next: Lang) => setLang(next);
  return (
    <div className="overflow-x-hidden">
      <div id="top" className="relative isolate mx-auto overflow-hidden bg-canvas pb-8 xl:stage xl:pb-0">
        <Image src={heroBg} alt="" priority className="absolute inset-0 -z-10 size-full object-cover" />
        <div className="relative z-5 xl:absolute xl:inset-x-0 xl:top-0">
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
