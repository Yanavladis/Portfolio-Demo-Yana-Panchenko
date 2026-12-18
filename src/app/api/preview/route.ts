import { draftMode } from "next/headers";
import { redirect } from "next/navigation";
import { GITHUB_REPO, useGitHub } from "../../../../keystatic.config";
import { ACCESS_TOKEN_COOKIE } from "../../../lib/preview";

/** Slug кейсу: латиниця, цифри й дефіси (так само, як у полі адреси в адмінці). */
const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;

/** Чи має цей токен право писати в репозиторій сайту. Тобто це власниця, яка зайшла в адмінку. */
async function canEditRepo(token: string): Promise<boolean> {
  try {
    const response = await fetch(
      `https://api.github.com/repos/${GITHUB_REPO.owner}/${GITHUB_REPO.name}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/vnd.github+json",
          "User-Agent": "portfolio-preview",
        },
        cache: "no-store",
      },
    );
    if (!response.ok) return false;
    const repo = (await response.json()) as {
      permissions?: { push?: boolean };
    };
    return repo.permissions?.push === true;
  } catch {
    // GitHub недоступний: превʼю не вмикаємо
    return false;
  }
}

/**
 * Вмикає режим превʼю і веде на сторінку кейсу.
 * Адресу сюди дає кнопка превʼю в адмінці Keystatic: /api/preview?slug=назва-кейсу.
 * Перед ввімкненням перевіряємо вхід в адмінку: cookie з токеном має бути, а токен має мати
 * право запису в репозиторій. Без цього превʼю не вмикається.
 */
export async function GET(request: Request) {
  if (useGitHub) {
    const cookieHeader = request.headers.get("cookie") ?? "";
    const token = cookieHeader
      .split(";")
      .map((part) => part.trim())
      .find((part) => part.startsWith(`${ACCESS_TOKEN_COOKIE}=`))
      ?.slice(ACCESS_TOKEN_COOKIE.length + 1);
    if (!token || !(await canEditRepo(decodeURIComponent(token)))) {
      return new Response(
        "Превʼю доступне лише після входу в адмінку (/keystatic) через GitHub.",
        { status: 401 },
      );
    }
  }

  const slug = new URL(request.url).searchParams.get("slug");
  (await draftMode()).enable();
  // Адресу збираємо самі зі slug, а не беремо з запиту: так не буде відкритого перенаправлення.
  redirect(slug && SLUG.test(slug) ? `/work/${slug}` : "/work");
}
