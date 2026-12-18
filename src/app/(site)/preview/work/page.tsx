import type { Metadata } from "next";
import { Suspense } from "react";
import { PreviewBanner } from "@/components/PreviewBanner";
import { WorkList } from "@/components/sections/WorkList";
import { getPreviewSource } from "@/lib/preview";
import { getPreviewWorks, getPublishedWorks } from "@/lib/work";

export const metadata: Metadata = {
  title: "Превʼю: роботи",
  robots: { index: false, follow: false },
};

export const instant = false;

/** Список робіт у режимі превʼю: разом із чернетками, дані з GitHub. */
async function PreviewWorkList() {
  const source = await getPreviewSource();
  const works = source
    ? await getPreviewWorks(source)
    : await getPublishedWorks();
  return (
    <>
      <WorkList works={works} />
      {source && <PreviewBanner exitTo="/work" />}
    </>
  );
}

export default function PreviewWorkPage() {
  return (
    <Suspense fallback={null}>
      <PreviewWorkList />
    </Suspense>
  );
}
