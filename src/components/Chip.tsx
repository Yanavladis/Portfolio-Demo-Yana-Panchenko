import type { ReactNode } from "react";

export type ChipProps = {
  /** Текст чипса: коротка характеристика, наприклад місто чи формат роботи. */
  children: ReactNode;
};

/**
 * Чип з крапкою: коротка характеристика на першому екрані («Київ.Україна»).
 * Напівпрозоре скло з рамкою, що зникає вправо. Не є кнопкою: на нього не можна натиснути.
 */
export function Chip({ children }: ChipProps) {
  return (
    <div className="edge-fade relative flex h-icon w-full items-center max-md:h-chip-mobile-height max-md:text-tag/4.5 md:max-xl:h-chip-tablet-height whitespace-nowrap rounded-control bg-surface/20 pl-2 pr-4 text-body md:max-xl:text-label uppercase xl:h-chip-height xl:pl-3 xl:pr-6 xl:text-lead shadow-glass backdrop-blur-md">
      <span
        aria-hidden="true"
        className="mx-2 size-3 shrink-0 rounded-full bg-accent max-md:mx-0 max-md:mr-1 max-md:size-2"
      />
      {children}
    </div>
  );
}
