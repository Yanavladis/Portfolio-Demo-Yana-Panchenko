"use client";

import { Header } from "../Header";
import { useLanguage } from "../../i18n/LanguageProvider";

/**
 * Навігація (id: nav): шапка з пунктами меню, перемикачем мови й кнопкою «Замовити».
 * Якорі пишуться з `/`, щоб працювати з будь-якої сторінки.
 */
export function Nav() {
  const { t, lang, setLang } = useLanguage();
  return (
    <div
      id="nav"
      className="relative z-5 px-4 py-4 max-md:pb-0 md:max-xl:px-tablet-margin md:max-xl:pb-0 md:max-xl:pt-header-top xl:absolute xl:inset-x-0 xl:top-0 xl:px-page xl:pb-0 xl:pt-header-top"
    >
      <Header
        logoName={t("logo.name")}
        logoRole={t("logo.role")}
        logoHref="/#hero"
        links={[
          { label: t("nav.works"), href: "/#cases", marked: true },
          { label: t("nav.about"), href: "/#about" },
          { label: t("nav.services"), href: "/#services" },
          { label: t("nav.contact"), href: "/#contact" },
        ]}
        lang={lang}
        onLangChange={setLang}
        orderLabel={t("nav.order")}
        orderHref="/#contact"
      />
    </div>
  );
}
