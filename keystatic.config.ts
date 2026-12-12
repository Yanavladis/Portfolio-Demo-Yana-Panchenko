import { collection, config, fields } from "@keystatic/core";

/**
 * Контент-модель кейсу (колекція «Work»).
 * Кожен кейс — тека src/content/work/{slug}/ з файлом index.mdoc,
 * картинки кейсу лежать у public/images/work/{slug}/.
 * Поки що адмінка локальна: файли пишуться в теку проєкту на цьому комп'ютері.
 */
export default config({
  storage: { kind: "local" },
  collections: {
    work: collection({
      label: "Work",
      path: "src/content/work/*/",
      slugField: "title",
      entryLayout: "content",
      columns: ["order", "draft"],
      format: { contentField: "content" },
      schema: {
        title: fields.slug({
          name: {
            label: "Назва",
            description: "Що зроблено, а не лише назва компанії.",
            validation: { isRequired: true },
          },
          slug: {
            label: "Адреса (slug)",
            description:
              "Латиницею, малими літерами, через дефіс. Стане частиною адреси: /work/ваша-адреса. Впиши сама, автоматичне перетворення кирилиці дає не те.",
            validation: {
              pattern: {
                regex: /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
                message:
                  "Лише латиниця, цифри та дефіс, наприклад food-delivery-redesign",
              },
            },
          },
        }),
        role: fields.text({
          label: "Роль",
          description: "Як звучала в проєкті, наприклад UX/UI designer.",
          validation: { isRequired: true },
        }),
        year: fields.integer({
          label: "Рік",
          validation: { isRequired: true, min: 2000, max: 2100 },
        }),
        order: fields.integer({
          label: "Порядок",
          description: "Місце в списку робіт: 1 — першим. Номери не повторюй.",
          validation: { isRequired: true, min: 1 },
        }),
        tags: fields.array(fields.text({ label: "Тег" }), {
          label: "Теги",
          description: "1–3 теги: платформа й індустрія.",
          itemLabel: (props) => props.value,
          validation: { length: { min: 1, max: 3 } },
        }),
        summary: fields.text({
          label: "Короткий опис",
          description:
            "Одне-два короткі речення в один рядок: текст картки й опис для пошуковиків.",
          validation: { isRequired: true },
        }),
        cover: fields.image({
          label: "Обкладинка",
          description: "WebP, від 1440 px завширшки.",
          directory: "public/images/work",
          publicPath: "/images/work/",
          validation: { isRequired: true },
        }),
        coverAlt: fields.text({
          label: "Опис обкладинки (alt)",
          description:
            "Для скрінрідера й на випадок, коли картинка не завантажилась.",
          validation: { isRequired: true },
        }),
        content: fields.markdoc({
          label: "Текст кейсу",
          description:
            "Задача, процес, рішення, результат. Заголовки розділів став сама.",
          options: {
            image: {
              directory: "public/images/work",
              publicPath: "/images/work/",
            },
          },
        }),
        draft: fields.checkbox({
          label: "Чернетка",
          description: "Увімкнено: кейс не показується на сайті.",
          defaultValue: false,
        }),
        ogImage: fields.image({
          label: "Картинка для шерингу (OG)",
          description:
            "JPG або PNG, 1200×630 px: її бачать у месенджері під посиланням.",
          directory: "public/images/work",
          publicPath: "/images/work/",
        }),
      },
    }),
  },
});
