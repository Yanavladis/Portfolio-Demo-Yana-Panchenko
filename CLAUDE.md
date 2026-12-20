@AGENTS.md

# Портфоліо Яни Панченко

## Стек

- Next.js (App Router)
- TypeScript
- Tailwind v4 (токени в `@theme`, файл `src/app/globals.css`)
- Шрифт Montserrat через `next/font` (`src/app/fonts.ts`)
- Storybook (`@storybook/nextjs-vite`): `npm run storybook`
- Анімації: GSAP (`gsap`, `@gsap/react`, плагін ScrollTrigger), підключення в `src/lib/gsap.ts`

## Робота з Git

- Уся робота в гілці `main`.
- Нових гілок не створюй, поки я прямо не попрошу.
- Пуш у `main` публікує сайт, тому перед пушем питай мене.

## Токени

Єдине джерело значень: блок `@theme` у `src/app/globals.css`. Значень (hex, px) тут не повторюємо.

- Кольори (7): `canvas`, `surface`, `line`, `accent`, `ink`, `ink-muted`, `danger`. Класи: `bg-canvas`, `text-ink`, `border-line` тощо. Градієнт заголовка: `from-accent to-ink`, недоступний стан: `ink` з прозорістю (`bg-ink/20`).
- Радіуси: `rounded-control` (кнопки, поля), `rounded-card` (картки).
- Розміри тексту: `text-caption`, `text-body`, `text-lead`, `text-heading`, `text-display`, а також `text-title` (заголовок першого екрана на планшеті), `text-label` (18, картки, логотип і чипси на планшеті), `text-tag` (14, логотип і чипси на мобільному, підпис на планшеті), `text-micro` (12, підпис біля заголовка на мобільному); усього 9. Інший розмір рядка для того самого розміру шрифту задавай модифікатором, наприклад `text-label/5` (18/20) (висота рядка, жирність і трекінг задані парами в `@theme`).
- Пропорції: `aspect-cover` (обкладинка картки).
- Відступи: тільки 8, 12, 16, 24, 32 px, тобто числа 2, 3, 4, 6, 8 у класах (`p-2`, `gap-4`).
- Розміри макета 1920 для першого екрана: токени `--spacing-*` (наприклад `px-page`, `w-photo-width`, `top-hero-top`) і `--container-page`.
- Тіні: `shadow-cta`, `shadow-glass`, `shadow-cases`.
- Токени розкладки сторінок: `--container-content` (ширина контенту) і `--spacing-sections` (відстань між секціями). Лише для розкладки сторінок, не для компонентів. Не плутай із `--container-page` (ширина макета 1920) і `--spacing-section` (відступ усередині блоку кейсів).

## Компоненти

Лежать у `src/components`, кожен має історію (`.stories.tsx`) і документацію (`.mdx`) у Storybook.

- `Button`: кнопка, варіанти `primary` і `secondary`, розміри `md` і `lg`.
- `Chip`: чип з крапкою (місто, формат роботи).
- `SocialLinks`: іконки LinkedIn, Instagram, Behance.
- `Star`: декоративна зірка з логотипа, колір `accent` або `ink`.
- `CtaSwitch`: перемикач двох кнопок на першому екрані.
- `CaseCard`: картка кейсу (обкладинка, назва, опис).
- `Header`: шапка (логотип, меню, мова UA/EN, кнопка «Замовити»).
- `HomePage`: збирає сторінку з секцій у `src/components/sections/` (`Hero`, `Cases`, `About`, `Services`, `Process`, `Contact`, `Footer`) і компонентів вище. Тексти UA/EN у `src/i18n/dictionary.ts`.

## Правила

- Стилі пиши тільки токенами з `@theme`. Заборонено hex, rgb, hsl, стандартні кольори й розміри Tailwind (`bg-blue-600`, `text-sm`, `text-white`) і значення в квадратних дужках (`p-[13px]`).
- Якщо потрібного токена немає, не вигадуй його: перелічи, чого бракує, і запитай мене.
- Одна історія Storybook на компонент, з перемикачами в Controls. `title` історії латиницею (`Components/Button`).
- Стани hover, focus-visible і disabled стилізуються в самому компоненті.
- Картинки компонентів лежать у `src/assets` і імпортуються в код.
- Змінив компонент чи токен: оновлюй історію, документацію й сторінку «Токени» (`src/stories/Tokens.mdx`).
- Перед пушем перевіряй `npm run build` і `npm run lint`.
- Ширини курсу в класах Tailwind: 375 без префікса, 768 `md:`, 1024 `lg:`, 1440 `xl:` (діє від 1280). `sm:` і `2xl:` не використовуємо.
- Секції сторінки лежать у `src/components/sections/`, це не компоненти системи: історій у Storybook вони не потребують.
- Шапка і футер — лише в `src/app/(site)/layout.tsx`, сторінки їх не повторюють. Сайт і адмінка Keystatic мають окремі кореневі layout через route groups `(site)` і `(admin)`; нові сторінки сайту клади в `src/app/(site)/`. Якорі в навігації й футері пиши з `/` (`/#about`), щоб вони працювали з будь-якої сторінки.

## Анімації

Для всього руху на сайті (поява блоків, послідовна поява карток, скрол) використовуємо тільки GSAP. CSS-анімацій і інших бібліотек руху не додаємо. Правила, структура й заплановані ефекти: `docs/animations.md`. Офіційні скіли GSAP лежать у `.claude/skills/gsap-*`, читай їх перед написанням анімації.

- GSAP імпортуємо лише з `src/lib/gsap.ts` (`import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap"`), не напряму з `gsap`.
- Код анімацій живе в клієнтських компонентах (`"use client"`) і хуках у `src/lib/animations/`, не в серверних компонентах.
- Кожна анімація запускається через `useGSAP` з `scope` (ref контейнера): очищення при виході зі сторінки робить хук.
- Анімуємо лише `opacity` і `transform`. Блок у початковому стані не має ховатись назавжди: після повернення на сторінку він має бути видимий.
- Зменшений рух (`prefers-reduced-motion`): через `gsap.matchMedia()`, без зсувів і масштабу.

## Кейси і CMS

- CMS — Keystatic. Адмінка за адресою `/keystatic`, на весь екран, без шапки й футера сайту. Режим сховища (`keystatic.config.ts`): на живому сайті й у збірці — GitHub-режим (збереження комітами одразу в `main`), локально (`npm run dev`) — локальний режим. GitHub-режим локально: `NEXT_PUBLIC_KEYSTATIC_GITHUB=1 npm run dev` (потрібно, щоб створити GitHub App). Змінні `KEYSTATIC_GITHUB_CLIENT_ID`, `KEYSTATIC_GITHUB_CLIENT_SECRET`, `KEYSTATIC_SECRET`, `NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG` лежать лише в `.env` (його створює Keystatic) і у Vercel, у репозиторій не потрапляють. Нічого з цих значень не показуй і не відкривай `.env`.
- Превʼю чернеток: кнопка превʼю в адмінці веде на `/api/preview`, далі `src/proxy.ts` підміняє сторінки на `/preview/...`, які читають кейси з GitHub (див. `docs/work.md`). Публічні сторінки лишаються статичними.
- Конфіг і колекція кейсів `Work`: `keystatic.config.ts` у корені проєкту.
- Кейси лежать у `src/content/work/{slug}/index.mdoc`. Це файли з полями угорі й текстом кейсу; вручну їх не правимо, лише через адмінку.
- Картинки кейсів: `public/images/work/{slug}/`. Keystatic сам додає теку зі slug, тож у шляху в конфігу `{slug}` не пишемо. Обкладинка й картинки в тексті у форматі WebP, картинка для шерингу JPG або PNG.
- Кейс із увімкненою галочкою «Чернетка» не показуємо на сайті: ні в списку, ні в `generateStaticParams`, а за прямою адресою — «не знайдено».
- Сторінки `/work` і `/work/[slug]`, читання кейсів, рендер тексту: `docs/work.md`.

## Форма заявки

Форма `ContactForm` (`src/components/sections/ContactForm.tsx`) надсилає заявку листом через Resend. Вона без `id` секції: її підключають головна (секція `Contact`, id `contact`) і сторінка `/contact` (секція `contact-form`).

- Перевірка полів лежить в одному файлі `src/lib/validateRequest.ts`: її викликають і форма в браузері, і сервер.
- Відправка: Server Action `src/lib/sendRequest.ts`. Він ще раз перевіряє заявку, відкидає заявки, де заповнене поле-пастка `details`, і надсилає лист на адресу з `CONTACT_TO_EMAIL`. Тема листа «Заявка з сайту від …», у тексті ім'я, пошта, дата й час, а відповідь іде на пошту з форми.
- Ключ Resend: змінна `RESEND_API_KEY`, адреса отримувача: `CONTACT_TO_EMAIL`. Локально вони лежать у `.env.local`, на сайті в Vercel (Settings → Environment Variables). У коді, в історії комітів, у здачі й у змінних із префіксом `NEXT_PUBLIC_` ключа немає і бути не повинно.
- Файли `.env*` в `.gitignore`, Git їх не відстежує. Не читати й не друкувати їх.
- Правила дозволів у `.claude/settings.json` не змінювати.
- Поки немає власного домену, лист іде від `onboarding@resend.dev` і лише на пошту власника акаунта Resend.
- Тексти форми (підписи, підказка, помилки, успіх, збій) лежать у `src/i18n/dictionary.ts`, ключі `contact.*`.

## Посилання

- План сайту: `docs/PLAN.md`
- Опис головної сторінки (секції, `id`, зміст, поведінка на ширинах): `docs/homepage.md`. Сторінку збирай за ним.
- Шапка, футер і спільна обгортка сторінок (id, зміст, поведінка на ширинах): `docs/layout.md`.
- Сторінка «Про мене» `/about` (секції, `id`, зміст, поведінка на ширинах): `docs/about.md`. Сторінку збирай за ним.
- Анімації (GSAP): `docs/animations.md`.
- Роботи `/work` і сторінка кейсу `/work/[slug]` (дані з Keystatic): `docs/work.md`.
- Сторінка «Контакти» `/contact` (секції, `id`, зміст, поведінка на ширинах): `docs/contact.md`. Сторінку збирай за ним.
- Storybook опубліковано разом із сайтом: `https://portfolio-demo-yana-panchenko.vercel.app/storybook/` (збірка в `public/storybook`, у git не потрапляє).
