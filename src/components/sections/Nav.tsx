"use client";

import { usePathname } from "next/navigation";
import { Header } from "../Header";
import { useLanguage } from "../../i18n/LanguageProvider";

/**
 * Навігація (id: nav): шапка з пунктами меню, перемикачем мови й кнопкою «Замовити».
 * Пункти ведуть лише на наявні сторінки (`/`, `/work`, `/about`, `/contact`) і секцію головної (`/#services`).
 * Поточну сторінку позначає крапка й `aria-current="page"`.
 * Якорі пишуться з `/`, щоб працювати з будь-якої сторінки.
 */
export function Nav() {
  const { t, lang, setLang } = useLanguage();
  const pathname = usePathname();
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
          { label: t("nav.home"), href: "/", marked: pathname === "/" },
          {
            label: t("nav.works"),
            href: "/work",
            marked: pathname.startsWith("/work"),
          },
          { label: t("nav.services"), href: "/#services" },
          {
            label: t("nav.about"),
            href: "/about",
            marked: pathname === "/about",
          },
          {
            label: t("nav.contact"),
            href: "/contact",
            marked: pathname === "/contact",
          },
        ]}
        lang={lang}
        onLangChange={setLang}
        orderLabel={t("nav.order")}
        orderHref="/contact"
      />
    </div>
  );
}
