"use client";

import { useState } from "react";
import { Button } from "./Button";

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
      className={`h-6 shrink-0 transition-grow duration-600 ease-out ${shown ? "ml-3 w-6 opacity-100" : "ml-0 w-0 opacity-0"}`}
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
      className={`flex w-full flex-col items-stretch gap-2 rounded-card bg-accent p-2 shadow-cta max-md:gap-0 max-md:p-3 max-md:pb-2 transition-pad duration-600 ease-out md:max-xl:justify-between md:flex-row md:items-center md:gap-6 md:py-3 xl:inline-flex xl:w-auto ${first ? "md:pl-3 md:pr-4" : "md:pl-4 md:pr-3"}`}
    >
      <Button
        href={primaryHref}
        onClick={() => setActive("primary")}
        aria-current={first ? "true" : undefined}
        variant={first ? "primary" : "ghost"}
        className={
          first
            ? "max-md:p-3 max-md:text-caption md:max-xl:px-4 md:max-xl:py-3 md:max-xl:text-body"
            : "px-0 max-md:py-3 max-md:text-caption md:max-xl:py-3 md:max-xl:text-body"
        }
      >
        {primaryLabel}
        <Arrow shown={first} />
      </Button>
      <Button
        href={secondaryHref}
        onClick={() => setActive("secondary")}
        aria-current={!first ? "true" : undefined}
        variant={!first ? "primary" : "ghost"}
        className={
          !first
            ? "max-md:p-3 max-md:text-caption md:max-xl:px-4 md:max-xl:py-3 md:max-xl:text-body"
            : "px-0 max-md:py-3 max-md:text-caption md:max-xl:py-3 md:max-xl:text-body"
        }
      >
        {secondaryLabel}
        <Arrow shown={!first} />
      </Button>
    </div>
  );
}
