type ApkBadgeProps = {
  href: string | null;
  top: string;
  label: string;
  describedBy?: string;
};

export function ApkBadge({ href, top, label, describedBy }: ApkBadgeProps) {
  const content = (
    <>
      <svg viewBox="0 0 24 24" className="store-badge__icon" aria-hidden="true">
        <path d="M12 3.5v11m0 0-4.5-4.5M12 14.5l4.5-4.5" />
        <path d="M4.5 15.5v2.75A2.25 2.25 0 0 0 6.75 20.5h10.5a2.25 2.25 0 0 0 2.25-2.25V15.5" />
      </svg>
      <span className="store-badge__text" aria-hidden="true">
        <span className="store-badge__top">{top}</span>
        <span className="store-badge__name">Android</span>
      </span>
    </>
  );
  return href ? (
    <a href={href} className="store-badge store-badge--apk" aria-label={label} download>
      {content}
    </a>
  ) : (
    <span
      className="store-badge store-badge--apk"
      role="link"
      aria-disabled="true"
      aria-label={label}
      aria-describedby={describedBy}
    >
      {content}
    </span>
  );
}

type AppStoreBadgeProps = {
  href: string;
  src: string;
  alt: string;
};

export function AppStoreBadge({ href, src, alt }: AppStoreBadgeProps) {
  return (
    <a href={href} className="store-badge store-badge--apple" rel="noopener">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} width={144} height={48} />
    </a>
  );
}
