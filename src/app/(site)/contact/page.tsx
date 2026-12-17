import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { ContactPage } from "@/components/sections/ContactPage";

export const metadata: Metadata = pageMetadata({
  title: "Контакти — Яна Панченко, UX/UI дизайнер",
  description:
    "Як написати Яні Панченко про проєкт: пошта, Telegram і форма заявки.",
  path: "/contact",
});

export default function Contact() {
  return <ContactPage />;
}
