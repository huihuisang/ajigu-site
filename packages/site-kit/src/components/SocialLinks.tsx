import { socialProfiles } from "./social-profiles.mjs";

export function SocialLinks({ locale, expanded = false }: { locale: string; expanded?: boolean }) {
  return (
    <div className={expanded ? "social-links social-expanded" : "social-links"}>
      {socialProfiles(locale).map(({ href, label, size, path }) => (
        <a
          key={href}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          title={label}
        >
          <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d={path} />
          </svg>
          {expanded && label}
        </a>
      ))}
    </div>
  );
}
