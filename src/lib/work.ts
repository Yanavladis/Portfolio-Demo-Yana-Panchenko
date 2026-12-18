import { readFile } from "node:fs/promises";
import path from "node:path";
import { createReader } from "@keystatic/core/reader";
import { createGitHubReader } from "@keystatic/core/reader/github";
import { imageSize } from "image-size";
import keystaticConfig, { GITHUB_REPO } from "../../keystatic.config";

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

type WorkEntry = Awaited<
  ReturnType<typeof reader.collections.work.readOrThrow>
>;

async function toSummary(slug: string, entry: WorkEntry): Promise<WorkSummary> {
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
  return sortWorks(works);
}

function sortWorks(works: WorkSummary[]): WorkSummary[] {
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

/* ---------- Режим превʼю: чернетки й свіжі правки без нового деплою ---------- */

/**
 * Звідки читати кейси в режимі превʼю.
 * - `github`: прямо з репозиторію (гілка main) з токеном входу в адмінку. Так видно правки, які ще не задеплоєні.
 * - `local`: файли з теки проєкту (локальна адмінка на моєму комп'ютері).
 */
export type PreviewSource =
  { kind: "local" } | { kind: "github"; token: string };

/** Читач для превʼю. Без кешу: кожен запит бере актуальні файли. */
function previewReader(
  source: PreviewSource,
): Pick<typeof reader, "collections"> {
  if (source.kind === "local") return reader;
  return createGitHubReader(keystaticConfig, {
    repo: `${GITHUB_REPO.owner}/${GITHUB_REPO.name}`,
    token: source.token,
  });
}

/** Сирий запис кейсу для превʼю (разом із чернетками). Для нечитабельного slug повертає `null`. */
export async function getPreviewEntry(slug: string, source: PreviewSource) {
  return previewReader(source).collections.work.read(slug);
}

/** Усі кейси для превʼю, разом із чернетками, за порядком. */
export async function getPreviewWorks(
  source: PreviewSource,
): Promise<WorkSummary[]> {
  const all = await previewReader(source).collections.work.all();
  const works = await Promise.all(
    all.map(({ slug, entry }) => toSummary(slug, entry)),
  );
  return sortWorks(works);
}

/** Один кейс для превʼю: дані й ознака чернетки. Якщо запису немає, повертає `null`. */
export async function getPreviewWork(
  slug: string,
  source: PreviewSource,
): Promise<{ work: WorkSummary; isDraft: boolean } | null> {
  const entry = await getPreviewEntry(slug, source);
  if (!entry) return null;
  return { work: await toSummary(slug, entry), isDraft: entry.draft };
}
