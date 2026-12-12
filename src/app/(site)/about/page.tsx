import type { Metadata } from "next";
import { AboutPage } from "@/components/sections/AboutPage";

export const metadata: Metadata = {
  title: "Про мене — Яна Панченко, UX/UI дизайнер",
  description:
    "Шлях Яни Панченко від власного бізнесу до UX/UI дизайну: історія, принципи роботи, досвід і сертифікат.",
};

export default function About() {
  return <AboutPage />;
}
