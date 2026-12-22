"use client";

import { useRef, useState } from "react";
import { Button } from "./Button";
import type { Lang } from "../i18n/dictionary";
import { Star } from "./Star";
import { useSpinOnHover } from "../lib/animations/useSpinOnHover";

// Контур фокусу для клавіатури (Tab), як у Button.
const focusRing =
  "focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-ink";

export type NavLink = {
  label: string;
  href: string;
  /** Поточна сторінка: пункт із крапкою й `aria-current="page"`. */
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
  /** Куди веде логотип. За замовчуванням на початок цієї сторінки. */
  logoHref?: string;
};

/**
 * Шапка сайту: логотип, меню, перемикач мови UA/EN і кнопка «Замовити».
 * На екрані від xl показується в один ряд з лінією знизу; на вужчих меню ховається за кнопкою-бургером (44 × 44 px), яку закриває й Esc.
 * Поточну сторінку позначає пункт з `marked`: крапка й `aria-current="page"`.
 */
export function Header({
  logoName,
  logoRole,
  links,
  lang,
  onLangChange,
  orderLabel,
  orderHref,
  logoHref = "#hero",
}: HeaderProps) {
  const [open, setOpen] = useState(false);
  const logoRef = useRef<HTMLAnchorElement>(null);
  useSpinOnHover(logoRef);

  return (
    <header
      data-site-header=""
      onKeyDown={(event) => {
        if (event.key === "Escape") setOpen(false);
      }}
    >
      <div className="flex flex-wrap items-center gap-3 max-md:gap-x-6 max-md:gap-y-4 md:max-xl:min-h-btn-tablet md:max-xl:gap-x-0 xl:h-btn-height xl:flex-nowrap xl:gap-0">
        <a
          ref={logoRef}
          href={logoHref}
          aria-label={`${logoName} — ${logoRole}`}
          className={`mr-auto flex items-center gap-3 max-md:gap-2 ${focusRing}`}
        >
          <Star className="size-8 shrink-0 max-md:ml-1 max-md:size-6 md:max-xl:ml-2 xl:size-logo" />
          <span className="text-caption uppercase max-md:text-tag/4.5 md:max-xl:text-label xl:text-lead">
            {logoName}
            <br />
            {logoRole}
          </span>
        </a>

        <nav
          id="main-nav"
          aria-label="Main"
          className={`${open ? "flex" : "hidden"} order-3 basis-full xl:order-0 flex-col rounded-control bg-surface/60 p-2 xl:ml-0 xl:flex xl:basis-auto xl:flex-row xl:gap-menu xl:bg-transparent xl:py-4`}
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              aria-current={link.marked ? "page" : undefined}
              onClick={() => setOpen(false)}
              className={`flex items-center gap-3 p-3 text-body uppercase transition-colors hover:text-ink-muted xl:px-0 xl:py-2 xl:text-lead ${focusRing}`}
            >
              {link.marked ? (
                <span
                  aria-hidden="true"
                  className="size-3 shrink-0 rounded-full bg-accent"
                />
              ) : null}
              {link.label}
            </a>
          ))}
        </nav>

        <div
          role="group"
          aria-label="Language"
          className="flex items-center text-body uppercase max-md:text-tag/4.5 md:max-xl:ml-6 xl:ml-block xl:text-lead"
        >
          <button
            type="button"
            aria-pressed={lang === "en"}
            onClick={() => onLangChange?.("en")}
            className={`p-2 uppercase transition-colors hover:text-ink-muted ${focusRing}`}
          >
            EN
          </button>
          <span aria-hidden="true">/</span>
          <button
            type="button"
            aria-pressed={lang === "uk"}
            onClick={() => onLangChange?.("uk")}
            className={`p-2 uppercase transition-colors hover:text-ink-muted ${focusRing}`}
          >
            UA
          </button>
        </div>

        <Button
          href={orderHref}
          size="md"
          className="max-md:order-2 max-md:ml-auto max-md:h-btn-mobile max-md:px-4 max-md:py-0 max-md:text-label/5 md:max-xl:order-2 md:max-xl:ml-6 md:max-xl:h-btn-tablet md:max-xl:px-6 md:max-xl:py-0 md:max-xl:text-lead xl:ml-block xl:p-6 xl:text-lead"
        >
          {orderLabel}
        </Button>

        <button
          type="button"
          aria-label="Menu"
          aria-expanded={open}
          aria-controls="main-nav"
          onClick={() => setOpen((v) => !v)}
          className={`inline-flex size-burger items-center justify-center rounded-control bg-surface text-ink max-md:order-1 md:max-xl:order-1 md:max-xl:ml-6 xl:hidden ${focusRing}`}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6">
            <path
              d={open ? "M5 5l14 14M19 5L5 19" : "M4 6h16M10 12h10M4 18h16"}
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap={open ? "round" : "butt"}
            />
          </svg>
        </button>
      </div>
      <div
        aria-hidden="true"
        className="mt-2 h-px bg-linear-to-r from-ink via-ink to-ink/0"
      />
    </header>
  );
}
