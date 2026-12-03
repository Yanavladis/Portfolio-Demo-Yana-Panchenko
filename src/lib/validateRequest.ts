/**
 * Перевірка заявки з форми «Розкажіть про проєкт».
 * Чиста функція без залежностей: ту саму перевірку викличе і форма в браузері, і сервер перед відправкою листа
 * (на сервері перевіряти обов'язково: перевірку в браузері можна обійти).
 */

/** Максимум символів у повідомленні (з тексту помилки «не довшим за 1000 символів»). */
export const MESSAGE_MAX = 1000;

export type RequestFields = {
  name: string;
  email: string;
  message: string;
};

export type FieldName = keyof RequestFields;

/** Код помилки поля; текст для кожного коду є в словнику (`contact.error.<код>`). */
export type FieldErrorCode =
  | "name.empty"
  | "email.empty"
  | "email.format"
  | "message.empty"
  | "message.long";

export type RequestErrors = Partial<Record<FieldName, FieldErrorCode>>;

/** Проста перевірка пошти: щось, @, щось, крапка, щось, без пробілів. */
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Перевіряє одне поле. Повертає код помилки або `undefined`, якщо все добре. */
export function validateField(
  field: FieldName,
  value: string,
): FieldErrorCode | undefined {
  const text = value.trim();
  if (field === "name") return text ? undefined : "name.empty";
  if (field === "email") {
    if (!text) return "email.empty";
    return EMAIL_PATTERN.test(text) ? undefined : "email.format";
  }
  if (!text) return "message.empty";
  return text.length > MESSAGE_MAX ? "message.long" : undefined;
}

/** Перевіряє всю форму. Порожній об'єкт означає, що помилок немає. */
export function validateRequest(fields: RequestFields): RequestErrors {
  const errors: RequestErrors = {};
  for (const field of ["name", "email", "message"] as const) {
    const code = validateField(field, fields[field]);
    if (code) errors[field] = code;
  }
  return errors;
}
