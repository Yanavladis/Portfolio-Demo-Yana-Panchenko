import { makeRouteHandler } from "@keystatic/next/route-handler";
import config from "../../../../../keystatic.config";

type Handler = ReturnType<typeof makeRouteHandler>;
let handler: Handler | undefined;

/**
 * Обробник створюється лише під час запиту, а не під час збірки.
 * У GitHub-режимі він вимагає змінні KEYSTATIC_GITHUB_CLIENT_ID,
 * KEYSTATIC_GITHUB_CLIENT_SECRET і KEYSTATIC_SECRET. Поки їх немає (до налаштування
 * GitHub App), збірка все одно має проходити, а помилка з'являється тільки в адмінці.
 */
function getHandler(): Handler {
  handler ??= makeRouteHandler({ config });
  return handler;
}

export const GET: Handler["GET"] = (...args) => getHandler().GET(...args);
export const POST: Handler["POST"] = (...args) => getHandler().POST(...args);
