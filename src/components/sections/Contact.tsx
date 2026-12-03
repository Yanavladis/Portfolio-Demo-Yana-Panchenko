"use client";

import { useLanguage } from "../../i18n/LanguageProvider";

/** Секція «Заявка» (id: contact). Поки лише заголовок; контакти й форма додаються окремо. */
export function Contact() {
  const { t } = useLanguage();
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative z-3 mx-4 mt-sections md:max-xl:mx-tablet-margin xl:mx-auto xl:max-w-content"
    >
      <h2 id="contact-title" className="text-heading max-md:text-lead">
        {t("contact.title")}
      </h2>
    </section>
  );
}
