"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/** Розміри зірочок за ланцюжком: від першої (найближчої до курсора) до останньої, кожна менша за попередню. */
const STARS = ["size-6", "size-4", "size-3", "size-2"] as const;

/** Через скільки секунд без руху зірочки розчиняються. */
const IDLE_SECONDS = 1.8;

/** Зірочка з першого екрана (та сама форма, 40 × 40): біла, із сяйвом. */
function Star({ size }: { size: string }) {
  return (
    <svg
      data-star=""
      viewBox="0 0 40 40"
      aria-hidden="true"
      className={`cursor-star pointer-events-none absolute left-0 top-0 opacity-0 ${size}`}
    >
      <path
        d="M20 0 L20.71 19.29 L40 20 L20.71 20.71 L20 40 L19.29 20.71 L0 20 L19.29 19.29 Z"
        fill="var(--color-surface)"
        stroke="var(--color-surface)"
        strokeWidth="1"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Зірочки за курсором: 4 білі зірочки плавно тягнуться за мишею ланцюжком,
 * кожна відстає трохи більше за попередню. Коли курсор зупиняється, вони розчиняються.
 * Лише для миші (наведення + точний вказівник) і без зменшеного руху: на дотиковому
 * екрані й при `prefers-reduced-motion` зірочок немає зовсім.
 * Підключається один раз у `src/app/(site)/layout.tsx`.
 */
export function CursorTrail() {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;
      const stars = Array.from(
        root.querySelectorAll<SVGElement>("[data-star]"),
      );

      const mm = gsap.matchMedia();
      mm.add(
        "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
        () => {
          // Кожна зірочка рухається до курсора своїм «запізненням».
          const movers = stars.map((star, i) => {
            gsap.set(star, { xPercent: -50, yPercent: -50 });
            const duration = 0.5 + i * 0.45;
            return {
              x: gsap.quickTo(star, "x", { duration, ease: "power3.out" }),
              y: gsap.quickTo(star, "y", { duration, ease: "power3.out" }),
            };
          });

          let visible = false;
          let idle: gsap.core.Tween | null = null;

          const hide = () => {
            visible = false;
            gsap.to(stars, {
              opacity: 0,
              scale: 0.4,
              duration: 0.6,
              ease: "power2.out",
              stagger: 0.05,
              overwrite: "auto",
            });
          };

          const show = (x: number, y: number) => {
            if (visible) return;
            visible = true;
            // Перед появою ставимо зірочки під курсор, щоб вони не летіли з кута екрана.
            stars.forEach((star) => gsap.set(star, { x, y }));
            // Зірочки «спливають»: кожна по черзі проявляється й плавно збільшується
            // з крапки до свого розміру з легким «пружинним» підскоком.
            gsap.fromTo(
              stars,
              { opacity: 0, scale: 0 },
              {
                opacity: 1,
                scale: 1,
                duration: 1,
                ease: "back.out(2)",
                stagger: 0.18,
                overwrite: "auto",
              },
            );
          };

          const onMove = (event: PointerEvent) => {
            if (event.pointerType !== "mouse") return;
            const { clientX: x, clientY: y } = event;
            show(x, y);
            movers.forEach((mover) => {
              mover.x(x);
              mover.y(y);
            });
            idle?.kill();
            idle = gsap.delayedCall(IDLE_SECONDS, hide);
          };

          const onLeave = () => {
            idle?.kill();
            hide();
          };

          window.addEventListener("pointermove", onMove, { passive: true });
          document.documentElement.addEventListener("mouseleave", onLeave);

          return () => {
            window.removeEventListener("pointermove", onMove);
            document.documentElement.removeEventListener("mouseleave", onLeave);
            idle?.kill();
          };
        },
      );

      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
    >
      {STARS.map((size, i) => (
        <Star key={i} size={size} />
      ))}
    </div>
  );
}
