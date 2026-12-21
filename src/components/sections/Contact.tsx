"use client";

import Image from "next/image";
import { ContactForm } from "./ContactForm";
import { useLanguage } from "../../i18n/LanguageProvider";
import bg from "../../assets/hero-bg.webp";
import bgTablet from "../../assets/hero-bg-tablet.webp";

/**
 * Секція «Заявка» на головній (id: contact): фон сайту, як у «Процесі», і форма заявки (`ContactForm`).
 * Фон по краях розчиняється в основний колір.
 */
export function Contact() {
  const { t } = useLanguage();
  return (
    <div className="relative isolate mt-sections overflow-hidden">
      {/* Фон сайту (той самий, що в першому екрані), по краях розчиняється в основний колір. */}
      <Image
        src={bg}
        alt=""
        sizes="100vw"
        className="absolute inset-0 -z-10 size-full object-cover mask-y-from-75% md:max-xl:hidden"
      />
      <Image
        src={bgTablet}
        alt=""
        sizes="100vw"
        className="absolute inset-0 -z-10 hidden size-full object-cover mask-y-from-75% md:max-xl:block"
      />
      <section
        id="contact"
        aria-labelledby="contact-title"
        className="relative z-3 mx-4 max-md:py-section md:max-xl:mx-tablet-margin md:max-xl:py-section xl:mx-auto xl:max-w-about xl:py-section"
      >
        <ContactForm />
        <p data-reveal="fade" className="mt-4 text-center text-body">
          <a
            href="/contact"
            className="block w-full py-2 font-bold text-balance underline focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-ink"
          >
            {t("home.contact.more")}
          </a>
        </p>
      </section>
    </div>
  );
}
