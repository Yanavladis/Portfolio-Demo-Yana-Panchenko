"use client";

import Link from "next/link";
import { useLanguage } from "../../i18n/LanguageProvider";

/** Однакові поля й ширина секцій сторінки (як на «Про мене»). */
const SECTION =
  "relative z-3 mx-4 mt-sections md:max-xl:mx-tablet-margin xl:mx-auto xl:max-w-about";

/**
 * Сторінка «не знайдено» (id: not-found): її показує сайт для неіснуючої адреси
 * і для чернетки кейсу, відкритої за прямою адресою.
 */
export function NotFound() {
  const { t } = useLanguage();
  return (
    <section
      id="not-found"
      aria-labelledby="not-found-title"
      className={`${SECTION} flex flex-col items-start gap-4 xl:pt-hero-gap`}
    >
      <h1
        id="not-found-title"
        className="text-lead font-extrabold md:text-heading"
      >
        {t("notFound.title")}
      </h1>
      <p className="text-body">{t("notFound.text")}</p>
      <Link
        href="/"
        className="inline-flex items-center rounded-control bg-ink px-4 py-3 text-caption font-bold uppercase text-surface focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-ink"
      >
        {t("notFound.home")}
      </Link>
    </section>
  );
}
