"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { LanguageProvider } from "../i18n/LanguageProvider";
import { PageFrame, type PageFrameProps } from "./PageFrame";

/**
 * Обгортка сайту в `src/app/layout.tsx`. Усі сторінки отримують мову, шапку й футер,
 * а адмінка `/keystatic` відкривається на весь екран: без шапки, футера й мови сайту.
 */
export function SiteShell({
  header,
  footer,
  children,
}: PageFrameProps & { children: ReactNode }) {
  const pathname = usePathname();
  if (pathname.startsWith("/keystatic")) return <>{children}</>;
  return (
    <LanguageProvider>
      <PageFrame header={header} footer={footer}>
        {children}
      </PageFrame>
    </LanguageProvider>
  );
}
