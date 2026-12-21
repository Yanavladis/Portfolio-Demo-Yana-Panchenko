"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, type ReactNode } from "react";
import { CaseCard } from "../CaseCard";
import { useLanguage } from "../../i18n/LanguageProvider";
import type { WorkSummary } from "../../lib/work";
import { Words } from "../../lib/animations/Words";
import { introRoot, useFirstScreen } from "../../lib/animations/useFirstScreen";

/** Однакові поля й ширина секцій сторінки (як на «Про мене»). */
const SECTION =
  "relative z-3 mx-4 mt-sections md:max-xl:mx-tablet-margin xl:mx-auto xl:max-w-about";

/**
 * Сторінка кейсу `/work/[slug]` (id: case): назва, роль, рік, теги, обкладинка, текст і блок «Інші роботи».
 * Підписи «Роль», «Рік» і «Інші роботи» однакові для всіх кейсів, тому лежать у шаблоні (словнику),
 * а не в полях. Текст кейсу приходить готовим (`children`): абзаци й картинки в порядку з адмінки.
 */
export function WorkCase({
  work,
  others,
  children,
}: {
  work: WorkSummary;
  others: WorkSummary[];
  children: ReactNode;
}) {
  const { t } = useLanguage();
  const ref = useRef<HTMLElement>(null);
  useFirstScreen(ref);
  return (
    <>
      <article
        ref={ref}
        {...introRoot}
        id="case"
        aria-labelledby="case-title"
        className={`${SECTION} flex flex-col gap-6 xl:pt-hero-gap`}
      >
        <Link
          href="/work"
          data-intro="tag"
          className="inline-flex w-fit items-center py-2 text-caption font-bold underline focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-ink"
        >
          ← {t("casePage.back")}
        </Link>
        <h1
          id="case-title"
          data-intro="title"
          className="text-lead font-extrabold md:text-heading"
        >
          <Words text={work.title} />
        </h1>
        <dl
          data-intro="text"
          className="flex flex-wrap items-center gap-x-6 gap-y-3 text-body"
        >
          <div className="flex gap-2">
            <dt className="font-bold">{t("casePage.role")}:</dt>
            <dd>{work.role}</dd>
          </div>
          <div className="flex gap-2">
            <dt className="font-bold">{t("casePage.year")}:</dt>
            <dd>{work.year}</dd>
          </div>
          <div className="flex gap-2">
            <dt className="sr-only">{t("casePage.tags")}</dt>
            <dd>
              <ul className="flex flex-wrap gap-2">
                {work.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-control border border-line px-2 py-1 text-tag"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        </dl>
        <Image
          src={work.cover.src}
          width={work.cover.width}
          height={work.cover.height}
          alt={work.coverAlt}
          priority
          data-intro="media"
          sizes="(min-width: 1280px) 1430px, 100vw"
          className="h-auto w-full rounded-card"
        />
        <div className="flex flex-col gap-4 rounded-card bg-surface/30 p-4 shadow-glass backdrop-blur-md md:p-6">
          {children}
        </div>
      </article>
      {others.length > 0 ? (
        <section
          id="case-others"
          aria-labelledby="case-others-title"
          className={`${SECTION} flex flex-col gap-6`}
        >
          <h2
            id="case-others-title"
            data-reveal="words line"
            className="rule-b pb-3 text-lead font-bold"
          >
            <Words text={t("casePage.others")} />
          </h2>
          <ul
            data-reveal-group=""
            className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3"
          >
            {others.map((other) => (
              <li key={other.slug} data-reveal="item">
                <CaseCard
                  href={`/work/${other.slug}`}
                  image={other.cover}
                  alt={other.coverAlt}
                  title={other.title}
                  text={other.summary}
                  role={other.role}
                  year={other.year}
                  tags={other.tags}
                />
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </>
  );
}
