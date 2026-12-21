"use client";

import Link from "next/link";
import { useRef } from "react";
import { useLanguage } from "../../i18n/LanguageProvider";
import { Words } from "../../lib/animations/Words";
import { introRoot, useFirstScreen } from "../../lib/animations/useFirstScreen";

/** Однакові поля й ширина секцій сторінки (як на «Про мене»). */
const SECTION =
  "relative z-3 mx-4 mt-sections md:max-xl:mx-tablet-margin xl:mx-auto xl:max-w-about";

/**
 * Сторінка «не знайдено» (id: not-found): її показує сайт для неіснуючої адреси
 * і для чернетки кейсу, відкритої за прямою адресою.
 */
export function NotFound() {
  const { t } = useLanguage();
  const ref = useRef<HTMLElement>(null);
  useFirstScreen(ref);
  return (
    <section
      ref={ref}
      {...introRoot}
      id="not-found"
      aria-labelledby="not-found-title"
      className={`${SECTION} flex flex-col items-start gap-4 xl:pt-hero-gap`}
    >
      <h1
        id="not-found-title"
        data-intro="title"
        className="text-lead font-extrabold md:text-heading"
      >
        <Words text={t("notFound.title")} />
      </h1>
      <p data-intro="text" className="text-body">
        {t("notFound.text")}
      </p>
      <Link
        href="/"
        data-intro="cta"
        className="inline-flex items-center rounded-control bg-ink px-4 py-3 text-caption font-bold uppercase text-surface focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-ink"
      >
        {t("notFound.home")}
      </Link>
    </section>
  );
}
