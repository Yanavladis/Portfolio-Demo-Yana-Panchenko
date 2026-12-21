import type { ReactNode } from "react";
import { Button } from "../Button";
import { Words } from "../../lib/animations/Words";

export type ServiceItem = {
  /** Назва послуги. */
  title: string;
  /** Короткий опис. */
  text: string;
  /** Іконка послуги (SVG, колір береться з `currentColor`). */
  icon: ReactNode;
};

export type ToolItem = {
  /** Назва інструмента. */
  name: string;
  /** Іконка інструмента (SVG, колір береться з `currentColor`). */
  icon: ReactNode;
};

export type ServicesSectionProps = {
  /** Заголовок лівої частини («Послуги»). */
  servicesTitle: string;
  /** Заголовок правої частини («Інструменти»). */
  toolsTitle: string;
  /** Шість послуг. */
  services: ServiceItem[];
  /** Інструменти. */
  tools: ToolItem[];
  /** Назва сертифіката. */
  certificateTitle: string;
  /** Де отримано сертифікат, наприклад «Курси UX/UI Дизайн від GoIT». */
  certificateText: string;
  /** Підпис кнопки. */
  certificateButton: string;
  /** Посилання на сертифікат. */
  certificateHref: string;
};

function Arrow() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="ml-2 size-6"
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

function CertificateIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="size-7"
    >
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <path d="M14 2v6h6" />
      <circle cx="12" cy="15" r="3" />
    </svg>
  );
}

/** Заголовок частини блоку з градієнтною лінією внизу. */
function PartTitle({ id, children }: { id: string; children: string }) {
  return (
    <h2
      id={id}
      data-reveal="words line"
      className="mb-6 rule-b pb-3 text-lead font-bold max-md:text-label/5 xl:mb-10"
    >
      <Words text={children} />
    </h2>
  );
}

/**
 * Блок «Послуги та інструменти»: ліворуч шість послуг, праворуч інструменти й сертифікат.
 * Десктоп: дві рівні частини по 6 колонок з 12. Планшет: частини одна під одною, послуги у дві колонки.
 * Мобільний: все в одну колонку, інструменти у дві.
 */
export function ServicesSection({
  servicesTitle,
  toolsTitle,
  services,
  tools,
  certificateTitle,
  certificateText,
  certificateButton,
  certificateHref,
}: ServicesSectionProps) {
  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="relative z-3 mx-4 mt-sections rounded-card p-4 max-md:px-3 md:max-xl:mx-tablet-margin md:max-xl:px-card-pad md:max-xl:py-section xl:mx-auto xl:max-w-content xl:px-card-pad xl:py-section"
    >
      <div className="grid grid-cols-1 gap-10 xl:grid-cols-12 xl:items-stretch xl:gap-x-gutter">
        <div className="flex flex-col xl:col-span-6">
          <PartTitle id="services-title">{servicesTitle}</PartTitle>
          <ul
            data-reveal-group=""
            className="grid flex-1 grid-cols-1 gap-8 md:grid-cols-2 md:gap-x-gutter xl:content-between xl:gap-y-10"
          >
            {services.map((item) => (
              <li
                key={item.title}
                data-reveal="item"
                className="flex items-start gap-4"
              >
                <span
                  aria-hidden="true"
                  className="size-service-icon shrink-0 text-ink-muted max-md:size-12"
                >
                  {item.icon}
                </span>
                <div>
                  <h3 className="mb-2 text-body font-bold">{item.title}</h3>
                  <p className="text-caption">{item.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col xl:col-span-6">
          <PartTitle id="tools-title">{toolsTitle}</PartTitle>
          <ul
            aria-labelledby="tools-title"
            data-reveal-group=""
            className="grid flex-1 grid-cols-2 content-between gap-x-4 gap-y-6 rounded-card bg-surface/45 p-4 md:p-8"
          >
            {tools.map((tool) => (
              <li
                key={tool.name}
                data-reveal="item"
                className="flex min-w-0 items-center gap-3 max-md:gap-2"
              >
                <span
                  aria-hidden="true"
                  className="box-border flex size-12 shrink-0 items-center justify-center border-2 border-ink-muted text-ink-muted max-md:size-10"
                >
                  {tool.icon}
                </span>
                <span className="min-w-0 text-body font-bold max-md:text-caption">
                  {tool.name}
                </span>
              </li>
            ))}
          </ul>
          <div
            data-reveal="fade"
            className="mt-6 grid grid-cols-icon-text items-start gap-x-4 rounded-card bg-accent p-4 md:gap-x-6 md:p-8"
          >
            <span
              aria-hidden="true"
              className="flex size-14 shrink-0 items-center justify-center rounded-control bg-ink text-surface md:row-span-3"
            >
              <CertificateIcon />
            </span>
            <h3 className="self-center text-body font-bold md:mb-2 md:self-start">
              {certificateTitle}
            </h3>
            <p className="col-span-2 mt-4 mb-4 text-label font-medium md:col-span-1 md:col-start-2 md:mt-0">
              {certificateText}
            </p>
            <Button
              href={certificateHref}
              size="md"
              target="_blank"
              rel="noopener noreferrer"
              className="col-span-2 justify-self-start max-md:px-3 max-md:text-caption md:col-span-1 md:col-start-2"
            >
              {certificateButton}
              <Arrow />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
