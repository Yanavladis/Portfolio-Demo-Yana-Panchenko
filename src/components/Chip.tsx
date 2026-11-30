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
    <div className="edge-fade relative flex h-chip-height w-full items-center whitespace-nowrap rounded-control bg-surface/20 pl-3 pr-6 text-lead uppercase shadow-glass backdrop-blur-md">
      <span aria-hidden="true" className="mx-2 size-3 shrink-0 rounded-full bg-accent" />
      {children}
    </div>
  );
}
