import { draftMode } from "next/headers";
import { redirect } from "next/navigation";

/** Куди можна повернутися після виходу: лише сторінки сайту, які мають превʼю. */
const SAFE_PATH = /^\/(work(\/[a-z0-9]+(-[a-z0-9]+)*)?)?$/;

/**
 * Вимикає режим превʼю й повертає на звичайну версію сторінки (`?to=/work/назва`).
 * Кнопка «Вийти з превʼю» відправляє сюди звичайну форму: це повний перехід на сторінку,
 * тож браузер не показує застарілу версію зі свого кешу.
 */
export async function GET(request: Request) {
  const to = new URL(request.url).searchParams.get("to") ?? "/";
  (await draftMode()).disable();
  redirect(SAFE_PATH.test(to) ? to : "/");
}
