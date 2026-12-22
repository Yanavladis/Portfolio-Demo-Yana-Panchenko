import Image from "next/image";
import Link from "next/link";
import type { StaticImageData } from "next/image";

export type CaseCardProps = {
  /** Обкладинка кейсу: імпортований файл з `src/assets` або об'єкт `{ src, width, height }` з справжніми розмірами. */
  image: StaticImageData;
  /** Опис обкладинки для скрінрідерів. */
  alt: string;
  /** Назва кейсу. */
  title: string;
  /** Короткий опис кейсу. */
  text: string;
  /** Куди веде картка. */
  href: string;
  /** Роль у проєкті. Показується під назвою разом із роком. */
  role?: string;
  /** Рік проєкту. */
  year?: number;
  /** Теги: платформа й індустрія. */
  tags?: string[];
  /** Картка з'являється при скролі по черзі з сусідніми (потрібен `data-reveal-group` на списку). */
  reveal?: boolean;
};

/**
 * Картка кейсу: обкладинка, назва, роль і рік, теги та опис. Вся картка є посиланням.
 * При наведенні й фокусі піднімається, обкладинка трохи збільшується, при натисканні картка стискається (Tailwind, 200–300 мс).
 */
export function CaseCard({
  image,
  alt,
  title,
  text,
  href,
  role,
  year,
  tags,
  reveal = false,
}: CaseCardProps) {
  const meta = [role, year].filter(Boolean).join(" · ");
  return (
    <Link
      href={href}
      {...(reveal ? { "data-reveal": "item" } : {})}
      className="group block text-ink focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-ink"
    >
      {/* Рух робить внутрішній блок: сама посилання лишається вільною для появи при скролі. */}
      <div className="flex flex-col gap-card-pad transition-transform duration-300 ease-out motion-safe:group-hover:-translate-y-1 motion-safe:group-focus-visible:-translate-y-1 motion-safe:group-active:translate-y-0 motion-safe:group-active:scale-98 motion-reduce:transition-none motion-reduce:transform-none">
        <div className="overflow-hidden rounded-control">
          <Image
            src={image}
            alt={alt}
            className="aspect-cover w-full object-cover transition-transform duration-300 ease-out motion-safe:group-hover:scale-105 motion-safe:group-focus-visible:scale-105 motion-reduce:transition-none motion-reduce:transform-none"
          />
        </div>
        <div className="flex flex-col gap-2">
          <h3 className="min-h-card-title pr-8 text-lead font-bold md:max-xl:pr-menu">
            {title}
          </h3>
          {meta ? <p className="text-caption text-ink-muted">{meta}</p> : null}
          {tags && tags.length > 0 ? (
            <ul className="flex flex-wrap gap-2">
              {tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-control border border-line px-2 py-1 text-tag"
                >
                  {tag}
                </li>
              ))}
            </ul>
          ) : null}
          <p className="text-body md:max-xl:pr-2">{text}</p>
        </div>
      </div>
    </Link>
  );
}
