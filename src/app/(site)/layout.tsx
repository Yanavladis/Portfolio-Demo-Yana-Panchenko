import type { Metadata } from "next";
import { ViewTransition } from "react";
import { montserrat } from "../fonts";
import "../globals.css";
import { PageFrame } from "../../components/PageFrame";
import { Footer } from "../../components/sections/Footer";
import { Nav } from "../../components/sections/Nav";
import { LanguageProvider } from "../../i18n/LanguageProvider";
import { CursorTrail } from "../../lib/animations/CursorTrail";
import { ScrollReveal } from "../../lib/animations/ScrollReveal";
import { SITE_NAME, SITE_URL, pageMetadata } from "../../lib/seo";

// Спільні метадані сайту. `metadataBase` робить адреси картинок повними.
// Кожна сторінка задає свій title і шеринг через `pageMetadata`.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  ...pageMetadata({
    title: SITE_NAME,
    description: "Портфоліо UX/UI дизайнерки Яни Панченко",
    path: "/",
  }),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="uk" className={montserrat.variable}>
      <body className="bg-canvas font-sans text-ink antialiased">
        <LanguageProvider>
          <PageFrame header={<Nav />} footer={<Footer />}>
            {/* Перехід між сторінками: легке перетікання. Шапка й футер лишаються на місці. */}
            <ViewTransition default="page-fade">{children}</ViewTransition>
          </PageFrame>
          <CursorTrail />
          <ScrollReveal />
        </LanguageProvider>
      </body>
    </html>
  );
}
