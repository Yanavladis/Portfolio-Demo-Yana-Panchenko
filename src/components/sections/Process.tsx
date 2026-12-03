"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Star } from "../Star";
import { useLanguage } from "../../i18n/LanguageProvider";
import bg from "../../assets/hero-bg.webp";
import bgTablet from "../../assets/hero-bg-tablet.webp";
import card1 from "../../assets/process-01.webp";
import card2 from "../../assets/process-02.webp";
import card3 from "../../assets/process-03.webp";
import card4 from "../../assets/process-04.webp";
import card5 from "../../assets/process-05.webp";
import card6 from "../../assets/process-06.webp";
import card7 from "../../assets/process-07.webp";

/**
 * Кроки процесу в порядку показу. Картинка картки (рамка, іконка, номер) намальована у Figma, а заголовок і текст виводяться кодом, тому перекладаються.
 * Щоб додати крок: додай картинку, рядок сюди й ключі `process.sN.title/text/cap1/cap2` у словник.
 */
const STEPS = [
  { n: 1, image: card1 },
  { n: 2, image: card2 },
  { n: 3, image: card3 },
  { n: 4, image: card4 },
  { n: 5, image: card5 },
  { n: 6, image: card6 },
  { n: 7, image: card7 },
] as const;

const COUNT = STEPS.length;

/** Через скільки мілісекунд картки самі переходять до наступної. */
const AUTOPLAY_MS = 4500;

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Секція «Процес» (id: process): сім кроків роботи карточками в перспективі.
 * Активна картка по центру, менші сусідні збоку. Картки самі змінюються кожні кілька секунд
 * (пауза при клавіатурному фокусі, коли блок поза екраном і при «менше руху»; курсор і клік автопрогортання не зупиняють),
 * а ще гортаються кліком по бічній картці. Над картками великий підпис кроку у два рядки.
 */
export function Process() {
  const { t } = useLanguage();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(true);
  const stageRef = useRef<HTMLUListElement>(null);

  const active = ((index % COUNT) + COUNT) % COUNT;
  const activeN = STEPS[active].n;

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.3 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (paused || !visible) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setIndex((i) => i + 1), AUTOPLAY_MS);
    return () => window.clearInterval(timer);
  }, [paused, visible, index]);

  return (
    <div className="relative isolate mt-sections overflow-hidden">
      {/* Фон сайту (той самий, що в першому екрані), по краях розчиняється в основний колір. */}
      <Image
        src={bg}
        alt=""
        sizes="100vw"
        className="absolute inset-0 -z-10 size-full object-cover mask-y-from-75% md:max-xl:hidden"
      />
      <Image
        src={bgTablet}
        alt=""
        sizes="100vw"
        className="absolute inset-0 -z-10 hidden size-full object-cover mask-y-from-75% md:max-xl:block"
      />
      <section
        id="process"
        aria-labelledby="process-title"
        className="relative z-3 mx-4 max-md:px-3 max-md:py-section md:max-xl:mx-tablet-margin md:max-xl:px-card-pad md:max-xl:py-section xl:mx-auto xl:max-w-content xl:px-card-pad xl:py-section"
        onFocus={(e) => setPaused(e.target.matches(":focus-visible"))}
        onBlur={() => setPaused(false)}
      >
        <div className="mb-6 rule-b pb-3 xl:mb-8">
          <h2
            id="process-title"
            className="text-lead font-bold max-md:text-label/5"
          >
            {t("process.title")}
          </h2>
        </div>

        {/* Підпис кроку: прикраса, зміст кроку є в картці, а для скрінрідерів нижче. */}
        <p
          aria-hidden="true"
          className="mb-6 text-center text-lead font-extrabold uppercase md:text-heading xl:mb-8 xl:text-title"
        >
          <span
            key={activeN}
            className="mx-auto block w-max bg-linear-to-r from-accent to-ink bg-clip-text text-transparent"
          >
            {t(`process.s${activeN}.cap1`)}
          </span>
          <span className="mx-auto block w-max bg-linear-to-r from-accent to-ink bg-clip-text text-transparent">
            {t(`process.s${activeN}.cap2`)}
          </span>
        </p>

        <ul
          ref={stageRef}
          aria-label={t("process.list")}
          className="process-stage"
        >
          {STEPS.map(({ n, image }, i) => {
            const pos = ((i - active + 3 + COUNT) % COUNT) - 3;
            const title = t(`process.s${n}.title`);
            const text = t(`process.s${n}.text`);
            return (
              <li key={n} data-pos={pos} className="process-card">
                {pos === 0 ? (
                  <div className="process-face">
                    <Image
                      src={bg}
                      alt=""
                      sizes="420px"
                      draggable={false}
                      className="absolute inset-0 size-full scale-125 object-cover blur-md"
                      style={{
                        objectPosition: `${(n * 37) % 100}% ${(n * 53) % 100}%`,
                      }}
                    />
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 bg-surface/35"
                    />
                    <Image
                      src={image}
                      alt=""
                      sizes="(max-width: 767px) 240px, (max-width: 1279px) 300px, 420px"
                      draggable={false}
                      className="relative size-full select-none"
                    />
                    <div className="process-card-text">
                      <p className="process-card-title">
                        <span className="sr-only">{`${n} / ${COUNT}. `}</span>
                        {title}
                      </p>
                      <p className="process-card-body">{text}</p>
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    aria-label={`${t("process.goto")} ${n}: ${title}`}
                    onClick={() => setIndex((cur) => cur + pos)}
                    className="size-full cursor-pointer rounded-card focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                  >
                    <span aria-hidden="true" className="process-face">
                      <Image
                        src={bg}
                        alt=""
                        sizes="420px"
                        draggable={false}
                        className="absolute inset-0 size-full scale-125 object-cover blur-md"
                        style={{
                          objectPosition: `${(n * 37) % 100}% ${(n * 53) % 100}%`,
                        }}
                      />
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 bg-surface/35"
                      />
                      <Image
                        src={image}
                        alt=""
                        sizes="(max-width: 767px) 240px, (max-width: 1279px) 300px, 420px"
                        draggable={false}
                        className="relative size-full select-none"
                      />
                      <span className="process-card-text block">
                        <span className="process-card-title block">
                          {title}
                        </span>
                        <span className="process-card-body block">{text}</span>
                      </span>
                    </span>
                  </button>
                )}
              </li>
            );
          })}
        </ul>

        <div className="mt-6 flex items-center justify-between gap-6 xl:mt-8">
          <div className="flex min-w-0 flex-1 items-center gap-6">
            <p
              className="flex shrink-0 items-baseline gap-2 font-bold"
              aria-live="polite"
            >
              <span className="text-heading max-md:text-lead">
                {pad(activeN)}
              </span>
              <span className="text-body text-ink-muted max-md:text-caption">
                / {pad(COUNT)}
              </span>
            </p>
            <div aria-hidden="true" className="h-px flex-1 bg-line/40">
              <div
                className="h-px bg-ink transition-[width] duration-700"
                style={{ width: `${((active + 1) / COUNT) * 100}%` }}
              />
            </div>
          </div>
          <Star tone="ink" className="size-8 shrink-0 max-md:size-6" />
        </div>
      </section>
    </div>
  );
}
