import Image from "next/image";
import type { StaticImageData } from "next/image";
import { Star } from "./Star";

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
};

/**
 * Блок «Про мене»: заголовок з лінією, ряд цифр, ілюстрація, ім'я з посадою і абзац, принципи.
 * Десктоп: під цифрами три колонки (ілюстрація, текст, принципи). Планшет і мобільний: все одне під одним.
 */
export function AboutSection({
  title,
  name,
  role,
  text,
  stats,
  principles,
  image,
}: AboutSectionProps) {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="edge-fade relative z-3 mx-4 mt-8 mb-8 rounded-card bg-linear-to-b from-surface/30 to-canvas/70 p-4 shadow-cases backdrop-blur-md max-md:px-3 md:max-xl:mx-tablet-margin md:max-xl:px-card-pad md:max-xl:py-section xl:mx-page xl:px-card-pad xl:py-section"
    >
      <div className="mb-6 flex items-center justify-between gap-4 rule-b pb-3 xl:mb-about-stats">
        <h2
          id="about-title"
          className="text-lead font-bold max-md:text-label/5"
        >
          {title}
        </h2>
        <Star className="size-8 shrink-0 max-md:size-6" />
      </div>
      <dl className="mb-8 grid grid-cols-3 gap-4 max-md:mb-6 xl:mb-about-body">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="flex flex-col gap-2 xl:flex-row xl:items-end xl:gap-3"
          >
            <dd className="order-1 flex items-start gap-1 text-title max-xl:text-heading max-md:text-lead">
              <span aria-hidden="true" className="mt-2 size-2 shrink-0 bg-ink-muted" />
              {stat.value}
            </dd>
            <dt className="order-2 text-caption uppercase max-md:text-micro xl:pb-2">
              {stat.label}
            </dt>
          </div>
        ))}
      </dl>
      <div className="grid grid-cols-1 gap-8 max-md:gap-6 xl:grid-cols-12 xl:gap-gutter">
        <Image
          src={image}
          alt=""
          className="aspect-square w-full rounded-card object-cover xl:col-span-4 xl:aspect-auto xl:h-full"
        />
        <div className="flex flex-col gap-6 xl:col-span-4 xl:justify-between">
          <p className="text-heading max-md:text-lead">
            {name}
            <br />
            <span className="w-max bg-linear-to-r from-ink-muted to-ink bg-clip-text text-transparent">
              {role}
            </span>
          </p>
          <p className="text-lead max-md:text-label/5">{text}</p>
        </div>
        <ul className="flex flex-col gap-6 max-md:gap-4 xl:col-span-4 xl:justify-between">
          {principles.map((item) => (
            <li key={item.title} className="flex flex-col gap-2">
              <h3 className="rule-b pb-2 text-label font-bold">
                {item.title}
              </h3>
              <p className="text-caption max-md:text-micro">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
