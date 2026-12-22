"use client";

import { usePathname } from "next/navigation";
import { gsap, ScrollTrigger, useGSAP } from "../gsap";

/**
 * Поява блоків при скролі на всіх сторінках (один раз, у `layout`).
 * Мітки в розмітці (`data-reveal`, можна кілька через пробіл):
 *  - `words`: слова заголовка (`<Words>`) з'являються по черзі;
 *  - `line`: лінія `rule-b` малюється зліва направо;
 *  - `fade`: блок плавно з'являється;
 *  - `photo`: фото розкривається зверху вниз і трохи рухається за скролом;
 *  - `item` у списку з `data-reveal-group`: рядки/картки виходять по черзі.
 * Зменшений рух (`prefers-reduced-motion: reduce`): усе лише проявляється на місці (opacity),
 * без зсувів, розкриття, малювання ліній і руху за скролом.
 * Стан «сховано» задає CSS (globals.css), тут лише програємо появу. Кожен елемент
 * з'являється один раз і лишається видимим (`data-revealed`). Блоки «Кейси» і
 * «Процес» не мають міток і не чіпаються.
 */

const START = "top 88%";
const FROM_Y = -20;
const HIDDEN_CLIP = "inset(0% 0% 100% 0%)";
const SHOWN_CLIP = "inset(0% 0% 0% 0%)";

/** React ставить на елемент службовий ключ, коли гідратував його. */
const isHydrated = (el: Element) =>
  Object.keys(el).some((k) => k.startsWith("__reactFiber$"));
const isVisible = (el: Element) => el.getClientRects().length > 0;
const tokensOf = (el: HTMLElement) =>
  new Set((el.dataset.reveal ?? "").split(/\s+/).filter(Boolean));

/** Показує елемент назавжди: спершу прибираємо «сховано», потім inline-стилі GSAP. */
function settle(el: HTMLElement, props: string) {
  el.setAttribute("data-revealed", "");
  el.style.removeProperty("animation");
  el.style.removeProperty("--line");
  gsap.set(el, { clearProps: props });
}

function settleWords(el: HTMLElement) {
  const words = el.querySelectorAll("[data-word]");
  if (!words.length) return;
  gsap.set(words, { clearProps: "opacity,transform" });
}

export function ScrollReveal() {
  const pathname = usePathname();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", (_ctx, contextSafe) => {
        const main = document.querySelector("main");
        if (!main) return;
        const safe = <A extends unknown[]>(fn: (...a: A) => void) =>
          contextSafe!(fn) as (...a: A) => void;

        const collect = () =>
          [
            ...main.querySelectorAll<HTMLElement>(
              "[data-reveal]:not([data-revealed])",
            ),
          ].filter(isVisible);
        let active: HTMLElement[] = [];
        let timer = 0;

        const setup = safe((targets: HTMLElement[]) => {
          active = targets;
          // Власну страховку CSS вимикаємо, доки працює скрипт.
          targets.forEach((el) => (el.style.animation = "none"));

          const inGroup = (el: HTMLElement) =>
            tokensOf(el).has("item") && el.closest("[data-reveal-group]");

          const playSingle = safe((el: HTMLElement) => {
            const tokens = tokensOf(el);
            const words = tokens.has("words")
              ? [...el.querySelectorAll<HTMLElement>("[data-word]")]
              : [];
            let props = "opacity,transform";
            const tl = gsap.timeline({
              onComplete: () => {
                settle(el, props);
                settleWords(el);
              },
            });
            if (words.length) {
              tl.fromTo(
                words,
                { yPercent: -50, y: 0, opacity: 0 },
                {
                  yPercent: 0,
                  y: 0,
                  opacity: 1,
                  duration: 0.6,
                  ease: "power2.out",
                  stagger: Math.min(0.09, 0.5 / words.length),
                },
                0,
              );
            }
            if (tokens.has("line")) {
              tl.fromTo(
                el,
                { "--line": 0 },
                { "--line": 1, duration: 0.8, ease: "power2.inOut" },
                words.length ? 0.15 : 0,
              );
            }
            if (tokens.has("fade") || tokens.has("item")) {
              tl.fromTo(
                el,
                { opacity: 0, y: FROM_Y },
                { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" },
                0,
              );
            }
            if (tokens.has("photo")) {
              // transform лишаємо: ним користується рух за скролом.
              props = "opacity,clipPath";
              tl.fromTo(
                el,
                { clipPath: HIDDEN_CLIP, opacity: 0 },
                {
                  clipPath: SHOWN_CLIP,
                  opacity: 1,
                  duration: 0.8,
                  ease: "power1.inOut",
                },
                0,
              );
            }
            if (tl.duration() === 0) settle(el, props);
          });

          const playGroup = safe((group: HTMLElement) => {
            const items = [
              ...group.querySelectorAll<HTMLElement>("[data-reveal~='item']"),
            ].filter((el) => !el.hasAttribute("data-revealed"));
            // Картки кейсів (`data-reveal-group="cards"`) виходять повільніше й помітніше по одній.
            const cards = group.dataset.revealGroup === "cards";
            if (!items.length) return;
            gsap.fromTo(
              items,
              { opacity: 0, y: FROM_Y },
              {
                opacity: 1,
                y: 0,
                duration: cards ? 0.8 : 0.7,
                ease: "power2.out",
                stagger: cards ? 0.25 : 0.12,
                onComplete: () =>
                  items.forEach((el) => settle(el, "opacity,transform")),
              },
            );
          });

          const triggered = new Set<HTMLElement>();
          const watch = (trigger: HTMLElement, run: () => void) =>
            ScrollTrigger.create({
              trigger,
              start: START,
              once: true,
              onEnter: run,
            });

          targets.forEach((el) => {
            if (inGroup(el)) {
              const group = el.closest<HTMLElement>("[data-reveal-group]")!;
              if (triggered.has(group)) return;
              triggered.add(group);
              watch(group, () => playGroup(group));
              return;
            }
            watch(el, () => playSingle(el));
            if (tokensOf(el).has("photo")) {
              gsap.fromTo(
                el,
                { y: 12 },
                {
                  y: -12,
                  ease: "none",
                  scrollTrigger: {
                    trigger: el,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: true,
                  },
                },
              );
            }
          });

          // Висота сторінки змінюється, коли підвантажуються шрифти й фото.
          void document.fonts?.ready.then(() => ScrollTrigger.refresh());
        });

        // Чекаємо, поки React закінчить гідратацію цих елементів: інакше наші зміни
        // в DOM дають помилку «tree hydrated but some attributes didn't match».
        const begin = (tries: number) => {
          const all = collect();
          const ready = all.filter(isHydrated);
          if (ready.length < all.length && tries < 40) {
            timer = window.setTimeout(() => begin(tries + 1), 100);
            return;
          }
          setup(ready);
        };
        begin(0);

        return () => {
          window.clearTimeout(timer);
          active.forEach((el) => {
            if (!el.hasAttribute("data-revealed")) {
              el.style.removeProperty("animation");
            }
          });
        };
      });

      mm.add("(prefers-reduced-motion: reduce)", (_ctx, contextSafe) => {
        const main = document.querySelector("main");
        if (!main) return;
        let timer = 0;
        const fade = contextSafe!((els: HTMLElement[]) => {
          gsap.fromTo(
            els,
            { opacity: 0 },
            {
              opacity: 1,
              duration: 0.6,
              ease: "power1.out",
              stagger: els.length > 1 ? 0.12 : 0,
              onComplete: () => els.forEach((el) => settle(el, "opacity")),
            },
          );
        }) as (els: HTMLElement[]) => void;
        const setup = contextSafe!((targets: HTMLElement[]) => {
          targets.forEach((el) => (el.style.animation = "none"));
          const seen = new Set<HTMLElement>();
          targets.forEach((el) => {
            const group = tokensOf(el).has("item")
              ? el.closest<HTMLElement>("[data-reveal-group]")
              : null;
            if (group) {
              if (seen.has(group)) return;
              seen.add(group);
              const items = targets.filter((t) => group.contains(t));
              ScrollTrigger.create({
                trigger: group,
                start: START,
                once: true,
                onEnter: () => fade(items),
              });
              return;
            }
            ScrollTrigger.create({
              trigger: el,
              start: START,
              once: true,
              onEnter: () => fade([el]),
            });
          });
          void document.fonts?.ready.then(() => ScrollTrigger.refresh());
        }) as (targets: HTMLElement[]) => void;
        const begin = (tries: number) => {
          const all = [
            ...main.querySelectorAll<HTMLElement>(
              "[data-reveal]:not([data-revealed])",
            ),
          ].filter(isVisible);
          const ready = all.filter(isHydrated);
          if (ready.length < all.length && tries < 40) {
            timer = window.setTimeout(() => begin(tries + 1), 100);
            return;
          }
          setup(ready);
        };
        begin(0);
        return () => window.clearTimeout(timer);
      });
      return () => mm.revert();
    },
    { dependencies: [pathname], revertOnUpdate: true },
  );

  return null;
}
