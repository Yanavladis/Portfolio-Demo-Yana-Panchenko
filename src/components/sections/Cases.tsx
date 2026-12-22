"use client";

import { CaseCard } from "../CaseCard";
import { CaseList } from "../CaseList";
import { useLanguage } from "../../i18n/LanguageProvider";
import type { WorkSummary } from "../../lib/work";

/**
 * Блок «Кейси» на головній (id: cases): опубліковані кейси з Keystatic за порядком.
 * Кожна картка веде на сторінку кейсу. Якщо опублікованих кейсів немає, блок не показується.
 */
export function Cases({ works }: { works: WorkSummary[] }) {
  const { t } = useLanguage();
  if (works.length === 0) return null;
  return (
    <section
      id="cases"
      aria-labelledby="cases-title"
      className="edge-fade relative z-3 mx-4 mt-8 max-md:mt-section max-md:px-3 rounded-card bg-linear-to-b from-surface/30 to-canvas/70 p-4 shadow-cases backdrop-blur-md md:max-xl:mx-tablet-margin md:max-xl:mt-cases-tablet-top md:max-xl:px-card-pad md:max-xl:py-section xl:mx-auto xl:max-w-content xl:mt-0 xl:px-card-pad xl:py-section"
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
        {works.map((work) => (
          <CaseCard
            key={work.slug}
            href={`/work/${work.slug}`}
            image={work.cover}
            alt={work.coverAlt}
            title={work.title}
            text={work.summary}
            reveal
          />
        ))}
      </CaseList>
    </section>
  );
}
