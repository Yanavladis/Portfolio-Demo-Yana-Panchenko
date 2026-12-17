import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { WorkCase } from "@/components/sections/WorkCase";
import { WorkContent } from "@/lib/renderWorkContent";
import { pageMetadata } from "@/lib/seo";
import { getPublishedWorks, getWorkSummary } from "@/lib/work";

type Props = { params: Promise<{ slug: string }> };

/** Перевірка миттєвих переходів не вміє брати зразок slug: на вигаданій адресі вона бачить 404 і показує помилку. Сторінка від цього не залежить, тому вимикаємо перевірку лише тут. */
export const instant = false;

/** Сторінки готуються лише для опублікованих кейсів: чернетки сюди не потрапляють. */
export async function generateStaticParams() {
  const works = await getPublishedWorks();
  return works.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const work = await getWorkSummary(slug);
  if (!work) return {};
  const title = `${work.title} — Яна Панченко, UX/UI дизайнер`;
  // Для шерингу беремо поле OG кейсу, а якщо його немає — спільну картинку сайту.
  const image = work.ogImage
    ? {
        url: work.ogImage.src,
        width: work.ogImage.width,
        height: work.ogImage.height,
        alt: work.coverAlt,
      }
    : undefined;
  return pageMetadata({
    title,
    description: work.summary,
    path: `/work/${work.slug}`,
    image,
    type: "article",
  });
}

export default async function WorkCasePage({ params }: Props) {
  const { slug } = await params;
  const work = await getWorkSummary(slug);
  // Чернетка й неіснуюча адреса: сторінка «не знайдено», навіть за прямою адресою.
  if (!work) notFound();
  const all = await getPublishedWorks();
  const others = all.filter((item) => item.slug !== slug);
  return (
    <WorkCase work={work} others={others}>
      <WorkContent slug={slug} />
    </WorkCase>
  );
}
