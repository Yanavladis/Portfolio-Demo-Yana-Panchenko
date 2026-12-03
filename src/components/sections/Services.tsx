"use client";

import type { ReactNode } from "react";
import { useLanguage } from "../../i18n/LanguageProvider";
import { ServicesSection } from "./ServicesSection";
import {
  ChatGptIcon,
  ClaudeIcon,
  FigmaIcon,
  GeminiIcon,
  IllustratorIcon,
  PhotoshopIcon,
} from "./ToolIcons";

const CERTIFICATE_URL =
  "https://docs.google.com/document/d/1qCOdJOiGG_Fs3zGsIclE8sX-hOJrafu_w2bOfwv2wuw/edit?usp=sharing";

/** Іконки послуг (контур 24 × 24, колір з `currentColor`). */
function ServiceIcon({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-full"
    >
      {children}
    </svg>
  );
}

const SERVICE_ICONS = [
  <ServiceIcon key="s1">
    <path d="M12 19l7-7 3 3-7 7-3-3z" />
    <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
    <path d="M2 2l7.6 7.6" />
    <circle cx="11" cy="11" r="2" />
  </ServiceIcon>,
  <ServiceIcon key="s2">
    <rect x="2" y="3" width="20" height="14" rx="2" />
    <path d="M8 21h8M12 17v4" />
  </ServiceIcon>,
  <ServiceIcon key="s3">
    <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z" />
  </ServiceIcon>,
  <ServiceIcon key="s4">
    <path transform="translate(1 1)" d="M3 3l7.1 17.5 2.5-7.4 7.4-2.5L3 3z" />
  </ServiceIcon>,
  <ServiceIcon key="s5">
    <path d="M12 2l10 5-10 5L2 7l10-5z" />
    <path d="M2 12l10 5 10-5" />
    <path d="M2 17l10 5 10-5" />
  </ServiceIcon>,
  <ServiceIcon key="s6">
    <path d="M6.5 5h11M6.5 19h11M5 6.5v11M19 6.5v11" />
    <rect x="2.5" y="2.5" width="3.5" height="3.5" />
    <rect x="18" y="2.5" width="3.5" height="3.5" />
    <rect x="2.5" y="18" width="3.5" height="3.5" />
    <rect x="18" y="18" width="3.5" height="3.5" />
  </ServiceIcon>,
];

const TOOLS = [
  { name: "Adobe Photoshop", icon: <PhotoshopIcon className="size-full" /> },
  { name: "Chat GPT", icon: <ChatGptIcon className="size-full" /> },
  { name: "Figma", icon: <FigmaIcon className="size-full" /> },
  { name: "Gemini", icon: <GeminiIcon className="size-full" /> },
  { name: "Adobe Illustrator", icon: <IllustratorIcon className="size-full" /> },
  { name: "Claude", icon: <ClaudeIcon className="size-full" /> },
];

export function Services() {
  const { t } = useLanguage();
  return (
    <ServicesSection
      servicesTitle={t("services.title")}
      toolsTitle={t("tools.title")}
      services={([1, 2, 3, 4, 5, 6] as const).map((n, i) => ({
        title: t(`services.s${n}.title`),
        text: t(`services.s${n}.text`),
        icon: SERVICE_ICONS[i],
      }))}
      tools={TOOLS}
      certificateTitle={t("certificate.title")}
      certificateText={t("certificate.text")}
      certificateButton={t("certificate.button")}
      certificateHref={CERTIFICATE_URL}
    />
  );
}
