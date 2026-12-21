import Image from "next/image";
import type { StaticImageData } from "next/image";
import { Button } from "../Button";
import { Star } from "../Star";
import { Words } from "../../lib/animations/Words";

export type AboutStat = {
  /** Велике число, наприклад «8». */
  value: string;
  /** Підпис під числом. */
  label: string;
};

export type AboutPrinciple = {
  /** Назва принципу. */
  title: string;
  /** Короткий опис. */
  text: string;
};

export type AboutSectionProps = {
  /** Заголовок блоку («Про мене»). */
  title: string;
  /** Ім'я. */
  name: string;
  /** Посада, показується градієнтом. */
  role: string;
  /** Основний абзац про шлях у дизайні. */
  text: string;
  /** Три цифри: досвід, проєкти, роки в UX/UI. */
  stats: AboutStat[];
  /** Принципи роботи. */
  principles: AboutPrinciple[];
  /** Ілюстрація блоку. */
  image: StaticImageData;
  /** Текст посилання під блоком, що каже, куди воно веде («Більше про мене»). */
  moreLabel: string;
  /** Адреса сторінки, куди веде посилання. */
  moreHref: string;
};

/**
 * Блок «Про мене»: заголовок з лінією, ряд цифр, ілюстрація, ім'я з посадою і абзац, принципи.
 * Десктоп: під цифрами три колонки (ілюстрація, текст, принципи). Планшет і мобільний: все одне під одним. Унизу кнопка-посилання на сторінку «Про мене».
 */
export function AboutSection({
  title,
  name,
  role,
  text,
  stats,
  principles,
  image,
  moreLabel,
  moreHref,
}: AboutSectionProps) {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="relative z-3 mx-4 mt-sections rounded-card p-4 max-md:px-3 md:max-xl:mx-tablet-margin md:max-xl:px-card-pad md:max-xl:py-section xl:mx-auto xl:max-w-content xl:px-card-pad xl:py-section"
    >
      <div
        data-reveal="line"
        className="mb-6 flex items-center justify-between gap-4 rule-b pb-3 xl:mb-about-stats"
      >
        <h2
          id="about-title"
          data-reveal="words"
          className="text-lead font-bold max-md:text-label/5"
        >
          <Words text={title} />
        </h2>
        <Star className="size-8 shrink-0 max-md:size-6" />
      </div>
      <div className="xl:mx-auto xl:w-about">
        <dl
          data-reveal-group=""
          className="mb-8 grid grid-cols-2 gap-x-3 gap-y-4 max-md:mb-6 xl:mb-about-body xl:grid-cols-3 xl:gap-x-4"
        >
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              data-reveal="item"
              className={`flex items-start gap-2 ${i === 0 ? "max-xl:col-span-2" : ""}`}
            >
              <dd className="order-1 flex items-start gap-about-mark text-title max-md:text-heading xl:text-display">
                <span
                  aria-hidden="true"
                  className="mt-3.5 size-2.5 shrink-0 bg-ink-muted max-md:mt-2.5 max-md:size-2 xl:mt-5 xl:size-3"
                />
                {stat.value}
              </dd>
              <dt className="order-2 max-w-about-label pt-3 text-tag uppercase max-md:pt-2 max-md:text-micro xl:pt-4 xl:text-lead xl:tracking-caps">
                {stat.label}
              </dt>
            </div>
          ))}
        </dl>
        <div className="grid grid-cols-1 gap-8 max-md:gap-6 xl:h-about-columns xl:grid-cols-12 xl:gap-gutter">
          <Image
            src={image}
            alt=""
            data-reveal="photo"
            className="mx-auto h-auto w-full object-contain max-md:w-4/5 md:max-xl:w-3/5 xl:col-span-4 xl:h-full xl:min-h-0 xl:object-left"
          />
          <div className="flex flex-col gap-6 xl:col-span-4 xl:justify-between">
            <p
              data-reveal="fade"
              className="text-heading max-xl:text-center max-md:text-lead"
            >
              {name}
              <br />
              <span className="w-max bg-linear-to-r from-ink-muted to-ink bg-clip-text text-transparent">
                {role}
              </span>
            </p>
            <p data-reveal="fade" className="text-lead max-md:text-label/5">
              {text}
            </p>
          </div>
          <ul
            data-reveal-group=""
            className="flex flex-col gap-6 max-md:gap-4 xl:col-span-4 xl:justify-between"
          >
            {principles.map((item) => (
              <li
                key={item.title}
                data-reveal="item"
                className="flex flex-col gap-2"
              >
                <h3
                  data-reveal="line"
                  className="rule-b pb-2 text-label font-bold"
                >
                  {item.title}
                </h3>
                <p className="text-caption max-md:text-micro">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
        <div data-reveal="fade" className="mt-8 flex">
          <Button
            href={moreHref}
            variant="secondary"
            size="md"
            className="max-md:w-full max-md:px-3 max-md:text-caption"
          >
            {moreLabel}
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="ml-2 size-6"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </Button>
        </div>
      </div>
    </section>
  );
}
