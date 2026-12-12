import type { Metadata } from "next";
import { montserrat } from "../fonts";
import "../globals.css";
import { PageFrame } from "../../components/PageFrame";
import { Footer } from "../../components/sections/Footer";
import { Nav } from "../../components/sections/Nav";
import { LanguageProvider } from "../../i18n/LanguageProvider";

export const metadata: Metadata = {
  title: "Яна Панченко — UX/UI дизайнер",
  description: "Портфоліо UX/UI дизайнерки Яни Панченко",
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
            {children}
          </PageFrame>
        </LanguageProvider>
      </body>
    </html>
  );
}
