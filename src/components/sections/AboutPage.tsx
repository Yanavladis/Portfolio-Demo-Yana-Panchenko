"use client";

import Image from "next/image";
import { useRef } from "react";
import { Button } from "../Button";
import { Chip } from "../Chip";
import {
  ChatGptIcon,
  ClaudeIcon,
  FigmaIcon,
  GeminiIcon,
  IllustratorIcon,
  PhotoshopIcon,
} from "./ToolIcons";
import { useLanguage } from "../../i18n/LanguageProvider";
import { Words } from "../../lib/animations/Words";
import { useGradientFlow } from "../../lib/animations/useGradientFlow";
import { introRoot, useFirstScreen } from "../../lib/animations/useFirstScreen";
import aboutPhoto from "../../assets/about-photo-2.webp";

const CERTIFICATE_URL =
  "https://docs.google.com/document/d/1qCOdJOiGG_Fs3zGsIclE8sX-hOJrafu_w2bOfwv2wuw/edit?usp=sharing";

const TOOLS = [
  { name: "Figma", Icon: FigmaIcon },
  { name: "Adobe Photoshop", Icon: PhotoshopIcon },
  { name: "Adobe Illustrator", Icon: IllustratorIcon },
  { name: "Claude", Icon: ClaudeIcon },
  { name: "Chat GPT", Icon: ChatGptIcon },
  { name: "Gemini", Icon: GeminiIcon },
];

/** Однакові поля й ширина всіх секцій сторінки (як у секціях головної). */
const SECTION =
  "relative z-3 mx-4 mt-sections md:max-xl:mx-tablet-margin xl:mx-auto xl:max-w-about";

/** Стрілка на кнопках, як на сайті. */
function Arrow() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="ml-2 size-6"
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

/** Заголовок секції з градієнтною лінією внизу. */
function SectionTitle({ id, children }: { id: string; children: string }) {
  return (
    <h2
      id={id}
      data-reveal="words line"
      className="rule-b pb-3 text-lead font-bold max-md:text-label/5"
    >
      <Words text={children} />
    </h2>
  );
}

/** Шапка сторінки: ім'я, посада, чипси й фото. */
function Intro() {
  const { t } = useLanguage();
  const ref = useRef<HTMLElement>(null);
  useFirstScreen(ref);
  useGradientFlow(ref);
  return (
    <section
      ref={ref}
      {...introRoot}
      id="about-intro"
      aria-labelledby="about-intro-title"
      className={`${SECTION} grid grid-cols-1 items-center gap-8 max-md:gap-y-4 md:max-xl:grid-cols-12 md:max-xl:gap-y-4 xl:grid-cols-12 xl:gap-x-gutter xl:pt-hero-gap`}
    >
      <div className="flex flex-col gap-4 max-xl:contents xl:col-span-7">
        <p
          data-intro="tag"
          className="edge-fade relative w-fit rounded-control bg-surface/20 px-4 py-3 text-label uppercase shadow-glass md:max-xl:col-span-12"
        >
          {t("about.title")}
        </p>
        <h1
          id="about-intro-title"
          data-intro="title"
          className="w-fit text-heading font-extrabold uppercase md:text-title md:max-xl:col-span-12"
        >
          <Words text={t("about.name")} gradient />
        </h1>
        <p
          data-intro="text"
          className="text-lead text-ink-muted md:max-xl:col-span-12"
        >
          {t("about.role")}
        </p>
        <div
          data-intro="extra"
          className="flex w-full max-w-chips-width flex-col gap-3 max-md:hidden md:max-xl:relative md:max-xl:z-4 md:max-xl:col-span-6 md:max-xl:col-start-1 md:max-xl:row-start-4 md:max-xl:mb-12 md:max-xl:self-end"
        >
          <Chip>{t("chip.city")}</Chip>
          <Chip>{t("chip.mode")}</Chip>
          <Chip>{t("chip.remote")}</Chip>
        </div>
      </div>
      <div
        data-intro="media"
        className="relative pb-6 pr-6 max-md:col-start-1 max-md:row-start-4 max-md:mt-4 md:max-xl:col-span-8 md:max-xl:col-start-5 md:max-xl:row-start-4 xl:col-span-5"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 left-6 top-6 rounded-card bg-accent"
        />
        <Image
          src={aboutPhoto}
          alt={t("aboutPage.photoAlt")}
          priority
          className="relative h-auto w-full rounded-card"
        />
      </div>
      {/* На телефоні чипси лежать поверх фото в лівому нижньому куті. */}
      <div
        data-intro="extra"
        className="relative z-4 col-start-1 row-start-4 mb-10 ml-3 flex w-40 flex-col gap-2 self-end md:hidden"
      >
        <Chip compact>{t("chip.city")}</Chip>
        <Chip compact>{t("chip.mode")}</Chip>
        <Chip compact>{t("chip.remote")}</Chip>
      </div>
    </section>
  );
}

/** «Моя історія»: основний абзац і картка з другим абзацом. */
function Story() {
  const { t } = useLanguage();
  return (
    <section
      id="about-story"
      aria-labelledby="about-story-title"
      className={`${SECTION} grid grid-cols-1 items-start gap-8 xl:grid-cols-2 xl:gap-x-gutter`}
    >
      <div className="flex flex-col gap-4">
        <SectionTitle id="about-story-title">
          {t("aboutPage.story.title")}
        </SectionTitle>
        <p data-reveal="fade" className="text-body max-md:text-caption">
          {t("aboutPage.story.p1")}
        </p>
      </div>
      <div
        data-reveal="fade"
        className="edge-fade relative rounded-card bg-surface/60 p-6 md:p-8"
      >
        <p className="text-lead max-md:text-body">{t("aboutPage.story.p2")}</p>
      </div>
    </section>
  );
}

/** «Як я працюю»: три принципи в ряд (на планшеті й телефоні один під одним). */
function Principles() {
  const { t } = useLanguage();
  const items = [
    { n: "01", title: t("about.p1.title"), text: t("aboutPage.p1.text") },
    { n: "02", title: t("about.p2.title"), text: t("aboutPage.p2.text") },
    { n: "03", title: t("about.p3.title"), text: t("aboutPage.p3.text") },
  ];
  return (
    <section
      id="about-principles"
      aria-labelledby="about-principles-title"
      className={`${SECTION} flex flex-col gap-6`}
    >
      <SectionTitle id="about-principles-title">
        {t("aboutPage.principles.title")}
      </SectionTitle>
      <ul
        data-reveal-group=""
        className="grid grid-cols-1 gap-8 max-md:gap-6 xl:grid-cols-3 xl:gap-x-gutter"
      >
        {items.map((item) => (
          <li key={item.n} data-reveal="item" className="flex flex-col gap-3">
            <span className="text-lead font-bold text-ink-muted">{item.n}</span>
            <h3 data-reveal="line" className="rule-b pb-2 text-label font-bold">
              {item.title}
            </h3>
            <p className="text-caption">{item.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** «Інструменти»: шість програм, з якими я працюю. */
function Tools() {
  const { t } = useLanguage();
  return (
    <section
      id="about-tools"
      aria-labelledby="about-tools-title"
      className={`${SECTION} flex flex-col gap-6`}
    >
      <SectionTitle id="about-tools-title">{t("tools.title")}</SectionTitle>
      <ul
        data-reveal-group=""
        className="grid grid-cols-2 gap-x-4 gap-y-6 rounded-card bg-surface/45 p-4 md:grid-cols-3 md:p-8 xl:grid-cols-6"
      >
        {TOOLS.map(({ name, Icon }) => (
          <li
            key={name}
            data-reveal="item"
            className="flex min-w-0 items-center gap-3 max-md:gap-2"
          >
            <span
              aria-hidden="true"
              className="box-border flex size-12 shrink-0 items-center justify-center border-2 border-ink-muted text-ink-muted max-md:size-10"
            >
              <Icon className="size-full" />
            </span>
            <span className="min-w-0 text-body font-bold max-md:text-caption">
              {name}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** «Коротко про мене»: чотири факти й сертифікат. */
function Facts() {
  const { t } = useLanguage();
  const facts = [1, 2, 3, 4].map((i) => ({
    value: t(`aboutPage.fact${i}.value` as "aboutPage.fact1.value"),
    label: t(`aboutPage.fact${i}.label` as "aboutPage.fact1.label"),
    text: t(`aboutPage.fact${i}.text` as "aboutPage.fact1.text"),
  }));
  return (
    <section
      id="about-facts"
      aria-labelledby="about-facts-title"
      className={`${SECTION} edge-fade rounded-card bg-surface p-6 max-md:p-4 md:p-8`}
    >
      <div className="flex flex-col gap-6">
        <SectionTitle id="about-facts-title">
          {t("aboutPage.facts.title")}
        </SectionTitle>
        <dl
          data-reveal-group=""
          className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-x-gutter md:gap-y-8"
        >
          {facts.map((fact) => (
            <div
              key={fact.label}
              data-reveal="item"
              className="grid grid-cols-[auto_1fr] grid-rows-[auto_1fr] items-start gap-x-3 gap-y-1 md:gap-x-4"
            >
              <dd className="col-start-1 row-span-2 row-start-1 flex items-start gap-about-mark text-heading max-md:text-lead">
                <span
                  aria-hidden="true"
                  className="mt-3 size-2.5 shrink-0 bg-ink-muted max-md:mt-2 max-md:size-2"
                />
                {fact.value}
              </dd>
              <dt className="col-start-2 row-start-1 text-label font-bold uppercase max-md:pt-1 md:pt-2 xl:pt-3">
                {fact.label}
              </dt>
              <dd className="col-start-2 row-start-2 text-caption text-ink-muted">
                {fact.text}
              </dd>
            </div>
          ))}
        </dl>
        <div data-reveal="line" className="rule-b" aria-hidden="true" />
        <div
          data-reveal="fade"
          className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between"
        >
          <div className="flex flex-col gap-1">
            <span className="text-caption">{t("certificate.title")}</span>
            <span className="text-body font-bold">{t("certificate.text")}</span>
          </div>
          <Button
            href={CERTIFICATE_URL}
            size="md"
            target="_blank"
            rel="noopener noreferrer"
            className="max-md:w-full max-md:px-3 max-md:text-caption"
          >
            {t("certificate.button")}
            <Arrow />
          </Button>
        </div>
      </div>
    </section>
  );
}

/** Закличний блок: картка по центру з кнопкою на сторінку «Контакти». */
function Cta() {
  const { t } = useLanguage();
  return (
    <section
      id="about-cta"
      aria-labelledby="about-cta-title"
      data-reveal="fade"
      className={`${SECTION} edge-fade mb-8 flex flex-col items-center gap-4 rounded-card bg-accent p-8 text-center max-md:p-4`}
    >
      <h2 id="about-cta-title" className="text-lead font-bold md:text-heading">
        {t("aboutPage.cta.title")}
      </h2>
      <p className="text-body max-md:text-caption">{t("aboutPage.cta.text")}</p>
      <Button
        href="/contact"
        size="md"
        className="max-md:w-full max-md:px-3 max-md:text-caption"
      >
        {t("aboutPage.cta.button")}
        <Arrow />
      </Button>
    </section>
  );
}

/** Сторінка «Про мене»: шість секцій одна під одною. Шапку й футер дає layout. */
export function AboutPage() {
  return (
    <>
      <Intro />
      <Story />
      <Principles />
      <Tools />
      <Facts />
      <Cta />
    </>
  );
}
