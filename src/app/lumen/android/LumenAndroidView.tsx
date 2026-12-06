"use client";

import {
  useEffect,
  useState,
  useSyncExternalStore,
  type CSSProperties,
} from "react";
import { CopyTerminal } from "@/components/CopyTerminal";
import {
  LOCALE_EVENT,
  localeHtmlLang,
  resolveLocale,
  type Locale,
} from "@/lib/i18n/locale";
import { fill, lumenAndroidMessages } from "@/lib/i18n/lumenAndroid";
import {
  LUMEN_APP_STORE_URL,
  LUMEN_PRIVACY_URL,
  formatMegabytes,
  formatReleaseDate,
  lumenAssets,
  lumenPublished,
  lumenRelease,
  lumenScreenUrl,
  type LumenScreenKey,
} from "@/lib/lumen";
import { InstallGuide } from "./InstallGuide";
import { detectDevice, type Device } from "./device";

type LumenAndroidViewProps = {
  qr: { size: number; d: string };
};

const SCREENS: LumenScreenKey[] = ["home", "day", "meds", "clinical"];

const subscribeLocale = (onChange: () => void) => {
  window.addEventListener(LOCALE_EVENT, onChange);
  return () => window.removeEventListener(LOCALE_EVENT, onChange);
};

const subscribeNothing = () => () => {};

function AppStoreBadge({ alt, locale }: { alt: string; locale: Locale }) {
  return (
    <a href={LUMEN_APP_STORE_URL} className="lumen-store__badge" rel="noopener">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={lumenAssets.appStoreBadge[locale]}
        alt={alt}
        width={144}
        height={48}
      />
    </a>
  );
}

function ApkBadge({
  top,
  label,
  published,
}: {
  top: string;
  label: string;
  published: boolean;
}) {
  const content = (
    <>
      <svg viewBox="0 0 24 24" className="lumen-apk__icon" aria-hidden="true">
        <path d="M12 3.5v11m0 0-4.5-4.5M12 14.5l4.5-4.5" />
        <path d="M4.5 15.5v2.75A2.25 2.25 0 0 0 6.75 20.5h10.5a2.25 2.25 0 0 0 2.25-2.25V15.5" />
      </svg>
      <span className="lumen-apk__text" aria-hidden="true">
        <span className="lumen-apk__top">{top}</span>
        <span className="lumen-apk__name">Android</span>
      </span>
    </>
  );
  return published ? (
    <a
      href={lumenRelease.apkUrl}
      className="lumen-apk"
      aria-label={label}
      download
    >
      {content}
    </a>
  ) : (
    <span
      className="lumen-apk"
      role="link"
      aria-disabled="true"
      aria-label={label}
      aria-describedby="lumen-soon"
    >
      {content}
    </span>
  );
}

export function LumenAndroidView({ qr }: LumenAndroidViewProps) {
  const locale = useSyncExternalStore<Locale>(
    subscribeLocale,
    resolveLocale,
    () => "pt"
  );
  const interactive = useSyncExternalStore(
    subscribeNothing,
    () => true,
    () => false
  );
  const [device, setDevice] = useState<Device | null>(null);

  const t = lumenAndroidMessages[locale];
  const release = lumenRelease;
  const sizeLabel =
    release.sizeBytes > 0 ? formatMegabytes(release.sizeBytes, locale) : "";
  const versionLabel = lumenPublished
    ? fill(t.hero.version, {
        version: release.version,
        date: formatReleaseDate(release.releasedAt, locale),
      })
    : fill(t.hero.pendingVersion, { version: release.version });
  const screens = SCREENS.flatMap((key) => {
    const src = lumenScreenUrl(key);
    return src ? [{ key, src }] : [];
  });

  useEffect(() => {
    let alive = true;
    detectDevice().then((found) => {
      if (alive) setDevice(found);
    });
    return () => {
      alive = false;
    };
  }, []);

  const kind = device?.kind ?? null;

  const apkLabel = lumenPublished
    ? `${t.hero.download} (${sizeLabel})`
    : `${t.hero.download}, ${t.hero.soon.toLowerCase()}`;

  return (
    <div className="lumen" lang={localeHtmlLang[locale]}>
      <section className="lumen-hero" aria-labelledby="lumen-title">
        <div className="lumen-hero__banner">
          <picture>
            <source media="(min-width: 900px)" srcSet={lumenAssets.banner} />
            <img
              src={lumenAssets.bannerSmall}
              alt={t.hero.bannerAlt}
              width={2400}
              height={1350}
              fetchPriority="high"
              decoding="async"
            />
          </picture>
        </div>
        <div className="lumen-wrap lumen-hero__content">
          <div className="lumen-hero__intro">
            <h1 id="lumen-title" className="lumen-hero__title">
              <span className="lumen-hero__name">Lumen</span>
            </h1>
            <p className="lumen-lead lumen-hero__lead">{t.hero.lead}</p>
            <p className="lumen-badge mt-5">{versionLabel}</p>
          </div>

          <div className="lumen-hero__side">
            {kind === "ios" ? (
              <div className="lumen-card mt-7 max-w-[30rem]">
                <p className="lumen-h3">{t.ios.title}</p>
                <p className="lumen-body mt-2">{t.ios.body}</p>
                <div className="mt-5">
                  {LUMEN_APP_STORE_URL ? (
                    <AppStoreBadge alt={t.ios.cta} locale={locale} />
                  ) : (
                    <p className="lumen-body lumen-muted">{t.ios.noLink}</p>
                  )}
                </div>
                <a href="#instalar" className="lumen-link mt-3 inline-flex">
                  {t.ios.androidAnyway}
                </a>
              </div>
            ) : (
              <div className="lumen-hero__actions">
                <div>
                  <div className="lumen-badges">
                    <ApkBadge
                      top={lumenPublished ? t.hero.apkTop : t.hero.apkTopSoon}
                      label={apkLabel}
                      published={lumenPublished}
                    />
                    {LUMEN_APP_STORE_URL ? (
                      <AppStoreBadge alt={t.ios.cta} locale={locale} />
                    ) : null}
                  </div>
                  <p
                    id="lumen-soon"
                    className="lumen-body lumen-muted mt-4 max-w-[44ch]"
                  >
                    {lumenPublished
                      ? `${sizeLabel} · ${t.hero.requirement}`
                      : `${t.hero.soonNote} ${t.hero.requirement}`}
                  </p>
                </div>
                {kind !== "android" ? (
                  <div className="lumen-qr">
                    <svg
                      viewBox={`0 0 ${qr.size} ${qr.size}`}
                      className="lumen-qr__code"
                      role="img"
                      aria-label={t.desktop.qrAlt}
                      shapeRendering="crispEdges"
                    >
                      <rect
                        width={qr.size}
                        height={qr.size}
                        className="lumen-qr__bg"
                      />
                      <path d={qr.d} className="lumen-qr__fg" />
                    </svg>
                    <div className="min-w-0">
                      <p className="lumen-h3">{t.desktop.title}</p>
                      <p className="lumen-body mt-1 max-w-[24ch]">
                        {t.desktop.body}
                      </p>
                    </div>
                  </div>
                ) : null}
              </div>
            )}
          </div>
        </div>
      </section>

      {screens.length ? (
        <section className="lumen-section" aria-labelledby="lumen-screens">
          <div className="lumen-wrap">
            <h2 id="lumen-screens" className="lumen-title">
              {t.screens.title}
            </h2>
            <ul className="lumen-screens mt-8">
              {screens.map(({ key, src }) => (
                <li key={key}>
                  <figure className="lumen-phone">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={src}
                      alt={fill(t.screens.alt, {
                        screen: t.screens.labels[key],
                      })}
                      loading="lazy"
                      decoding="async"
                    />
                  </figure>
                  <p className="label-caps lumen-muted mt-3 text-center">
                    {t.screens.labels[key]}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <section
        id="instalar"
        className="lumen-section"
        aria-labelledby="lumen-install"
      >
        <div className="lumen-wrap">
          <h2 id="lumen-install" className="lumen-title">
            {t.install.title}
          </h2>
          <p className="lumen-lead mt-4 max-w-[60ch]">{t.install.lead}</p>
          <div className="mt-8">
            <InstallGuide
              t={t.install}
              locale={locale}
              interactive={interactive}
              detected={device?.kind === "android" ? device.brand : null}
            />
          </div>
        </div>
      </section>

      <section
        id="atualizar"
        className="lumen-section"
        aria-labelledby="lumen-update"
      >
        <div className="lumen-wrap">
          <h2 id="lumen-update" className="lumen-title">
            {t.update.title}
          </h2>
          <div className="lumen-card mt-8">
            <p className="lumen-lead">{t.update.lead}</p>
            <ol className="lumen-steps mt-6">
              {t.update.steps.map((step, i) => (
                <li key={step} className="lumen-step">
                  <span className="lumen-step__num" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p>{step}</p>
                </li>
              ))}
            </ol>
            <p className="lumen-body lumen-muted mt-6">{t.update.footnote}</p>
            <p className="lumen-body mt-4">
              {t.update.conflict}{" "}
              <a href="#problemas" className="lumen-link">
                {t.update.conflictLink}
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      <section
        id="problemas"
        className="lumen-section"
        aria-labelledby="lumen-problems"
      >
        <div className="lumen-wrap">
          <h2 id="lumen-problems" className="lumen-title">
            {t.problems.title}
          </h2>
          <div className="mt-8 space-y-3">
            {t.problems.items.map((item) => (
              <details key={item.q} className="lumen-faq">
                <summary>{item.q}</summary>
                <p className="lumen-body">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section
        id="verificar"
        className="lumen-section"
        aria-labelledby="lumen-verify"
      >
        <div className="lumen-wrap">
          <h2 id="lumen-verify" className="lumen-title">
            {t.verify.title}
          </h2>
          <div className="lumen-card mt-8">
            <p className="lumen-body max-w-[60ch]">{t.verify.lead}</p>
            {lumenPublished ? (
              <>
                <p className="label-caps lumen-muted mt-6">
                  {fill(t.verify.hashLabel, { version: release.version })}
                </p>
                <div className="lumen-terminal mt-2">
                  <CopyTerminal command={release.sha256} />
                </div>
              </>
            ) : (
              <p className="lumen-body lumen-muted mt-6">{t.verify.pending}</p>
            )}
            <p className="lumen-body mt-6">{t.verify.commandLead}</p>
            <p className="label-caps lumen-muted mt-4">{t.verify.linux}</p>
            <div className="lumen-terminal mt-2">
              <CopyTerminal command="sha256sum lumen-*.apk" />
            </div>
            <p className="label-caps lumen-muted mt-4">{t.verify.mac}</p>
            <div className="lumen-terminal mt-2">
              <CopyTerminal command="shasum -a 256 lumen-*.apk" />
            </div>
          </div>
        </div>
      </section>

      {release.notes[locale].length ? (
        <section className="lumen-section" aria-labelledby="lumen-notes">
          <div className="lumen-wrap">
            <h2 id="lumen-notes" className="lumen-title">
              {fill(t.notes.title, { version: release.version })}
            </h2>
            <ul className="lumen-card mt-8 space-y-2">
              {release.notes[locale].map((note) => (
                <li key={note} className="lumen-body flex gap-3">
                  <span className="lumen-dot" aria-hidden="true" />
                  {note}
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <footer className="lumen-section lumen-foot">
        <div className="lumen-wrap">
          <div className="flex items-center gap-3">
            <span
              className="lumen-icon"
              aria-hidden="true"
              style={
                {
                  "--lumen-icon": `url(${lumenAssets.icon})`,
                  "--lumen-icon-night": `url(${lumenAssets.iconNight})`,
                } as CSSProperties
              }
            />
            <p className="lumen-body font-semibold">{t.footer.madeBy}</p>
          </div>
          {LUMEN_PRIVACY_URL ? (
            <a
              href={LUMEN_PRIVACY_URL}
              className="lumen-link mt-3 inline-flex"
              rel="noopener"
            >
              {t.footer.privacy}
            </a>
          ) : null}
          <p className="lumen-body lumen-muted mt-4 max-w-[60ch]">
            {t.footer.notMedical}
          </p>
        </div>
      </footer>
    </div>
  );
}
