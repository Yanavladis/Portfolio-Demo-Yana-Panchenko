import type { Metadata } from "next";
import { ContactPage } from "@/components/sections/ContactPage";

export const metadata: Metadata = {
  title: "Контакти — Яна Панченко, UX/UI дизайнер",
  description:
    "Як написати Яні Панченко про проєкт: пошта, Telegram і форма заявки.",
};

export default function Contact() {
  return <ContactPage />;
}
