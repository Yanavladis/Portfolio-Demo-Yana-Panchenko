"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "../Button";
import { ContactForm } from "./ContactForm";
import { useLanguage } from "../../i18n/LanguageProvider";
import { Words } from "../../lib/animations/Words";
import { introRoot, useFirstScreen } from "../../lib/animations/useFirstScreen";
import {
  CONTACT_EMAIL,
  TELEGRAM_NAME,
  TELEGRAM_URL,
} from "../../lib/contactInfo";

/** Однакові поля й ширина секцій сторінки (як на «Про мене»). */
const SECTION =
  "relative z-3 mx-4 mt-sections md:max-xl:mx-tablet-margin xl:mx-auto xl:max-w-about";

type CopyStatus = "idle" | "done" | "failed";

/** Кнопка «Скопіювати пошту»: копіює адресу й повідомляє про результат текстом. */
function CopyEmailButton() {
  const { t } = useLanguage();
  const [status, setStatus] = useState<CopyStatus>("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  async function copy() {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setStatus("done");
    } catch {
      setStatus("failed");
    }
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus("idle"), 4000);
  }

  return (
    <div className="flex flex-col gap-2">
      <Button
        variant="secondary"
        size="md"
        onClick={copy}
        className="max-md:w-full max-md:px-3 max-md:text-caption md:self-start"
      >
        {t("contactPage.copy")}
      </Button>
      <p role="status" className="text-caption text-ink-muted">
        {status === "done" ? t("contactPage.copied") : null}
        {status === "failed" ? t("contactPage.copyFailed") : null}
      </p>
    </div>
  );
}

/** Шапка сторінки: заголовок, пояснення і картка зі способами зв'язку. */
function Intro() {
  const { t } = useLanguage();
  const ref = useRef<HTMLElement>(null);
  useFirstScreen(ref);
  return (
    <section
      ref={ref}
      {...introRoot}
      id="contact-intro"
      aria-labelledby="contact-intro-title"
      className={`${SECTION} grid grid-cols-1 items-start gap-8 xl:grid-cols-12 xl:gap-x-gutter xl:pt-hero-gap`}
    >
      <div className="flex flex-col gap-4 xl:col-span-6">
        <h1
          id="contact-intro-title"
          data-intro="title"
          className="w-fit text-heading font-extrabold uppercase md:text-title"
        >
          <Words
            text={t("contactPage.title")}
            gradient="bg-linear-to-r from-accent to-ink bg-clip-text text-transparent"
          />
        </h1>
        <p data-intro="text" className="text-lead max-md:text-body">
          {t("contactPage.lead")}
        </p>
        <p data-intro="text" className="text-body font-semibold">
          {t("contact.note")}
        </p>
      </div>
      <div
        data-intro="extra"
        className="edge-fade relative rounded-card bg-surface p-6 max-md:p-4 md:p-8 xl:col-span-6"
      >
        <dl className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <dt className="text-caption text-ink-muted">
              {t("contactPage.email.label")}
            </dt>
            <dd className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="py-2 text-body font-bold break-all underline focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-ink"
              >
                {CONTACT_EMAIL}
              </a>
              <CopyEmailButton />
            </dd>
          </div>
          <div className="rule-b" aria-hidden="true" />
          <div className="flex flex-col gap-2">
            <dt className="text-caption text-ink-muted">
              {t("contactPage.telegram.label")}
            </dt>
            <dd>
              <Button
                href={TELEGRAM_URL}
                variant="secondary"
                size="md"
                target="_blank"
                rel="noopener noreferrer"
                className="max-md:w-full max-md:px-3 max-md:text-caption"
              >
                {TELEGRAM_NAME}
              </Button>
            </dd>
          </div>
          <div className="rule-b" aria-hidden="true" />
          <div className="flex flex-col gap-2">
            <dt className="text-caption text-ink-muted">
              {t("contactPage.city.label")}
            </dt>
            <dd className="text-body font-bold">
              {t("contactPage.city.value")}
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}

/** Секція з формою: та сама картка, що на головній, але без якоря `contact`. */
function FormSection() {
  return (
    <section
      id="contact-form"
      aria-labelledby="contact-title"
      className={`${SECTION} mb-8`}
    >
      <ContactForm />
    </section>
  );
}

/** Сторінка «Контакти»: способи зв'язку й форма заявки. Шапку й футер дає layout. */
export function ContactPage() {
  return (
    <>
      <Intro />
      <FormSection />
    </>
  );
}
