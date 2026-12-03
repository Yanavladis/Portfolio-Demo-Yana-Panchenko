"use client";

import Image from "next/image";
import { Header } from "./Header";
import { About } from "./sections/About";
import { Cases } from "./sections/Cases";
import { Contact } from "./sections/Contact";
import { Footer } from "./sections/Footer";
import { Hero } from "./sections/Hero";
import { Process } from "./sections/Process";
import { Services } from "./sections/Services";
import { LanguageProvider, useLanguage } from "../i18n/LanguageProvider";
import type { Lang } from "../i18n/dictionary";
import heroBg from "../assets/hero-bg.webp";
import heroBgTablet from "../assets/hero-bg-tablet.webp";

function Page() {
  const { t, lang, setLang } = useLanguage();
  const onLangChange = (next: Lang) => setLang(next);
  return (
    <div className="overflow-x-hidden">
      <div
        id="hero"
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
              { label: t("nav.about"), href: "#about" },
              { label: t("nav.services"), href: "#services" },
              { label: t("nav.contact"), href: "#contact" },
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
          <Process />
          <Contact />
        </main>
        <Footer />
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
