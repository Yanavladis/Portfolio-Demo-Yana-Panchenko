import type { ReactNode } from "react";

export type ChipProps = {
  /** Текст чипса: коротка характеристика, наприклад місто чи формат роботи. */
  children: ReactNode;
  /** Менший чип для розміщення поверх фото (сторінка «Про мене» на телефоні). Ширину, як і в звичайного, задає батько. */
  compact?: boolean;
};

const BASE =
  "edge-fade relative flex items-center whitespace-nowrap rounded-control max-xl:rounded-chip-small md:max-xl:rounded-chip-tablet bg-surface/20 uppercase shadow-glass backdrop-blur-md";
const DEFAULT =
  "h-icon w-full pl-2 pr-4 text-body max-md:h-chip-mobile-height max-md:text-tag/4.5 md:max-xl:h-chip-tablet-height md:max-xl:text-label xl:h-chip-height xl:pl-3 xl:pr-6 xl:text-lead";
const COMPACT = "h-8 w-full pl-1 pr-3 text-tag";

/**
 * Чип з крапкою: коротка характеристика на першому екрані («Київ, Україна»).
 * Напівпрозоре скло з рамкою, що зникає вправо. Не є кнопкою: на нього не можна натиснути.
 */
export function Chip({ children, compact = false }: ChipProps) {
  return (
    <div className={`${BASE} ${compact ? COMPACT : DEFAULT}`}>
      <span
        aria-hidden="true"
        className={
          compact
            ? "mx-2 size-2 shrink-0 rounded-full bg-accent"
            : "mx-2 size-3 shrink-0 rounded-full bg-accent max-md:mx-0 max-md:mr-1 max-md:size-2"
        }
      />
      {children}
    </div>
  );
}
