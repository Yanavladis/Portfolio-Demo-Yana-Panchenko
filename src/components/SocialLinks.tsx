export type SocialNetwork = "linkedin" | "instagram" | "behance";

export type SocialLink = {
  /** Яка мережа: від цього залежить іконка й підпис для скрінрідерів. */
  network: SocialNetwork;
  /** Адреса профілю. */
  href: string;
};

export type SocialLinksProps = {
  /** Які мережі показати й куди вони ведуть. */
  links?: SocialLink[];
};

const defaultLinks: SocialLink[] = [
  {
    network: "linkedin",
    href: "https://www.linkedin.com/in/yana-panchenko-designer",
  },
  {
    network: "instagram",
    href: "https://www.instagram.com/design_yanavladis",
  },
  { network: "behance", href: "https://www.behance.net/yanapanchenko2" },
];

const labels: Record<SocialNetwork, string> = {
  linkedin: "LinkedIn",
  instagram: "Instagram",
  behance: "Behance",
};

function Icon({ network }: { network: SocialNetwork }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  } as const;
  if (network === "linkedin") {
    return (
      <svg viewBox="1 1 22 22" aria-hidden="true" className="size-full">
        <rect
          x="2"
          y="2"
          width="20"
          height="20"
          rx="4"
          strokeWidth="2"
          {...common}
        />
        <path
          d="M7 10v7M7 7v.01M11 17v-7M11 13a3 3 0 0 1 6 0v4"
          strokeWidth="2"
          {...common}
        />
      </svg>
    );
  }
  if (network === "instagram") {
    return (
      <svg viewBox="1 1 22 22" aria-hidden="true" className="size-full">
        <rect
          x="2"
          y="2"
          width="20"
          height="20"
          rx="6"
          strokeWidth="2"
          {...common}
        />
        <circle cx="12" cy="12" r="4.5" strokeWidth="2" {...common} />
        <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 28 28" aria-hidden="true" className="size-full">
      <rect
        x="1.5"
        y="1.5"
        width="25"
        height="25"
        rx="6.5"
        strokeWidth="3"
        {...common}
      />
      <path
        d="M6 9v10M6 9h4a2.5 2.5 0 0 1 0 5H6M6 14h5a2.5 2.5 0 0 1 0 5H6M16 16h6a3 3 0 1 0-.88 2.12M18 10h3"
        strokeWidth="2"
        {...common}
      />
    </svg>
  );
}

/**
 * Ряд іконок соцмереж з лінією, що зникає вправо, знизу.
 * Іконки мають колір `ink`, при наведенні стають напівпрозорими.
 */
export function SocialLinks({ links = defaultLinks }: SocialLinksProps) {
  return (
    <div className="relative">
      <ul
        aria-label="Соцмережі"
        className="flex items-center gap-2 p-2 pb-3 max-md:gap-3 max-md:pb-2 md:max-xl:pb-2"
      >
        {links.map(({ network, href }) => (
          <li key={network}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="block size-icon p-3 text-ink max-md:size-8 max-md:p-0 transition-button motion-safe:hover:scale-115 hover:opacity-60 motion-safe:active:scale-90 active:duration-150 focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-ink"
            >
              <span className="block size-full md:max-xl:scale-115">
                <Icon network={network} />
              </span>
              <span className="sr-only">{labels[network]}</span>
            </a>
          </li>
        ))}
      </ul>
      <span
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-px bg-linear-to-r from-ink via-ink to-ink/0"
      />
    </div>
  );
}
