"use client";

import { gsap, useGSAP } from "../gsap";

/**
 * Мікроінтеракції: наведення, фокус і натискання на кнопках, картках, іконках і полях форми.
 * Один слухач на весь документ (делегування), тому нові елементи працюють без жодного коду.
 * Мітка в розмітці: `data-micro="press | card | icon | field"`:
 *  - `press` (кнопки): при наведенні трохи піднімається, при натисканні стискається й пружно повертається;
 *  - `card` (картки кейсів): піднімається, обкладинка трохи збільшується (`data-micro-media`);
 *  - `icon` (соцмережі): збільшується при наведенні, стискається при натисканні;
 *  - `field` (поля форми): при фокусі піднімається й отримує м'яку тінь.
 * Вимкнена кнопка (`aria-disabled`) не реагує. При `prefers-reduced-motion` нічого не рухається.
 * Кольори й обведення фокуса лишаються в CSS компонентів.
 */

type Kind = "press" | "card" | "icon" | "field";
const SELECTOR = "[data-micro]";

const HOVER: Record<Kind, gsap.TweenVars> = {
  press: { y: -2 },
  card: { y: -6 },
  icon: { scale: 1.15, y: -2 },
  field: { y: -2, boxShadow: "0 10px 24px -10px rgb(20 0 34 / 0.35)" },
};
const REST: Record<Kind, gsap.TweenVars> = {
  press: { y: 0 },
  card: { y: 0 },
  icon: { scale: 1, y: 0 },
  field: { y: 0, boxShadow: "0 0 0 0 rgb(20 0 34 / 0)" },
};
const PRESS: Record<Kind, gsap.TweenVars> = {
  press: { scale: 0.96 },
  card: { scale: 0.985 },
  icon: { scale: 0.92 },
  field: {},
};

const kindOf = (el: HTMLElement) => el.dataset.micro as Kind;
const isDisabled = (el: HTMLElement) =>
  el.getAttribute("aria-disabled") === "true";

function lift(el: HTMLElement, on: boolean) {
  const kind = kindOf(el);
  gsap.to(el, {
    ...(on ? HOVER[kind] : REST[kind]),
    duration: on ? 0.3 : 0.45,
    ease: on ? "power2.out" : "power3.out",
    overwrite: "auto",
  });
  const media = el.querySelector<HTMLElement>("[data-micro-media]");
  if (media) {
    gsap.to(media, {
      scale: on ? 1.05 : 1,
      duration: on ? 0.6 : 0.7,
      ease: "power2.out",
      overwrite: "auto",
    });
  }
}

function press(el: HTMLElement, down: boolean) {
  const kind = kindOf(el);
  if (!PRESS[kind].scale) return;
  gsap.to(el, {
    scale: down ? PRESS[kind].scale : 1,
    duration: down ? 0.12 : 0.5,
    ease: down ? "power2.out" : "back.out(2.5)",
    overwrite: "auto",
  });
}

export function Microinteractions() {
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const find = (target: EventTarget | null) => {
        const el = (target as Element | null)?.closest?.<HTMLElement>(SELECTOR);
        return el && !isDisabled(el) ? el : null;
      };
      const crossed = (el: HTMLElement, e: PointerEvent) =>
        !el.contains(e.relatedTarget as Node | null);

      const over = (e: PointerEvent) => {
        if (e.pointerType !== "mouse") return;
        const el = find(e.target);
        if (el && kindOf(el) !== "field" && crossed(el, e)) lift(el, true);
      };
      const out = (e: PointerEvent) => {
        if (e.pointerType !== "mouse") return;
        const el = find(e.target);
        if (el && kindOf(el) !== "field" && crossed(el, e)) {
          lift(el, false);
          press(el, false);
        }
      };
      const down = (e: PointerEvent) => {
        const el = find(e.target);
        if (el) press(el, true);
      };
      const up = (e: PointerEvent) => {
        const el = find(e.target);
        if (el) press(el, false);
      };
      const cancel = () =>
        document
          .querySelectorAll<HTMLElement>(SELECTOR)
          .forEach((el) => press(el, false));
      const focusIn = (e: FocusEvent) => {
        const el = find(e.target);
        if (!el) return;
        // Кнопки й картки піднімаємо лише при фокусі з клавіатури, поля: завжди.
        if (kindOf(el) === "field" || el.matches(":focus-visible"))
          lift(el, true);
      };
      const focusOut = (e: FocusEvent) => {
        const el = find(e.target);
        if (el) lift(el, false);
      };

      document.addEventListener("pointerover", over);
      document.addEventListener("pointerout", out);
      document.addEventListener("pointerdown", down);
      document.addEventListener("pointerup", up);
      document.addEventListener("pointercancel", cancel);
      document.addEventListener("focusin", focusIn);
      document.addEventListener("focusout", focusOut);
      return () => {
        document.removeEventListener("pointerover", over);
        document.removeEventListener("pointerout", out);
        document.removeEventListener("pointerdown", down);
        document.removeEventListener("pointerup", up);
        document.removeEventListener("pointercancel", cancel);
        document.removeEventListener("focusin", focusIn);
        document.removeEventListener("focusout", focusOut);
        document
          .querySelectorAll<HTMLElement>(SELECTOR)
          .forEach((el) => gsap.set(el, { clearProps: "transform,boxShadow" }));
      };
    });
    return () => mm.revert();
  });
  return null;
}
