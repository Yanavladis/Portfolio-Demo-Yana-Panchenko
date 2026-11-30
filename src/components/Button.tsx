import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";

const base = [
  "inline-flex items-center justify-center gap-3 whitespace-nowrap",
  "rounded-control font-semibold uppercase",
  "transition-colors duration-600 ease-out",
  "focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-ink",
  "disabled:pointer-events-none aria-disabled:pointer-events-none",
].join(" ");

const variants = {
  primary: [
    "bg-ink text-surface",
    "hover:bg-accent hover:text-ink hover:inset-ring-1 hover:inset-ring-ink",
    "active:bg-ink active:text-surface active:inset-ring-0 active:duration-0",
    "disabled:bg-ink/20 disabled:text-ink/50 disabled:inset-ring-0",
    "aria-disabled:bg-ink/20 aria-disabled:text-ink/50 aria-disabled:inset-ring-0",
  ].join(" "),
  secondary: [
    "border-2 border-ink-muted bg-transparent text-ink",
    "hover:border-ink hover:bg-accent",
    "active:bg-transparent active:duration-0",
    "disabled:border-ink/30 disabled:bg-transparent disabled:text-ink/50",
    "aria-disabled:border-ink/30 aria-disabled:bg-transparent aria-disabled:text-ink/50",
  ].join(" "),
} as const;

const sizes = {
  md: "px-4 py-3 text-body",
  lg: "p-6 text-lead",
} as const;

type CommonProps = {
  /** Вигляд кнопки: `primary` (заливка ink) або `secondary` (без заливки, з рамкою). */
  variant?: keyof typeof variants;
  /** Розмір: `md` для щільних місць, `lg` для головних дій (за макетом Figma). */
  size?: keyof typeof sizes;
};

type ButtonAsButton = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };
type ButtonAsLink = CommonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

/**
 * Кнопка сайту. Якщо передано `href`, рендериться посилання, інакше `<button>`.
 * Стани hover, focus, pressed і disabled задано в самому компоненті токенами.
 */
export function Button(props: ButtonProps) {
  const { variant = "primary", size = "lg", className = "", ...rest } = props;
  const classes =
    `${base} ${variants[variant]} ${sizes[size]} ${className}`.trim();

  if ("href" in rest && rest.href !== undefined) {
    return (
      <a
        className={classes}
        {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}
      />
    );
  }
  const { type = "button", ...buttonRest } =
    rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return <button type={type} className={classes} {...buttonRest} />;
}
