"use client";

import { useState } from "react";
import { Button } from "./Button";
import type { Lang } from "../i18n/dictionary";

export type NavLink = {
  label: string;
  href: string;
  /** Пункт із крапкою (поточний розділ). */
  marked?: boolean;
};

export type HeaderProps = {
  /** Ім'я під зіркою в логотипі. */
  logoName: string;
  /** Посада під іменем. */
  logoRole: string;
  /** Пункти меню. */
  links: NavLink[];
  /** Активна мова. */
  lang: Lang;
  /** Викликається при виборі мови. */
  onLangChange?: (lang: Lang) => void;
  /** Текст кнопки «Замовити». */
  orderLabel: string;
  /** Куди веде кнопка «Замовити». */
  orderHref: string;
};

function Star() {
  return (
    <svg viewBox="0 0 47 49" fill="none" aria-hidden="true" className="size-8 shrink-0 xl:size-logo">
      <path
        className="fill-accent"
        d="M22.4083 3.02777C23.5572 -1.54431 30.2877 -0.711646 30.2877 4.00255V17.3735L41.6537 14.2219C46.1189 12.9838 48.7644 19.0599 44.8159 21.485L33.2418 28.5936L39.8551 36.9808C42.6642 40.5435 38.3108 45.2914 34.5185 42.801L25.5612 36.9191L12.9035 47.5094C9.64706 50.234 4.9487 46.6769 6.68756 42.8034L13.0665 28.5936L1.40907 18.5164C-1.91139 15.646 1.14575 10.2966 5.30431 11.7004L19.0622 16.3447L22.4083 3.02777Z"
      />
    </svg>
  );
}

/**
 * Шапка сайту: логотип, меню, перемикач мови UA/EN і кнопка «Замовити».
 * На екрані від xl показується в один ряд з лінією знизу; на вужчих меню ховається за кнопкою-бургером.
 */
export function Header({
  logoName,
  logoRole,
  links,
  lang,
  onLangChange,
  orderLabel,
  orderHref,
}: HeaderProps) {
  const [open, setOpen] = useState(false);

  return (
    <header className="px-4 py-4 xl:px-page xl:pb-0 xl:pt-header-top">
      <div className="flex flex-wrap items-center gap-3 xl:h-btn-height xl:flex-nowrap xl:gap-0">
        <a href="#top" aria-label={`${logoName} — ${logoRole}`} className="mr-auto flex items-center gap-3">
          <Star />
          <span className="text-caption uppercase xl:text-lead">
            {logoName}
            <br />
            {logoRole}
          </span>
        </a>

        <nav
          id="main-nav"
          aria-label="Main"
          className={`${open ? "flex" : "hidden"} basis-full flex-col rounded-control bg-surface/60 p-2 xl:ml-0 xl:flex xl:basis-auto xl:flex-row xl:gap-menu xl:bg-transparent xl:py-4`}
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 p-3 text-body uppercase transition-colors hover:text-ink-muted xl:p-0 xl:text-lead"
            >
              {link.marked ? <span aria-hidden="true" className="size-3 shrink-0 rounded-full bg-accent" /> : null}
              {link.label}
            </a>
          ))}
        </nav>

        <div role="group" aria-label="Language" className="flex items-center gap-2 text-body uppercase xl:ml-block xl:text-lead">
          <button
            type="button"
            aria-pressed={lang === "en"}
            onClick={() => onLangChange?.("en")}
            className="uppercase transition-colors hover:text-ink-muted"
          >
            EN
          </button>
          <span aria-hidden="true">/</span>
          <button
            type="button"
            aria-pressed={lang === "uk"}
            onClick={() => onLangChange?.("uk")}
            className="uppercase transition-colors hover:text-ink-muted"
          >
            UA
          </button>
        </div>

        <Button href={orderHref} size="md" className="xl:ml-block xl:p-6 xl:text-lead">
          {orderLabel}
        </Button>

        <button
          type="button"
          aria-label="Menu"
          aria-expanded={open}
          aria-controls="main-nav"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex size-icon items-center justify-center rounded-control bg-surface/50 text-ink xl:hidden"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6">
            <path
              d={open ? "M5 5l14 14M19 5L5 19" : "M4 7h16M4 12h16M4 17h16"}
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>
      <div aria-hidden="true" className="mt-2 hidden h-px bg-linear-to-r from-ink via-ink to-transparent xl:block" />
    </header>
  );
}
