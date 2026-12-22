"use client";

import { Children, useCallback, useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { Button } from "./Button";

export type CaseListLabels = {
  /** Підпис кнопки «назад». */
  prev: string;
  /** Підпис кнопки «далі». */
  next: string;
  /** Пояснення, чому «назад» вимкнена. */
  start: string;
  /** Пояснення, чому «далі» вимкнена. */
  end: string;
  /** Назва прокручуваного списку для скрінрідерів. */
  list: string;
};

export type CaseListProps = {
  /** Заголовок блоку. */
  title: string;
  /** `id` заголовка, щоб секція могла посилатися на нього через `aria-labelledby`. */
  titleId: string;
  /** Підписи кнопок і списку. */
  labels: CaseListLabels;
  /** Картки кейсів (`CaseCard`). */
  children: ReactNode;
  /** Токени розкладки сторінки для обгортки списку (ширина на планшеті). */
  className?: string;
  /** Токени розкладки сторінки для самого списку (проміжки, висота прокрутки). */
  listClassName?: string;
};

/** Скільки карток видно одразу на десктопі. Якщо кейсів більше, з'являються стрілки. */
const VISIBLE = 3;

/** Через скільки мілісекунд список сам гортається на планшеті й мобільному. */
const AUTOPLAY_MS = 5000;

function ArrowIcon({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={flip ? "size-6 rotate-180" : "size-6"}
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

/**
 * Список кейсів із заголовком.
 * Картки йдуть в один ряд і гортаються вбік.
 * Десктоп: видно три, гортається стрілками ← → (вони з'являються, тільки якщо кейсів більше трьох).
 * Планшет і мобільний: видно одну, без стрілок, гортається сама кожні кілька секунд і свайпом,
 * по колу: після останньої знову йде перша (для цього на цих ширинах список продубльований).
 */
export function CaseList({
  title,
  titleId,
  labels,
  children,
  className = "",
  listClassName = "",
}: CaseListProps) {
  const listRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const count = Children.count(children);
  const scrollable = count > VISIBLE;

  const update = useCallback(() => {
    const el = listRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 1);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 1);
  }, []);

  useEffect(() => {
    const el = listRef.current;
    if (!el) return;
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, [update]);

  const move = (direction: 1 | -1) => {
    const el = listRef.current;
    if (!el) return;
    const items = el.children;
    const step =
      items.length > 1
        ? (items[1] as HTMLElement).offsetLeft -
          (items[0] as HTMLElement).offsetLeft
        : el.clientWidth;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({
      left: direction * step,
      behavior: calm ? "instant" : "smooth",
    });
  };

  // Автогортання тільки нижче десктопа: пауза, поки на списку курсор, палець чи фокус,
  // коли блок поза екраном, і зовсім вимкнене, якщо в системі обрано «менше руху».
  useEffect(() => {
    const el = listRef.current;
    if (!el || !scrollable) return;
    const narrow = window.matchMedia("(max-width: 1279px)");
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    let paused = false;
    let visible = true;
    const pause = () => {
      paused = true;
    };
    const resume = () => {
      paused = false;
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { threshold: 0.5 },
    );
    observer.observe(el);
    const timer = window.setInterval(() => {
      if (paused || !visible || !narrow.matches || calm.matches) return;
      // Список записаний двічі. Коли дійшли до початку копії, непомітно
      // повертаємось на таку саму картку в оригіналі, і рух іде по колу.
      const copy = el.children[count] as HTMLElement | undefined;
      const first = el.children[0] as HTMLElement;
      if (copy) {
        const lap = copy.offsetLeft - first.offsetLeft;
        if (el.scrollLeft >= lap - 2) {
          el.scrollTo({ left: el.scrollLeft - lap, behavior: "instant" });
        }
      }
      move(1);
    }, AUTOPLAY_MS);
    el.addEventListener("pointerenter", pause);
    el.addEventListener("pointerleave", resume);
    el.addEventListener("touchstart", pause, { passive: true });
    el.addEventListener("touchend", resume, { passive: true });
    el.addEventListener("focusin", pause);
    el.addEventListener("focusout", resume);
    return () => {
      window.clearInterval(timer);
      observer.disconnect();
      el.removeEventListener("pointerenter", pause);
      el.removeEventListener("pointerleave", resume);
      el.removeEventListener("touchstart", pause);
      el.removeEventListener("touchend", resume);
      el.removeEventListener("focusin", pause);
      el.removeEventListener("focusout", resume);
    };
  }, [scrollable, count]);

  return (
    <>
      <div className="mb-card-pad flex items-center justify-between gap-4">
        <h2
          id={titleId}
          className="text-lead font-bold max-md:text-label/5"
        >
          {title}
        </h2>
        {scrollable && (
          <div className="hidden gap-2 xl:flex">
            <Button
              variant="secondary"
              size="md"
              className="px-3"
              aria-label={labels.prev}
              disabled={!canPrev}
              disabledReason={labels.start}
              onClick={() => move(-1)}
            >
              <ArrowIcon flip />
            </Button>
            <Button
              variant="secondary"
              size="md"
              className="px-3"
              aria-label={labels.next}
              disabled={!canNext}
              disabledReason={labels.end}
              onClick={() => move(1)}
            >
              <ArrowIcon />
            </Button>
          </div>
        )}
      </div>
      <div className={className}>
        <div
          ref={listRef}
          onScroll={update}
          data-reveal-group="cards"
          {...(scrollable
            ? { tabIndex: 0, role: "region", "aria-label": labels.list }
            : {})}
          className={`cases-track -m-2 p-2 ${listClassName}`.trim()}
        >
          {children}
          {scrollable &&
            Children.map(children, (child, i) => (
              <div key={`copy-${i}`} aria-hidden="true" inert className="xl:hidden">
                {child}
              </div>
            ))}
        </div>
      </div>
    </>
  );
}
