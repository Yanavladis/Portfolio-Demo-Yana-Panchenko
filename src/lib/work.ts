import { readFile } from "node:fs/promises";
import path from "node:path";
import { createReader } from "@keystatic/core/reader";
import { imageSize } from "image-size";
import keystaticConfig from "../../keystatic.config";

/** Читач кейсів: бере файли з `src/content/work/` у цьому проєкті. */
export const reader = createReader(process.cwd(), keystaticConfig);

/** Картинка з реальними розмірами файлу: `next/image` потребує справжні width і height. */
export type WorkImage = { src: string; width: number; height: number };

/** Дані кейсу для картки: усе, крім тексту. */
export type WorkSummary = {
  slug: string;
  title: string;
  role: string;
  year: number;
  order: number;
  tags: string[];
  summary: string;
  cover: WorkImage;
  coverAlt: string;
  /** Картинка для шерингу (OG), якщо завантажена. */
  ogImage: WorkImage | null;
};

/** Розміри картинки з теки `public`. Якщо файл не читається, повертає запасні пропорції обкладинки. */
export async function getImage(src: string): Promise<WorkImage> {
  "use cache";
  try {
    const file = await readFile(path.join(process.cwd(), "public", src));
    const { width, height } = imageSize(file);
    return { src, width, height };
  } catch {
    return { src, width: 540, height: 300 };
  }
}

async function toSummary(
  slug: string,
  entry: Awaited<ReturnType<typeof reader.collections.work.readOrThrow>>,
): Promise<WorkSummary> {
  return {
    slug,
    title: entry.title,
    role: entry.role,
    year: entry.year,
    order: entry.order,
    tags: [...entry.tags],
    summary: entry.summary,
    cover: await getImage(entry.cover as string),
    coverAlt: entry.coverAlt,
    ogImage: entry.ogImage ? await getImage(entry.ogImage as string) : null,
  };
}

/** Опубліковані кейси за порядком. Чернетки сюди не потрапляють. */
export async function getPublishedWorks(): Promise<WorkSummary[]> {
  "use cache";
  const all = await reader.collections.work.all();
  const published = all.filter(({ entry }) => !entry.draft);
  const works = await Promise.all(
    published.map(({ slug, entry }) => toSummary(slug, entry)),
  );
  return works.sort(
    (a, b) => a.order - b.order || a.title.localeCompare(b.title),
  );
}

/** Дані одного опублікованого кейсу. Для чернетки й неіснуючої адреси повертає `null`. */
export async function getWorkSummary(
  slug: string,
): Promise<WorkSummary | null> {
  "use cache";
  const entry = await reader.collections.work.read(slug);
  if (!entry || entry.draft) return null;
  return toSummary(slug, entry);
}
