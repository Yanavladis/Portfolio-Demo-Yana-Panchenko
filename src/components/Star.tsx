import { useId } from "react";

type StarProps = {
  /** Розмір і відступи через className. */
  className?: string;
  /** Залити градієнтом Gradient_H1 (від акцентного до чорнильного зліва направо) замість суцільного акцентного. */
  gradient?: boolean;
};

/** Зірка з логотипа шапки. За замовчуванням акцентного кольору, з `gradient` заливається градієнтом Gradient_H1. */
export function Star({ className = "", gradient = false }: StarProps) {
  const id = useId();
  return (
    <svg
      viewBox="0 0 47 49"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {gradient && (
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" style={{ stopColor: "var(--color-accent)" }} />
            <stop offset="1" style={{ stopColor: "var(--color-ink)" }} />
          </linearGradient>
        </defs>
      )}
      <path
        className={gradient ? undefined : "fill-accent"}
        fill={gradient ? `url(#${id})` : undefined}
        d="M22.4083 3.02777C23.5572 -1.54431 30.2877 -0.711646 30.2877 4.00255V17.3735L41.6537 14.2219C46.1189 12.9838 48.7644 19.0599 44.8159 21.485L33.2418 28.5936L39.8551 36.9808C42.6642 40.5435 38.3108 45.2914 34.5185 42.801L25.5612 36.9191L12.9035 47.5094C9.64706 50.234 4.9487 46.6769 6.68756 42.8034L13.0665 28.5936L1.40907 18.5164C-1.91139 15.646 1.14575 10.2966 5.30431 11.7004L19.0622 16.3447L22.4083 3.02777Z"
      />
    </svg>
  );
}
