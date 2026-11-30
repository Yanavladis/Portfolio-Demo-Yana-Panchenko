import Image from "next/image";
import type { StaticImageData } from "next/image";

export type CaseCardProps = {
  /** Обкладинка кейсу (імпортований файл з `src/assets`). */
  image: StaticImageData;
  /** Опис обкладинки для скрінрідерів. */
  alt: string;
  /** Назва кейсу. */
  title: string;
  /** Короткий опис кейсу. */
  text: string;
  /** Куди веде картка. */
  href: string;
};

/**
 * Картка кейсу: обкладинка, назва й опис. Вся картка є посиланням.
 * При наведенні трохи піднімається.
 */
export function CaseCard({ image, alt, title, text, href }: CaseCardProps) {
  return (
    <a
      href={href}
      className="flex flex-col gap-6 text-ink max-md:gap-3 transition-transform hover:-translate-y-1 focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-ink"
    >
      <Image
        src={image}
        alt={alt}
        className="aspect-cover w-full rounded-control object-cover"
      />
      <div className="flex flex-col gap-2">
        <h3 className="min-h-card-title pr-8 text-lead font-bold max-md:min-h-card-title-mobile max-md:pr-0 max-md:text-label/5 md:max-xl:pr-8">
          {title}
        </h3>
        <p className="text-body max-md:text-label/5 md:max-xl:pr-2">{text}</p>
      </div>
    </a>
  );
}
