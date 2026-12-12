import Image from "next/image";
import type { ReactNode } from "react";
import heroBg from "../assets/hero-bg.webp";
import heroBgTablet from "../assets/hero-bg-tablet.webp";

export type PageFrameProps = {
  /** Шапка сайту (навігація). */
  header: ReactNode;
  /** Футер сайту. */
  footer: ReactNode;
  /** Зміст сторінки: секції всередині `<main>`. */
  children: ReactNode;
};

/**
 * Спільна обгортка всіх сторінок: фон із розтягуванням макета 1920 на ширину вікна,
 * шапка вгорі, `<main>` зі змістом сторінки, футер унизу.
 * Підключається лише в `src/app/(site)/layout.tsx`.
 */
export function PageFrame({ header, footer, children }: PageFrameProps) {
  return (
    <div className="overflow-x-hidden">
      <div
        id="hero"
        className="relative isolate mx-auto overflow-hidden bg-canvas pb-8 max-md:mobile-stage max-md:pb-4 md:max-xl:tablet-stage md:max-xl:pb-block xl:stage xl:pb-0"
      >
        <Image
          src={heroBg}
          alt=""
          priority
          className="absolute inset-0 -z-10 size-full object-cover max-md:bottom-auto max-md:h-bg-mobile-height max-md:mask-b-from-80% md:max-xl:hidden"
        />
        <Image
          src={heroBgTablet}
          alt=""
          className="absolute inset-x-0 top-0 -z-10 hidden h-bg-tablet-height w-full object-cover mask-b-from-70% md:max-xl:block"
        />
        {header}
        <main>{children}</main>
        {footer}
      </div>
    </div>
  );
}
