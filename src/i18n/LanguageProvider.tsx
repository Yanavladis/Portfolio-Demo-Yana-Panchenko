"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
} from "react";
import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { dictionary, type DictionaryKey, type Lang } from "./dictionary";

type LanguageContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: DictionaryKey) => string;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

// Вибір мови зберігається в localStorage; useSyncExternalStore стежить за ним.
const listeners = new Set<() => void>();

function subscribe(callback: () => void) {
  listeners.add(callback);
  window.addEventListener("storage", callback);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", callback);
  };
}

function getSaved(): Lang | null {
  try {
    const saved = localStorage.getItem("lang");
    return saved === "uk" || saved === "en" ? saved : null;
  } catch {
    return null;
  }
}

type LanguageProviderProps = {
  children: ReactNode;
  /** Мова за замовчуванням. Збережений вибір відвідувача має пріоритет. */
  initialLang?: Lang;
};

/** Дає компонентам поточну мову й функцію `t` для перекладу ключів зі словника. */
export function LanguageProvider({
  children,
  initialLang = "uk",
}: LanguageProviderProps) {
  const saved = useSyncExternalStore(subscribe, getSaved, () => null);
  const lang = saved ?? initialLang;
  const pathname = usePathname();
  const titleKey: DictionaryKey =
    pathname === "/about"
      ? "page.title.about"
      : pathname === "/contact"
        ? "page.title.contact"
        : pathname === "/work"
          ? "page.title.work"
          : "page.title";
  // Сторінки кейсів мають свій заголовок із даних (`generateMetadata`), його не перебиваємо.
  const ownTitle = pathname.startsWith("/work/");

  useEffect(() => {
    document.documentElement.lang = lang;
    if (!ownTitle) document.title = dictionary[lang][titleKey];
  }, [lang, titleKey, ownTitle]);

  const setLang = useCallback((next: Lang) => {
    try {
      localStorage.setItem("lang", next);
    } catch {
      /* сховище недоступне */
    }
    listeners.forEach((listener) => listener());
  }, []);

  const value = useMemo<LanguageContextValue>(
    () => ({ lang, setLang, t: (key) => dictionary[lang][key] }),
    [lang, setLang],
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx)
    throw new Error("useLanguage треба викликати всередині LanguageProvider");
  return ctx;
}
