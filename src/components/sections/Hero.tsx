"use client";

import Image from "next/image";
import { Chip } from "../Chip";
import { CtaSwitch } from "../CtaSwitch";
import { SocialLinks } from "../SocialLinks";
import { useRef } from "react";
import { useLanguage } from "../../i18n/LanguageProvider";
import { Words } from "../../lib/animations/Words";
import { introRoot, useFirstScreen } from "../../lib/animations/useFirstScreen";
import portrait from "../../assets/portrait.webp";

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

/** Градієнт заголовка задаємо словам (`Words`), а не рядку: так слова можна анімувати. */
const gradWord =
  "bg-linear-to-r from-accent to-ink bg-clip-text text-transparent";
const gradWordMobile =
  "max-xl:bg-linear-to-r max-xl:from-accent max-xl:to-ink max-xl:bg-clip-text max-xl:text-transparent";

export function Hero() {
  const { t } = useLanguage();
  const ref = useRef<HTMLElement>(null);
  useFirstScreen(ref);
  return (
    <section
      ref={ref}
      {...introRoot}
      className="relative flex flex-col px-4 pt-2 max-md:h-hero-mobile-height max-md:pt-title-top-mobile md:max-xl:h-hero-tablet-height md:max-xl:px-tablet-margin md:max-xl:pt-title-top-tablet xl:block xl:h-hero-height xl:p-0"
    >
      <HeroDecor />

      <Image
        src={portrait}
        alt="Яна Панченко — UX/UI дизайнер"
        priority
        data-intro="media"
        className="z-1 mx-auto mt-6 h-auto w-full max-w-lg max-md:absolute max-md:right-photo-mobile-right max-md:top-photo-mobile-top max-md:m-0 max-md:w-photo-mobile-width max-md:max-w-none md:max-xl:absolute md:max-xl:right-photo-tablet-right md:max-xl:top-photo-tablet-top md:max-xl:m-0 md:max-xl:w-photo-tablet-width md:max-xl:max-w-none xl:absolute xl:right-photo-right xl:top-photo-top xl:m-0 xl:h-photo-height xl:w-photo-width xl:max-w-none"
      />

      <div className="relative z-2 order-first max-md:contents md:max-xl:contents xl:absolute xl:left-page xl:top-hero-top">
        <div className="relative max-md:z-2 md:max-xl:z-2">
          <h1
            data-intro="title"
            className="flex flex-col whitespace-nowrap text-heading font-extrabold uppercase max-md:text-heading/12 md:max-xl:text-title xl:text-display"
          >
            <span className="max-xl:w-max">
              <Words text={t("hero.t1")} gradient={gradWordMobile} />
            </span>
            <span className="w-max max-md:mt-2 md:max-xl:mt-4 xl:mt-4">
              <Words text={t("hero.t2")} gradient={gradWord} />
            </span>
            <span className="w-max">
              <Words text={t("hero.t3")} gradient={gradWord} />
            </span>
          </h1>
          <p
            data-intro="tag"
            className="mt-3 text-body max-md:absolute max-md:left-tag-mobile-x max-md:top-tag-mobile-y max-md:mt-0 max-md:w-tag-mobile-width max-md:text-micro md:max-xl:absolute md:max-xl:left-tag-tablet-x md:max-xl:top-tag-tablet-y md:max-xl:mt-0 md:max-xl:w-tag-width md:max-xl:text-tag xl:absolute xl:left-tag-x xl:top-tag-y xl:mt-0 xl:w-tag-width xl:text-body"
          >
            {t("hero.tag")}
          </p>
          <svg
            viewBox="0 0 60 60"
            aria-hidden="true"
            data-intro="tag"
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
        <p
          data-intro="text"
          className="mt-4 max-w-lg text-body max-md:hidden md:max-xl:relative md:max-xl:z-2 md:max-xl:mt-4 md:max-xl:max-w-lead-tablet-width xl:w-lead-width xl:max-w-none xl:text-lead"
        >
          {t("hero.lead")}
        </p>
        <div
          data-intro="cta"
          className="mt-6 max-w-lg max-md:relative max-md:z-2 max-md:mt-auto max-md:max-w-none md:max-xl:relative md:max-xl:z-2 md:max-xl:-ml-4 md:max-xl:mt-auto md:max-xl:max-w-none xl:mt-hero-gap xl:max-w-none"
        >
          <CtaSwitch
            primaryLabel={t("hero.works")}
            primaryHref="#cases"
            secondaryLabel={t("hero.discuss")}
            secondaryHref="#contact"
          />
        </div>
      </div>

      <ul
        data-intro="extra"
        className="relative z-2 mt-6 flex flex-wrap gap-3 max-md:absolute max-md:left-4 max-md:top-chips-mobile-top max-md:mt-0 max-md:w-chips-mobile-width max-md:flex-col max-md:flex-nowrap md:max-xl:absolute md:max-xl:left-tablet-margin md:max-xl:top-chips-tablet-top md:max-xl:-ml-1 md:max-xl:mt-0 md:max-xl:w-chips-tablet-width md:max-xl:flex-col md:max-xl:flex-nowrap md:max-xl:gap-card-pad xl:absolute xl:right-page xl:top-hero-top xl:mt-0 xl:w-chips-width xl:flex-col xl:flex-nowrap xl:gap-chip-gap"
      >
        {(["chip.city", "chip.mode", "chip.remote"] as const).map((key) => (
          <li key={key} className="xl:w-full">
            <Chip>{t(key)}</Chip>
          </li>
        ))}
      </ul>

      <div
        data-intro="extra"
        className="relative z-2 mt-4 flex justify-start max-md:absolute max-md:right-4 max-md:top-social-mobile-top max-md:mt-0 md:max-xl:absolute md:max-xl:right-tablet-margin md:max-xl:top-social-tablet-top md:max-xl:mt-0 xl:absolute xl:right-page xl:top-social-top xl:mt-0 xl:justify-end"
      >
        <SocialLinks />
      </div>
    </section>
  );
}
