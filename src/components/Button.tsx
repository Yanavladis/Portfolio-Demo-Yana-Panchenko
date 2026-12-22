"use client";

import { useId } from "react";
import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  MouseEvent,
} from "react";

const base = [
  "inline-flex items-center justify-center whitespace-nowrap",
  "rounded-control font-semibold uppercase",
  "transition-button",
  "motion-safe:hover:-translate-y-0.5 motion-safe:active:translate-y-0 motion-safe:active:scale-95 active:duration-150",
  "focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-ink",
  "aria-disabled:pointer-events-none aria-disabled:translate-y-0 aria-disabled:scale-100",
].join(" ");

const variants = {
  primary: [
    "bg-ink text-surface",
    "hover:bg-accent hover:text-ink hover:inset-ring-1 hover:inset-ring-ink",
    "active:bg-ink active:text-surface active:inset-ring-0",
    "aria-disabled:bg-ink/20 aria-disabled:text-ink/50 aria-disabled:inset-ring-0",
  ].join(" "),
  secondary: [
    "border-2 border-ink-muted bg-transparent text-ink",
    "hover:border-ink hover:bg-accent",
    "active:bg-transparent",
    "aria-disabled:border-ink/30 aria-disabled:bg-transparent aria-disabled:text-ink/50",
  ].join(" "),
  ghost: [
    "bg-transparent text-ink",
    "hover:opacity-70",
    "aria-disabled:text-ink/50",
  ].join(" "),
} as const;

const sizes = {
  md: "px-4 py-3 text-body",
  lg: "p-6 text-lead",
} as const;

type CommonProps = {
  /** Вигляд кнопки: `primary` (заливка ink), `secondary` (без заливки, з рамкою) або `ghost` (лише текст). */
  variant?: keyof typeof variants;
  /** Розмір: `md` для щільних місць, `lg` для головних дій (за макетом Figma). */
  size?: keyof typeof sizes;
  /** Вимкнена кнопка: лишається в фокусі, але дія не виконується (`aria-disabled`). */
  disabled?: boolean;
  /** Пояснення, чому кнопка вимкнена. Читається скрінрідером через `aria-describedby`. */
  disabledReason?: string;
};

type ButtonAsButton = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "disabled"> & {
    href?: undefined;
  };
type ButtonAsLink = CommonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & { href: string };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

/**
 * Кнопка сайту. Якщо передано `href`, рендериться посилання, інакше `<button>`.
 * Стани hover, focus, pressed і disabled задано в самому компоненті токенами.
 * Вимкнена кнопка робиться через `aria-disabled`, а не атрибут `disabled`: вона лишається
 * в порядку Tab, і скрінрідер прочитає пояснення з `disabledReason`.
 */
export function Button(props: ButtonProps) {
  const {
    variant = "primary",
    size = "lg",
    className = "",
    disabled = false,
    disabledReason,
    ...rest
  } = props;
  const reasonId = useId();
  const classes =
    `${base} ${variants[variant]} ${sizes[size]} ${className}`.trim();

  const hint =
    disabled && disabledReason ? (
      <span id={reasonId} className="sr-only">
        {disabledReason}
      </span>
    ) : null;
  const describedBy =
    disabled && disabledReason
      ? reasonId
      : (rest as { "aria-describedby"?: string })["aria-describedby"];
  const stateProps = disabled
    ? {
        "aria-disabled": true as const,
        "aria-describedby": describedBy,
        onClick: (event: MouseEvent<HTMLElement>) => event.preventDefault(),
      }
    : { "aria-describedby": describedBy };

  if ("href" in rest && rest.href !== undefined) {
    return (
      <>
        <a
          className={classes}
          {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}
          {...stateProps}
        />
        {hint}
      </>
    );
  }
  const { type = "button", ...buttonRest } =
    rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <>
      <button type={type} className={classes} {...buttonRest} {...stateProps} />
      {hint}
    </>
  );
}
