"use server";

import { Resend } from "resend";
import { validateRequest, type RequestFields } from "./validateRequest";

/**
 * Server Action: приймає заявку з форми й надсилає її листом через Resend.
 * Працює лише на сервері, тому ключ RESEND_API_KEY ніколи не потрапляє в браузер.
 * Ключ і адреса отримувача лежать у змінних середовища (.env.local на комп'ютері, Vercel → Environment Variables на сайті).
 */
export async function sendRequest(
  fields: RequestFields & { details?: string },
): Promise<{ ok: boolean }> {
  // Поле-пастка заповнене: це бот. Відповідаємо «успіхом», але лист не надсилаємо.
  if (fields.details) return { ok: true };

  // Перевірка в браузері обходиться, тому сервер перевіряє заявку ще раз.
  if (Object.keys(validateRequest(fields)).length > 0) return { ok: false };

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !to) {
    // Записуємо в журнал сервера (термінал або Vercel Logs), які змінні не знайдено. Самих значень тут немає.
    console.error(
      `sendRequest: немає змінних ${[!apiKey && "RESEND_API_KEY", !to && "CONTACT_TO_EMAIL"].filter(Boolean).join(", ")}`,
    );
    return { ok: false };
  }

  const name = fields.name.trim();
  const email = fields.email.trim();
  const message = fields.message.trim();
  // У темі листа не буває переносів рядка, інакше в неї можна підсунути зайві заголовки.
  const subjectName = name.replace(/[\r\n]+/g, " ").slice(0, 100);
  const sent = new Date().toLocaleString("uk-UA", {
    timeZone: "Europe/Kyiv",
    dateStyle: "short",
    timeStyle: "short",
  });

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      // Поки власного домену немає, Resend дозволяє лише цю адресу відправника
      // й лише на пошту власника акаунта.
      from: "Портфоліо <onboarding@resend.dev>",
      to,
      // Відповідь на лист іде на пошту з форми.
      replyTo: email,
      subject: `Заявка з сайту від ${subjectName}`,
      text: `Ім'я: ${name}\nПошта: ${email}\nДата й час: ${sent}\n\n${message}`,
    });
    if (error)
      console.error("sendRequest: Resend відхилив лист:", error.message);
    return { ok: !error };
  } catch (e) {
    console.error(
      "sendRequest: збій відправки:",
      e instanceof Error ? e.message : "невідома помилка",
    );
    return { ok: false };
  }
}
