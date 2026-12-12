import { About } from "./sections/About";
import { Cases } from "./sections/Cases";
import { Contact } from "./sections/Contact";
import { Hero } from "./sections/Hero";
import { Process } from "./sections/Process";
import { Services } from "./sections/Services";

/**
 * Зміст головної сторінки `/`: секції зверху вниз.
 * Шапку, футер, фон і мову дає `src/app/(site)/layout.tsx`, тут їх немає.
 */
export function HomePage() {
  return (
    <>
      <Hero />
      <Cases />
      <About />
      <Services />
      <Process />
      <Contact />
    </>
  );
}
