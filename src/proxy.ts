import { NextResponse, type NextRequest } from "next/server";

/**
 * Режим превʼю: людині з ввімкненим превʼю показуємо окремі сторінки (/preview/...),
 * які читають кейси з GitHub. Адреса в браузері не змінюється.
 * Спрацьовує лише для запитів із cookie превʼю (див. matcher), тож для відвідувачів
 * сторінки лишаються статичними й нічого не міняється.
 */
export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone();
  url.pathname = url.pathname === "/" ? "/preview" : `/preview${url.pathname}`;
  return NextResponse.rewrite(url);
}

// Значення matcher мають бути константами (їх читають під час збірки), тому cookie повторена в кожному записі.
export const config = {
  matcher: [
    { source: "/", has: [{ type: "cookie", key: "__prerender_bypass" }] },
    { source: "/work", has: [{ type: "cookie", key: "__prerender_bypass" }] },
    {
      source: "/work/:slug",
      has: [{ type: "cookie", key: "__prerender_bypass" }],
    },
  ],
};
