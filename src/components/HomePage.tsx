import { About } from "./sections/About";
import { Cases } from "./sections/Cases";
import { Contact } from "./sections/Contact";
import { Hero } from "./sections/Hero";
import { Process } from "./sections/Process";
import { Services } from "./sections/Services";
import type { WorkSummary } from "../lib/work";

/**
 * Зміст головної сторінки `/`: секції зверху вниз.
 * Блок «Кейси» отримує опубліковані кейси з Keystatic (`works`).
 * Шапку, футер, фон і мову дає `src/app/layout.tsx`, тут їх немає.
 */
export function HomePage({ works }: { works: WorkSummary[] }) {
  return (
    <>
      <Hero />
      <Cases works={works} />
      <About />
      <Services />
      <Process />
      <Contact />
    </>
  );
}
