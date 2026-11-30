"use client";

import { useState } from "react";

export type CtaSwitchProps = {
  /** Текст першої кнопки (головна дія). */
  primaryLabel: string;
  /** Куди веде перша кнопка. */
  primaryHref: string;
  /** Текст другої кнопки. */
  secondaryLabel: string;
  /** Куди веде друга кнопка. */
  secondaryHref: string;
  /** Яка кнопка активна на початку. */
  initial?: "primary" | "secondary";
};

function Arrow({ shown }: { shown: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={`h-6 shrink-0 transition-[width,margin,opacity] duration-600 ease-out ${shown ? "ml-3 w-6 opacity-100" : "ml-0 w-0 opacity-0"}`}
    >
      <path
        d="M3 12h17M13 5l7 7-7 7"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const item =
  "inline-flex h-btn-height items-center justify-center whitespace-nowrap md:justify-start rounded-control text-lead font-semibold uppercase transition-[background-color,color,padding,box-shadow,opacity] duration-600 ease-out focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-ink";
const itemActive =
  "bg-ink px-6 text-surface hover:bg-accent hover:text-ink hover:inset-ring-1 hover:inset-ring-ink active:bg-ink active:text-surface active:inset-ring-0 active:duration-0";
const itemIdle = "px-0 text-ink hover:opacity-70";

/**
 * Перемикач двох кнопок на першому екрані: «Дивитись роботи» та «Обговорити проєкт».
 * Активна кнопка стає темною і показує стрілку, друга лишається текстом.
 * Натискання на другу робить її активною (анімація 600 мс).
 */
export function CtaSwitch({
  primaryLabel,
  primaryHref,
  secondaryLabel,
  secondaryHref,
  initial = "primary",
}: CtaSwitchProps) {
  const [active, setActive] = useState<"primary" | "secondary">(initial);
  const first = active === "primary";

  return (
    <div
      className={`flex w-full flex-col items-stretch gap-2 rounded-card bg-accent p-2 shadow-cta transition-[padding] duration-600 ease-out md:max-xl:justify-between md:flex-row md:items-center md:gap-6 md:py-3 xl:inline-flex xl:w-auto ${first ? "md:pl-3 md:pr-4" : "md:pl-4 md:pr-3"}`}
    >
      <a
        href={primaryHref}
        onClick={() => setActive("primary")}
        aria-current={first ? "true" : undefined}
        className={`${item} ${first ? itemActive : itemIdle}`}
      >
        {primaryLabel}
        <Arrow shown={first} />
      </a>
      <a
        href={secondaryHref}
        onClick={() => setActive("secondary")}
        aria-current={!first ? "true" : undefined}
        className={`${item} ${!first ? itemActive : itemIdle}`}
      >
        {secondaryLabel}
        <Arrow shown={!first} />
      </a>
    </div>
  );
}
