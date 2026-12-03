"use client";

import { CaseCard } from "../CaseCard";
import { CaseList } from "../CaseList";
import { useLanguage } from "../../i18n/LanguageProvider";
import caseFoxtrot from "../../assets/case-foxtrot.jpg";
import caseKinder from "../../assets/case-kinder.jpg";
import caseLookAtMe from "../../assets/case-lookatme.jpg";
import caseParkCoffee from "../../assets/case-parkcoffee.jpg";
import caseTravelPlan from "../../assets/case-travelplan.jpg";

/** Кейси в порядку показу. Щоб додати проєкт, додай сюди рядок і ключі `caseN.title` / `caseN.text` у словник. */
const CASES = [
  { n: 2, image: caseLookAtMe, alt: "Look At Me — редизайн сайту перукарні" },
  { n: 1, image: caseFoxtrot, alt: "Merch landing page — Foxtrot" },
  { n: 3, image: caseParkCoffee, alt: "Park Coffee — лендінг для кав'ярні" },
  { n: 4, image: caseKinder, alt: "Kinder Clubs — сервіс для пошуку дитячих гуртків" },
  { n: 5, image: caseTravelPlan, alt: "TravelPlan — мобільний застосунок для подорожей" },
] as const;

export function Cases() {
  const { t } = useLanguage();
  return (
    <section
      id="cases"
      aria-labelledby="cases-title"
      className="edge-fade relative z-3 mx-4 mt-8 max-md:mt-section max-md:px-3 rounded-card bg-linear-to-b from-surface/30 to-canvas/70 p-4 shadow-cases backdrop-blur-md md:max-xl:mx-tablet-margin md:max-xl:mt-cases-tablet-top md:max-xl:px-card-pad md:max-xl:py-section xl:mx-auto xl:max-w-content xl:mt-0 xl:px-card-pad xl:py-section"
    >
      <CaseList
        title={t("cases.title")}
        titleId="cases-title"
        labels={{
          prev: t("cases.prev"),
          next: t("cases.next"),
          start: t("cases.start"),
          end: t("cases.end"),
          list: t("cases.list"),
        }}
      >
        {CASES.map(({ n, image, alt }) => (
          <CaseCard
            key={n}
            href="#"
            image={image}
            alt={alt}
            title={t(`case${n}.title`)}
            text={t(`case${n}.text`)}
          />
        ))}
      </CaseList>
    </section>
  );
}
