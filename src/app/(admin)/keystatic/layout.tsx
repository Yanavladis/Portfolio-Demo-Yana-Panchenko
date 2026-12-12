import { connection } from "next/server";
import { Suspense } from "react";
import KeystaticApp from "./keystatic";

async function Admin() {
  // Адреса адмінки відома лише під час запиту, тож збірка не пробує її попередньо відрендерити.
  await connection();
  return <KeystaticApp />;
}

export default function Layout() {
  return (
    <Suspense fallback={null}>
      <Admin />
    </Suspense>
  );
}
