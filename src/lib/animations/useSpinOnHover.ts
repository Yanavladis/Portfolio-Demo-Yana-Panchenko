"use client";

import type { RefObject } from "react";
import { gsap, useGSAP } from "../gsap";

/** Секунд на один повний оберт: дуже повільно. */
const SECONDS_PER_TURN = 16;

/**
 * Зірка в логотипі повільно крутиться по колу, поки на логотип наведено курсор.
 * Коли курсор іде геть, обертання плавно сповільнюється до зупинки (зірка не
 * «стрибає» назад). `target` — елемент з зіркою всередині (`svg`).
 * Не працює на дотикових екранах і при `prefers-reduced-motion`.
 */
export function useSpinOnHover(target: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const link = target.current;
      const star = link?.querySelector("svg");
      if (!link || !star) return;
      const mm = gsap.matchMedia();
      mm.add(
        "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
        () => {
          const spin = gsap.to(star, {
            rotation: "+=360",
            duration: SECONDS_PER_TURN,
            ease: "none",
            repeat: -1,
            paused: true,
          });
          const enter = () => {
            spin.play();
            gsap.to(spin, {
              timeScale: 1,
              duration: 1.2,
              ease: "power1.out",
              overwrite: "auto",
            });
          };
          const leave = () => {
            gsap.to(spin, {
              timeScale: 0,
              duration: 1.5,
              ease: "power1.out",
              overwrite: "auto",
              onComplete: () => {
                spin.pause();
              },
            });
          };
          link.addEventListener("pointerenter", enter);
          link.addEventListener("pointerleave", leave);
          return () => {
            link.removeEventListener("pointerenter", enter);
            link.removeEventListener("pointerleave", leave);
            spin.kill();
            gsap.set(star, { clearProps: "transform" });
          };
        },
      );
    },
    { scope: target },
  );
}
