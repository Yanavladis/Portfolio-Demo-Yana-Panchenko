import { HomePage } from "@/components/HomePage";
import { getPublishedWorks } from "@/lib/work";

export default async function Home() {
  const works = await getPublishedWorks();
  return <HomePage works={works} />;
}
