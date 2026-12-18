import type { Metadata } from "next";
import { Suspense } from "react";
import { HomePage } from "@/components/HomePage";
import { PreviewBanner } from "@/components/PreviewBanner";
import { getPreviewSource } from "@/lib/preview";
import { getPreviewWorks, getPublishedWorks } from "@/lib/work";

/** Сторінки превʼю не для пошуку: вони лише для власниці сайту. */
export const metadata: Metadata = {
  title: "Превʼю",
  robots: { index: false, follow: false },
};

/** Готується під час запиту (читає cookie), тож перевірка миттєвих переходів тут не потрібна. */
export const instant = false;

/** Головна в режимі превʼю: блок «Кейси» разом із чернетками, дані з GitHub. */
async function PreviewHome() {
  const source = await getPreviewSource();
  const works = source
    ? await getPreviewWorks(source)
    : await getPublishedWorks();
  return (
    <>
      <HomePage works={works} />
      {source && <PreviewBanner exitTo="/" />}
    </>
  );
}

export default function PreviewHomePage() {
  return (
    <Suspense fallback={null}>
      <PreviewHome />
    </Suspense>
  );
}
