// Перевірка живого сайту після деплою: npm run check:live
// Запускай одразу після деплою і ще раз через 20-30 хвилин: саме тоді кеш оновлюється на сервері.
// Інша адреса: npm run check:live -- https://адреса.vercel.app
import { readdirSync, readFileSync } from "node:fs";

const BASE = (
  process.argv[2] ?? "https://portfolio-demo-yana-panchenko.vercel.app"
).replace(/\/$/, "");
const MIN_CASES = 2;
const problems = [];

/** Завантажує сторінку; параметр ?check=… обходить кеш, щоб побачити справжній стан. */
async function load(path) {
  try {
    const response = await fetch(`${BASE}${path}?check=${Date.now()}`, {
      redirect: "follow",
    });
    return { status: response.status, html: await response.text() };
  } catch (error) {
    console.error(
      `\nНе вдалося відкрити ${BASE}${path}: ${error.cause?.code ?? error.message}`,
    );
    console.error("Перевір адресу та інтернет і спробуй ще раз.");
    process.exit(1);
  }
}

/** Slug кейсів-чернеток із файлів проєкту (draft: true). */
function localDraftSlugs() {
  try {
    return readdirSync("src/content/work", { withFileTypes: true })
      .filter((entry) => entry.isDirectory())
      .filter((entry) =>
        /^draft:\s*true/m.test(
          readFileSync(`src/content/work/${entry.name}/index.mdoc`, "utf8"),
        ),
      )
      .map((entry) => entry.name);
  } catch {
    return [];
  }
}

const list = await load("/work");
const slugs = [
  ...new Set(
    [...list.html.matchAll(/href="\/work\/([a-z0-9-]+)"/g)].map(
      (match) => match[1],
    ),
  ),
];

console.log(`Сайт: ${BASE}`);
if (list.status !== 200)
  problems.push(`/work відповідає статусом ${list.status}, а має бути 200.`);
if (list.html.includes("Роботи з'являться тут найближчим часом"))
  problems.push(
    "/work порожній: показано повідомлення «Роботи з'являться тут найближчим часом».",
  );
if (slugs.length < MIN_CASES)
  problems.push(
    `На /work лише ${slugs.length} кейсів, а має бути щонайменше ${MIN_CASES}.`,
  );
console.log(`/work: знайдено кейсів: ${slugs.length}`);

for (const slug of slugs) {
  const page = await load(`/work/${slug}`);
  const ok = page.status === 200 && /<h1[\s>]/.test(page.html);
  console.log(
    `  ${ok ? "ОК   " : "ПОМИЛКА"} /work/${slug} (статус ${page.status})`,
  );
  if (!ok)
    problems.push(
      `Кейс /work/${slug} не відкривається (статус ${page.status}).`,
    );
}

for (const slug of localDraftSlugs()) {
  const page = await load(`/work/${slug}`);
  // Перший запит до неіснуючої сторінки Next віддає зі статусом 200, але з позначкою noindex: це сторінка «не знайдено».
  const hidden = page.status === 404 || page.html.includes('content="noindex"');
  console.log(
    `  ${hidden ? "ОК   " : "ПОМИЛКА"} чернетка /work/${slug} прихована`,
  );
  if (!hidden) problems.push(`Чернетка /work/${slug} видна відвідувачам.`);
  if (slugs.includes(slug)) problems.push(`Чернетка ${slug} є у списку /work.`);
}

if (problems.length > 0) {
  console.error("\nПроблеми:");
  for (const problem of problems) console.error(` - ${problem}`);
  process.exit(1);
}
console.log(
  "\nВсе гаразд: опубліковані кейси відкриваються, чернетки приховані.",
);
