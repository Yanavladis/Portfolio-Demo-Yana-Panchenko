"use client";

import { SocialLinks } from "../SocialLinks";
import { useLanguage } from "../../i18n/LanguageProvider";

/** Футер (id: footer): ім'я, рік і соцмережі. На мобільному все одне під одним, від 768 px в один рядок. */
export function Footer() {
  const { t } = useLanguage();
  return (
    <footer
      id="footer"
      className="relative z-3 mx-4 mt-sections flex flex-col items-center gap-4 pb-8 md:max-xl:mx-tablet-margin md:max-xl:flex-row md:max-xl:justify-between xl:mx-auto xl:max-w-content xl:flex-row xl:justify-between"
    >
      <p className="text-body font-semibold">
        © {new Date().getFullYear()} {t("about.name")}
      </p>
      <SocialLinks />
    </footer>
  );
}
