import type { Metadata } from "next";

/** Адреса живого сайту: від неї будуються повні адреси картинок для шерингу. */
export const SITE_URL = "https://portfolio-demo-yana-panchenko.vercel.app";

export const SITE_NAME = "Яна Панченко — UX/UI дизайнер";

/** Спільна картинка для шерингу, коли в сторінки немає своєї. */
export const DEFAULT_OG_IMAGE = {
  url: "/og-default.jpg",
  width: 1200,
  height: 630,
  alt: SITE_NAME,
};

type PageMetadataInput = {
  title: string;
  description: string;
  /** Шлях сторінки, наприклад `/work`. */
  path: string;
  /** Власна картинка для шерингу; без неї береться спільна. */
  image?: { url: string; width: number; height: number; alt?: string };
  type?: "website" | "article";
};

/**
 * Метадані сторінки: title, description і шеринг (Open Graph, Twitter).
 * Next не зливає openGraph сторінки з openGraph шаблону, а замінює його,
 * тому назву, опис і картинку задаємо тут повністю для кожної сторінки.
 */
export function pageMetadata({
  title,
  description,
  path,
  image = DEFAULT_OG_IMAGE,
  type = "website",
}: PageMetadataInput): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: SITE_NAME,
      locale: "uk_UA",
      type,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image.url],
    },
  };
}
