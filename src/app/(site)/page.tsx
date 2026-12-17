import type { Metadata } from "next";
import { pageMetadata, SITE_NAME } from "@/lib/seo";
import { HomePage } from "@/components/HomePage";
import { getPublishedWorks } from "@/lib/work";

export const metadata: Metadata = pageMetadata({
  title: SITE_NAME,
  description: "Портфоліо UX/UI дизайнерки Яни Панченко",
  path: "/",
});

export default async function Home() {
  const works = await getPublishedWorks();
  return <HomePage works={works} />;
}
