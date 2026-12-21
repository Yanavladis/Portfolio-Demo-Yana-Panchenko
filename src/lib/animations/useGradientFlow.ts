"use client";

import type { RefObject } from "react";
import { gsap, useGSAP } from "../gsap";

/**
 * Градієнт заголовка перетікає з боку в бік, коли на заголовок наводять курсор,
 * і так само плавно повертається, коли курсор іде геть.
 * Рядки з градієнтом (`<Words gradient>`) мають `data-flow-line`; тут ми анімуємо
 * їхню змінну `--flow` (зсув у px) від 0 до ширини рядка.
 * Не працює при `prefers-reduced-motion` і на дотикових екранах без наведення.
 */
export function useGradientFlow(scope: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const root = scope.current;
      if (!root) return;
      const mm = gsap.matchMedia();
      mm.add(
        "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
        () => {
          const lines = [
            ...root.querySelectorAll<HTMLElement>("[data-flow-line]"),
          ];
          const titles = new Set(
            lines
              .map((l) => l.closest("h1"))
              .filter((t): t is HTMLHeadingElement => !!t),
          );
          const cleanups: Array<() => void> = [];
          titles.forEach((title) => {
            const own = lines.filter((l) => title.contains(l));
            const flow = (to: number) =>
              own.forEach((line) =>
                gsap.to(line, {
                  "--flow": `${to * line.offsetWidth}px`,
                  duration: 1.6,
                  ease: "power2.inOut",
                  overwrite: "auto",
                }),
              );
            const enter = () => flow(1);
            const leave = () => flow(0);
            title.addEventListener("pointerenter", enter);
            title.addEventListener("pointerleave", leave);
            cleanups.push(() => {
              title.removeEventListener("pointerenter", enter);
              title.removeEventListener("pointerleave", leave);
              own.forEach((line) => line.style.removeProperty("--flow"));
            });
          });
          return () => cleanups.forEach((c) => c());
        },
      );
    },
    { scope },
  );
}
