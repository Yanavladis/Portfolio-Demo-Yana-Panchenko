import { cookies, draftMode } from "next/headers";
import { useGitHub } from "../../keystatic.config";
import type { PreviewSource } from "./work";

/** Cookie, яку Keystatic ставить після входу через GitHub. З неї беремо токен: окремого токена не створюємо. */
export const ACCESS_TOKEN_COOKIE = "keystatic-gh-access-token";

/** Cookie, яку Next ставить, коли режим превʼю ввімкнено (див. /api/preview). */
export const PREVIEW_COOKIE = "__prerender_bypass";

/**
 * Чи ввімкнено режим превʼю саме зараз, і звідки тоді читати кейси.
 * Повертає `null` для звичайного відвідувача, а також коли токен входу вже протермінувався.
 * Працює лише на сторінках, які готуються під час запиту (читає cookie).
 */
export async function getPreviewSource(): Promise<PreviewSource | null> {
  const { isEnabled } = await draftMode();
  if (!isEnabled) return null;
  if (!useGitHub) return { kind: "local" };
  const token = (await cookies()).get(ACCESS_TOKEN_COOKIE)?.value;
  return token ? { kind: "github", token } : null;
}
