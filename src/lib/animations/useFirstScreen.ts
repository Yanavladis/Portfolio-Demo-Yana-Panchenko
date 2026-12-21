"use client";

import type { RefObject } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/**
 * Розмітка для першого екрана. Поклади `{...introRoot}` на секцію з першим екраном,
 * а на елементи постав `data-intro` з назвою ролі:
 *   tag     мітка або підпис над заголовком
 *   title   сам заголовок (його слова обгорни в `Words`)
 *   text    вступний текст
 *   cta     кнопки
 *   extra   чипси, соцмережі, картки поруч
 *   media   фото (розкривається згори вниз)
 * Початковий стан «сховано» задає CSS (`globals.css`, блок «Перший екран»),
 * тому екран не блимає до запуску анімації.
 */
export const introRoot = { "data-intro-root": "" } as const;

/** Увесь вихід не довший за цей час, секунд. */
const MAX_DURATION = 1.5;

const pick = (root: HTMLElement, role: string) =>
  Array.from(root.querySelectorAll<HTMLElement>(`[data-intro="${role}"]`));

/**
 * Послідовна поява першого екрана при кожному відкритті сторінки:
 * мітка, заголовок по словах, текст, кнопки, чипси, фото згори вниз.
 * `scope` — секція з першим екраном (ref).
 * Зменшений рух (`prefers-reduced-motion`): лише плавна поява, без зсувів і розкриття.
 */
export function useFirstScreen(scope: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const root = scope.current;
      if (!root) return;

      const tag = pick(root, "tag");
      const title = pick(root, "title");
      const text = pick(root, "text");
      const cta = pick(root, "cta");
      const extra = pick(root, "extra");
      const media = pick(root, "media");
      const words = Array.from(
        root.querySelectorAll<HTMLElement>("[data-word]"),
      );
      const all = [
        ...tag,
        ...title,
        ...text,
        ...cta,
        ...extra,
        ...media,
        ...words,
      ];
      if (all.length === 0) return;

      // Анімація починає керувати елементами: вимикаємо страховку з CSS.
      all.forEach((el) => {
        el.style.animation = "none";
      });

      // Кінець анімації: знімаємо «сховано» й усі стилі, які поставив GSAP.
      const finish = () => {
        root.setAttribute("data-intro-done", "");
        // Лише те, що анімували: стилі, які задає React (градієнт слів), лишаються.
        gsap.set(all, { clearProps: "opacity,transform,clipPath" });
        all.forEach((el) => {
          el.style.animation = "";
        });
      };

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          defaults: { ease: "power2.out" },
          onComplete: finish,
        });
        const rise = {
          opacity: 1,
          y: 0,
          duration: 0.6,
          clearProps: "transform",
        };
        const from = { opacity: 0, y: 16 };

        // Ролі, яких на сторінці немає, пропускаємо: GSAP не любить порожніх цілей.
        if (tag.length) tl.fromTo(tag, from, rise, 0);
        if (words.length) {
          tl.fromTo(
            words,
            // y: 0 обов'язково: інакше GSAP читає зсув із CSS (130%) як пікселі й слово не доїжджає на місце.
            { yPercent: 130, y: 0, opacity: 0 },
            {
              yPercent: 0,
              y: 0,
              opacity: 1,
              duration: 0.8,
              ease: "power3.out",
              stagger: Math.min(0.08, 0.4 / words.length),
            },
            0.1,
          );
        }
        if (text.length) tl.fromTo(text, from, rise, 0.45);
        if (cta.length) tl.fromTo(cta, from, rise, 0.6);
        if (extra.length) {
          tl.fromTo(extra, from, { ...rise, stagger: 0.08 }, 0.65);
        }
        if (media.length) {
          tl.fromTo(
            media,
            { clipPath: "inset(0% 0% 100% 0%)" },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 0.9,
              ease: "power2.inOut",
            },
            0.4,
          );
        }

        if (tl.duration() > MAX_DURATION) tl.duration(MAX_DURATION);
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        const faded = [...tag, ...title, ...text, ...cta, ...extra, ...media];
        gsap.fromTo(
          faded,
          { opacity: 0 },
          {
            opacity: 1,
            duration: 0.4,
            ease: "power1.out",
            stagger: 0.05,
            onComplete: finish,
          },
        );
        // Слова не рухаються: їхній стан у CSS при зменшеному русі не сховано.
      });

      return () => {
        mm.revert();
        root.removeAttribute("data-intro-done");
        all.forEach((el) => {
          el.style.animation = "";
        });
      };
    },
    { scope },
  );
}
