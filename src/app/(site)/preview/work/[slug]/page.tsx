import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PreviewBanner } from "@/components/PreviewBanner";
import { WorkCase } from "@/components/sections/WorkCase";
import { PreviewWorkContent, WorkContent } from "@/lib/renderWorkContent";
import { getPreviewSource } from "@/lib/preview";
import {
  getPreviewWork,
  getPreviewWorks,
  getPublishedWorks,
  getWorkSummary,
} from "@/lib/work";

type Props = { params: Promise<{ slug: string }> };

export const metadata: Metadata = {
  title: "Превʼю кейсу",
  robots: { index: false, follow: false },
};

export const instant = false;

/** Slug кейсу: латиниця, цифри й дефіси. Усе інше не передаємо читачеві. */
const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;

/**
 * Сторінка кейсу в режимі превʼю: бачимо і чернетку, і правки, яких ще немає в деплої.
 * Без превʼю (наприклад, закінчився вхід в адмінку) показуємо звичайну опубліковану версію.
 */
async function PreviewCase({ params }: Props) {
  const { slug } = await params;
  if (!SLUG.test(slug)) notFound();
  const source = await getPreviewSource();

  if (!source) {
    const work = await getWorkSummary(slug);
    if (!work) notFound();
    const all = await getPublishedWorks();
    return (
      <WorkCase work={work} others={all.filter((item) => item.slug !== slug)}>
        <WorkContent slug={slug} />
      </WorkCase>
    );
  }

  const found = await getPreviewWork(slug, source);
  if (!found) notFound();
  const all = await getPreviewWorks(source);
  return (
    <>
      <WorkCase
        work={found.work}
        others={all.filter((item) => item.slug !== slug)}
      >
        <PreviewWorkContent slug={slug} />
      </WorkCase>
      <PreviewBanner
        exitTo={found.isDraft ? "/work" : `/work/${slug}`}
        isDraft={found.isDraft}
      />
    </>
  );
}

export default function PreviewCasePage(props: Props) {
  return (
    <Suspense fallback={null}>
      <PreviewCase {...props} />
    </Suspense>
  );
}
