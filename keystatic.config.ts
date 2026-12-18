import { collection, config, fields } from "@keystatic/core";

/** Репозиторій, у який адмінка на живому сайті пише кейси (одразу в main, без гілок). */
export const GITHUB_REPO = {
  owner: "Yanavladis",
  name: "Portfolio-Demo-Yana-Panchenko",
} as const;

/**
 * Режим сховища.
 * - Збірка й живий сайт (production): GitHub-режим, збереження йдуть комітами в репозиторій.
 * - Локально (`npm run dev`): локальний режим, файли пишуться в теку проєкту.
 * - Локально з GitHub-режимом: `NEXT_PUBLIC_KEYSTATIC_GITHUB=1 npm run dev`.
 *   Потрібно один раз, щоб створити GitHub App з локальної адмінки.
 */
export const useGitHub =
  process.env.NODE_ENV === "production" ||
  process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB === "1";

/**
 * Контент-модель кейсу (колекція «Work»).
 * Кожен кейс — тека src/content/work/{slug}/ з файлом index.mdoc,
 * картинки кейсу лежать у public/images/work/{slug}/.
 */
export default config({
  storage: useGitHub
    ? { kind: "github", repo: GITHUB_REPO }
    : { kind: "local" },
  collections: {
    work: collection({
      label: "Work",
      path: "src/content/work/*/",
      slugField: "title",
      entryLayout: "content",
      columns: ["order", "draft"],
      format: { contentField: "content" },
      // Кнопка «Preview» у формі кейсу відкриває його на сайті в режимі превʼю
      // (чернетка й свіжі правки видно ще до нового деплою). Див. src/app/api/preview/route.ts.
      previewUrl: "/api/preview?slug={slug}",
      // Порядок полів = порядок у формі: спершу те, що заповнюю для кожного кейсу,
      // потім картинки, наприкінці порядок і чернетка. Ключі полів не змінювати:
      // за ними сайт читає наявні кейси.
      schema: {
        title: fields.slug({
          name: {
            label: "Title",
            description:
              "Say what was done, not just the company name. Example: Merch landing page for Foxtrot",
            validation: { isRequired: true },
          },
          slug: {
            label: "Address (slug)",
            description:
              "Lowercase Latin letters, digits and hyphens only. It becomes the page address: /work/your-slug. Example: foxtrot-merch-landing",
            validation: {
              pattern: {
                regex: /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
                message:
                  "Latin letters, digits and hyphens only, for example foxtrot-merch-landing",
              },
            },
          },
        }),
        role: fields.text({
          label: "Role",
          description: "Your role in the project. Example: UX/UI designer",
          validation: { isRequired: true },
        }),
        year: fields.integer({
          label: "Year",
          description:
            "Type four digits, like 2026. The field may show it as 2,026: that is only how it is displayed.",
          validation: { isRequired: true, min: 2000, max: 2100 },
        }),
        tags: fields.array(fields.text({ label: "Tag" }), {
          label: "Tags",
          description:
            "1 to 3 short tags: type of work or industry. Example: Landing page, Merch",
          itemLabel: (props) => props.value,
          validation: { length: { min: 1, max: 3 } },
        }),
        summary: fields.text({
          label: "Short description",
          description:
            "One or two short sentences on one line. Shown on the project card and in search results. Example: A bright merch landing with one clear path to checkout.",
          validation: { isRequired: true },
        }),
        content: fields.markdoc({
          label: "Case text",
          description:
            "Task, process, solution, result. Add section headings yourself. Images inside the text: WebP.",
          options: {
            image: {
              directory: "public/images/work",
              publicPath: "/images/work/",
            },
          },
        }),
        cover: fields.image({
          label: "Cover image",
          description:
            "WebP, at least 1440 px wide. Shown on the card and at the top of the case page.",
          directory: "public/images/work",
          publicPath: "/images/work/",
          validation: { isRequired: true },
        }),
        coverAlt: fields.text({
          label: "Cover description (alt)",
          description:
            "What is in the cover, in one sentence, for screen readers. Example: First screen of the Foxtrot merch landing page",
          validation: { isRequired: true },
        }),
        ogImage: fields.image({
          label: "Share image (OG)",
          description:
            "JPG or PNG, 1200×630 px. Shown under the link in messengers and social networks. If empty, the site's default image is used.",
          directory: "public/images/work",
          publicPath: "/images/work/",
        }),
        order: fields.integer({
          label: "Order",
          description:
            "Position in the works list: 1 comes first. Do not repeat numbers.",
          validation: { isRequired: true, min: 1 },
        }),
        draft: fields.checkbox({
          label: "Draft",
          description:
            "On: the case is hidden from the site. Turn off to publish.",
          defaultValue: false,
        }),
      },
    }),
  },
});
