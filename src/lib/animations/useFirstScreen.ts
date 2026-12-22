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
 *   fade    фото, що просто проявляється з прозорості (opacity від 0 до 1)
 * Початковий стан «сховано» задає CSS (`globals.css`, блок «Перший екран»),
 * тому екран не блимає до запуску анімації.
 */
export const introRoot = { "data-intro-root": "" } as const;

/** Увесь вихід не довший за цей час, секунд. */
const MAX_DURATION = 1.5;

/** Скільки максимум чекаємо картинки, мс: повільна мережа не має зависити анімацію. */
const IMAGE_WAIT = 1500;

/**
 * Чекає, поки картинки першого екрана завантажаться й декодуються.
 * Без цього фото починає розкриватись порожнім, а картинка «блимає» вже після завантаження.
 */
function imagesReady(root: HTMLElement): Promise<void> {
  const imgs = Array.from(
    root.querySelectorAll<HTMLImageElement>("img"),
  ).filter((img) => !img.complete || img.naturalWidth === 0);
  if (imgs.length === 0) return Promise.resolve();
  const loaded = Promise.all(imgs.map((img) => img.decode().catch(() => {})));
  const timeout = new Promise<void>((resolve) =>
    setTimeout(resolve, IMAGE_WAIT),
  );
  return Promise.race([loaded.then(() => {}), timeout]);
}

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
      const fade = pick(root, "fade");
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
        ...fade,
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

      // Анімації стартують на паузі й запускаються, коли фото вже завантажене.
      const pending: gsap.core.Animation[] = [];
      let cancelled = false;
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          paused: true,
          defaults: { ease: "power2.out" },
          onComplete: finish,
        });
        pending.push(tl);
        // Усе, крім заголовка, розкривається згори вниз і водночас проявляється,
        // тож краї не різкі. Порядок: мітка, заголовок, текст, кнопки, чипси; фото паралельно.
        // Стилі після кінця твіна не чистимо: інакше CSS «сховано» поверне елемент назад
        // до кінця всієї анімації; усе чиститься разом у finish().
        const hidden = { clipPath: "inset(0% 0% 100% 0%)", opacity: 0 };
        const reveal = {
          clipPath: "inset(0% 0% 0% 0%)",
          opacity: 1,
          duration: 0.6,
          ease: "power1.inOut",
        };

        // Ролі, яких на сторінці немає, пропускаємо: GSAP не любить порожніх цілей.
        if (tag.length) tl.fromTo(tag, hidden, reveal, 0);
        if (words.length) {
          tl.fromTo(
            words,
            // y: 0 обов'язково: інакше GSAP читає зсув із CSS (-50%) як пікселі й слово не доїжджає на місце.
            { yPercent: -50, y: 0, opacity: 0 },
            {
              yPercent: 0,
              y: 0,
              opacity: 1,
              duration: 0.7,
              ease: "power2.out",
              stagger: Math.min(0.1, 0.4 / words.length),
            },
            0.25,
          );
        }
        if (text.length) tl.fromTo(text, hidden, reveal, 0.55);
        if (cta.length) tl.fromTo(cta, hidden, reveal, 0.65);
        if (extra.length) {
          tl.fromTo(extra, hidden, { ...reveal, stagger: 0.1 }, 0.7);
        }
        if (fade.length) {
          tl.fromTo(
            fade,
            { opacity: 0 },
            { opacity: 1, duration: 1, ease: "power1.inOut" },
            0.3,
          );
        }
        if (media.length) {
          tl.fromTo(
            media,
            { clipPath: hidden.clipPath },
            {
              ...reveal,
              opacity: undefined,
              duration: 1,
              ease: "power1.inOut",
            },
            0.3,
          );
        }

        if (tl.duration() > MAX_DURATION) tl.duration(MAX_DURATION);
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        const faded = [
          ...tag,
          ...title,
          ...text,
          ...cta,
          ...extra,
          ...media,
          ...fade,
        ];
        pending.push(
          gsap.fromTo(
            faded,
            { opacity: 0 },
            {
              paused: true,
              opacity: 1,
              duration: 0.4,
              ease: "power1.out",
              stagger: 0.05,
              onComplete: finish,
            },
          ),
        );
        // Слова не рухаються: їхній стан у CSS при зменшеному русі не сховано.
      });

      void imagesReady(root).then(() => {
        if (!cancelled) pending.forEach((animation) => animation.play());
      });

      return () => {
        cancelled = true;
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
