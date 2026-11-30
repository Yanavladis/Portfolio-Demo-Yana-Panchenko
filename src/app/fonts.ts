import { Montserrat } from "next/font/google";

// Підключення шрифту в одному місці: його імпортують layout і Storybook.
// Кирилиця обов'язкова: без неї Next.js бере лише латиницю.
export const montserrat = Montserrat({
  subsets: ["latin", "cyrillic"],
  variable: "--font-montserrat",
  display: "swap",
});
