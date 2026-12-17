import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { AboutPage } from "@/components/sections/AboutPage";

export const metadata: Metadata = pageMetadata({
  title: "Про мене — Яна Панченко, UX/UI дизайнер",
  description:
    "Шлях Яни Панченко від власного бізнесу до UX/UI дизайну: історія, принципи роботи, досвід і сертифікат.",
  path: "/about",
});

export default function About() {
  return <AboutPage />;
}
