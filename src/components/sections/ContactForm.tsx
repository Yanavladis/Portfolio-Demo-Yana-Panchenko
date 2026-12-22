"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { Button } from "../Button";
import { Star } from "../Star";
import { useLanguage } from "../../i18n/LanguageProvider";
import { sendRequest } from "../../lib/sendRequest";
import photoUk from "../../assets/contact-photo.webp";
import photoEn from "../../assets/contact-photo-en.webp";
import {
  validateField,
  validateRequest,
  type FieldName,
  type RequestErrors,
  type RequestFields,
} from "../../lib/validateRequest";

type Status = "idle" | "sending" | "success" | "failure";

const EMPTY: RequestFields = { name: "", email: "", message: "" };

const fieldClass = [
  "w-full rounded-control border-2 border-transparent bg-accent/15 px-4 py-3 text-body text-ink",
  "transition-button hover:bg-accent/25 motion-safe:focus-visible:-translate-y-0.5 focus-visible:shadow-cases",
  "focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-ink",
  "aria-invalid:border-danger",
].join(" ");

const labelClass = "mb-2 block text-body font-semibold";
const messageClass = "mt-hint text-caption";

/**
 * Форма заявки: біла картка з фото (написом про відповідь протягом одного робочого дня) і полями «Ім’я, Ваша пошта, Повідомлення».
 * Це лише картка: `id` секції, фон і відступи дає той, хто її підключає (головна: секція `contact`, сторінка `/contact`: секція `contact-form`).
 * Заголовок картки має `id="contact-title"`, на нього посилається `aria-labelledby` секції-обгортки.
 * Напис на фото намальований у картинці, тому для кожної мови є своя картинка (uk, en): додаючи мову, додай і картинку.
 * На мобільному фото стоїть над формою, на планшеті й десктопі зліва.
 * Перевірка йде при натисканні «Надіслати заявку»: якщо є помилки, зверху з’являється блок «Перевірте форму»
 * з посиланнями на поля, фокус переходить на нього, а під кожним полем стоїть його помилка.
 * Поки йде відправка, кнопка неактивна й пише «Надсилаю…». Після відправки показуємо успіх або збій.
 */
export function ContactForm() {
  const { t, lang } = useLanguage();
  const uid = useId();
  const [values, setValues] = useState<RequestFields>(EMPTY);
  const [errors, setErrors] = useState<RequestErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [attempt, setAttempt] = useState(0);
  const summaryRef = useRef<HTMLDivElement>(null);
  // Захист від подвійного натискання: стан React оновлюється із затримкою, а ref змінюється одразу.
  const sendingRef = useRef(false);
  // Поле-пастка: людина його не бачить і не заповнює, а бот зазвичай заповнює.
  const [trap, setTrap] = useState("");

  const ids = {
    name: `${uid}-name`,
    email: `${uid}-email`,
    message: `${uid}-message`,
  };
  const errorFields = (["name", "email", "message"] as const).filter(
    (field) => errors[field],
  );

  // Після невдалої спроби переносимо фокус на блок «Перевірте форму».
  useEffect(() => {
    if (attempt > 0 && errorFields.length > 0) summaryRef.current?.focus();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [attempt]);

  function onChange(field: FieldName) {
    return (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const value = event.target.value;
      setValues((prev) => ({ ...prev, [field]: value }));
      // Якщо в полі була помилка, перевіряємо його знову й одразу прибираємо виправлену.
      if (errors[field]) {
        const code = validateField(field, value);
        setErrors((prev) => ({ ...prev, [field]: code }));
      }
    };
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sendingRef.current) return;
    const found = validateRequest(values);
    setErrors(found);
    setAttempt((n) => n + 1);
    if (Object.keys(found).length > 0) {
      setStatus("idle");
      return;
    }
    sendingRef.current = true;
    setStatus("sending");
    try {
      const result = await sendRequest({ ...values, details: trap });
      if (result.ok) {
        setValues(EMPTY);
        setStatus("success");
      } else {
        setStatus("failure");
      }
    } catch {
      setStatus("failure");
    } finally {
      sendingRef.current = false;
    }
  }

  const describedBy = (field: FieldName) => {
    if (errors[field]) return `${ids[field]}-error`;
    return field === "message" ? `${ids.message}-hint` : undefined;
  };

  return (
    <div
      data-reveal="fade"
      className="grid gap-3 rounded-card bg-surface p-3 shadow-process md:grid-cols-2"
    >
      <Image
        src={lang === "en" ? photoEn : photoUk}
        alt=""
        sizes="(max-width: 767px) 100vw, (max-width: 1279px) 340px, 860px"
        draggable={false}
        data-reveal="photo"
        className="h-72 w-full select-none rounded-card object-cover object-center md:h-full xl:h-contact-photo"
      />

      <form
        data-reveal-group=""
        noValidate
        onSubmit={onSubmit}
        className="flex w-full flex-col justify-center gap-2 px-3 py-4 md:gap-4 md:px-6 md:py-6 xl:p-8"
      >
        <div
          data-reveal="item"
          className="mb-2 flex flex-col items-center gap-2 text-center md:gap-4"
        >
          <Star className="size-8 md:size-icon" />
          <h2
            id="contact-title"
            className="text-lead font-bold xl:text-heading"
          >
            {t("contact.title")}
          </h2>
        </div>

        {errorFields.length > 0 && (
          <div
            ref={summaryRef}
            role="alert"
            tabIndex={-1}
            className="rounded-control border-2 border-danger bg-surface p-4 text-danger"
          >
            <h3 className="text-body font-bold">{t("contact.summary")}</h3>
            <ul className="mt-2 list-disc pl-6 text-caption">
              {errorFields.map((field) => (
                <li key={field}>
                  <a href={`#${ids[field]}`} className="underline">
                    {t(`contact.error.${errors[field]!}`)}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div data-reveal="item">
          <label htmlFor={ids.name} className={labelClass}>
            {t("contact.name.label")}
          </label>
          <input
            id={ids.name}
            name="name"
            type="text"
            autoComplete="name"
            value={values.name}
            onChange={onChange("name")}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={describedBy("name")}
            className={fieldClass}
          />
          {errors.name && (
            <p
              id={`${ids.name}-error`}
              className={`${messageClass} text-danger`}
            >
              {t(`contact.error.${errors.name}`)}
            </p>
          )}
        </div>

        <div data-reveal="item">
          <label htmlFor={ids.email} className={labelClass}>
            {t("contact.email.label")}
          </label>
          <input
            id={ids.email}
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={onChange("email")}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={describedBy("email")}
            className={fieldClass}
          />
          {errors.email && (
            <p
              id={`${ids.email}-error`}
              className={`${messageClass} text-danger`}
            >
              {t(`contact.error.${errors.email}`)}
            </p>
          )}
        </div>

        <div data-reveal="item">
          <label htmlFor={ids.message} className={labelClass}>
            {t("contact.message.label")}
          </label>
          <textarea
            id={ids.message}
            name="message"
            rows={3}
            value={values.message}
            onChange={onChange("message")}
            aria-invalid={errors.message ? true : undefined}
            aria-describedby={describedBy("message")}
            className={fieldClass}
          />
          {errors.message ? (
            <p
              id={`${ids.message}-error`}
              className={`${messageClass} text-danger`}
            >
              {t(`contact.error.${errors.message}`)}
            </p>
          ) : (
            <p
              id={`${ids.message}-hint`}
              className={`${messageClass} text-ink-muted`}
            >
              {t("contact.message.hint")}
            </p>
          )}
        </div>

        <div aria-hidden="true" className="sr-only">
          <input
            type="text"
            name="details"
            value={trap}
            onChange={(event) => setTrap(event.target.value)}
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        <div data-reveal="item">
          <Button
            type="submit"
            disabled={status === "sending"}
            className="w-full max-xl:text-body"
          >
            {status === "sending" ? t("contact.sending") : t("contact.submit")}
          </Button>
          <p className="mt-2 text-center text-caption text-ink-muted">
            {t("contact.note")}
          </p>
        </div>

        <p role="status" className="text-body font-semibold">
          {status === "success" ? t("contact.success") : null}
        </p>
        {status === "failure" && (
          <p role="alert" className="text-body font-semibold text-danger">
            {t("contact.failure")}
          </p>
        )}
      </form>
    </div>
  );
}
