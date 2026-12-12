import type { Metadata } from "next";
import { WorkList } from "@/components/sections/WorkList";
import { getPublishedWorks } from "@/lib/work";

export const metadata: Metadata = {
  title: "Роботи — Яна Панченко, UX/UI дизайнер",
  description:
    "Кейси Яни Панченко: проєкти, у яких вона відповідала за дослідження, структуру й інтерфейс.",
};

export default async function Work() {
  const works = await getPublishedWorks();
  return <WorkList works={works} />;
}
