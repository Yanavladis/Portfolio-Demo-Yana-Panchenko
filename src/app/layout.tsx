import type { Metadata } from "next";
import { Suspense } from "react";
import { montserrat } from "./fonts";
import "./globals.css";
import { SiteShell } from "../components/SiteShell";
import { Footer } from "../components/sections/Footer";
import { Nav } from "../components/sections/Nav";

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
        <Suspense fallback={null}>
          <SiteShell header={<Nav />} footer={<Footer />}>
            {children}
          </SiteShell>
        </Suspense>
      </body>
    </html>
  );
}
