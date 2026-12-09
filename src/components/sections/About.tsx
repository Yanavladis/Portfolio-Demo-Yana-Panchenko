"use client";

import { useLanguage } from "../../i18n/LanguageProvider";
import { AboutSection } from "./AboutSection";
import aboutCubes from "../../assets/about-cubes.webp";

export function About() {
  const { t } = useLanguage();
  return (
    <AboutSection
      title={t("about.title")}
      name={t("about.name")}
      role={t("about.role")}
      text={t("about.text")}
      stats={([1, 2, 3] as const).map((n) => ({
        value: t(`about.stat${n}.value`),
        label: t(`about.stat${n}.label`),
      }))}
      principles={([1, 2, 3] as const).map((n) => ({
        title: t(`about.p${n}.title`),
        text: t(`about.p${n}.text`),
      }))}
      image={aboutCubes}
      moreLabel={t("home.about.more")}
      moreHref="/about"
    />
  );
}
