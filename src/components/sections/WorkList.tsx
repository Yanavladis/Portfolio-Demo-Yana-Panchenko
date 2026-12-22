"use client";

import { useRef } from "react";
import { CaseCard } from "../CaseCard";
import { useLanguage } from "../../i18n/LanguageProvider";
import type { WorkSummary } from "../../lib/work";
import { Words } from "../../lib/animations/Words";
import { useGradientFlow } from "../../lib/animations/useGradientFlow";
import { introRoot, useFirstScreen } from "../../lib/animations/useFirstScreen";

/** Однакові поля й ширина секцій сторінки (як на «Про мене»). */
const SECTION =
  "relative z-3 mx-4 mt-sections md:max-xl:mx-tablet-margin xl:mx-auto xl:max-w-about";

/**
 * Сторінка `/work` (id: work): заголовок і сітка карток опублікованих кейсів.
 * Дані приходять із Keystatic через `getPublishedWorks`; сортування за полем «Порядок».
 */
export function WorkList({ works }: { works: WorkSummary[] }) {
  const { t } = useLanguage();
  const ref = useRef<HTMLElement>(null);
  useFirstScreen(ref);
  useGradientFlow(ref);
  return (
    <section
      ref={ref}
      {...introRoot}
      id="work"
      aria-labelledby="work-title"
      className={`${SECTION} flex flex-col gap-6 xl:pt-hero-gap`}
    >
      <div className="flex flex-col gap-3">
        <h1
          id="work-title"
          data-intro="title"
          className="w-fit text-lead font-extrabold uppercase md:text-heading"
        >
          <Words text={t("workPage.title")} gradient />
        </h1>
        <p data-intro="text" className="text-body">
          {t("workPage.text")}
        </p>
      </div>
      {works.length === 0 ? (
        <p className="text-body">{t("workPage.empty")}</p>
      ) : (
        <ul
          aria-label={t("workPage.list")}
          data-reveal-group="cards"
          className="edge-fade relative grid grid-cols-1 gap-6 rounded-card bg-linear-to-b from-surface/30 to-canvas/70 p-4 shadow-cases backdrop-blur-md md:grid-cols-2 md:p-6 xl:grid-cols-3"
        >
          {works.map((work) => (
            <li key={work.slug} data-reveal="item">
              <CaseCard
                href={`/work/${work.slug}`}
                image={work.cover}
                alt={work.coverAlt}
                title={work.title}
                text={work.summary}
                role={work.role}
                year={work.year}
                tags={work.tags}
              />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
