"use client";

import { useEffect, useState, useSyncExternalStore, type CSSProperties } from "react";
import { ChamberLink } from "@/components/ChamberLink";
import { CopyTerminal } from "@/components/CopyTerminal";
import { useLocale } from "@/components/LocaleProvider";
import { DarkRoomLogo } from "@/components/logos/DarkRoomLogo";
import { localeHtmlLang, type Locale } from "@/lib/i18n/locale";
import { limboosAndroidMessages } from "@/lib/i18n/limboosAndroid";
import {
  LIMBOOS_APP_STORE_URL,
  LIMBOOS_SIGNING_CERT_SHA256,
  limboosAppStoreLive,
  limboosAssets,
  limboosLinks,
  limboosPublished,
  limboosRelease,
} from "@/lib/limboos";
import { fill, formatMegabytes, formatReleaseDate } from "@/lib/release";
import { InstallGuide } from "./InstallGuide";
import { detectDevice, type Device } from "./device";

type LimboosAndroidViewProps = {
  qr: { size: number; d: string };
};

const subscribeNothing = () => () => {};

function AppStoreBadge({ alt, locale }: { alt: string; locale: Locale }) {
  return (
    <a href={LIMBOOS_APP_STORE_URL} className="limbo-store__badge" rel="noopener">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={limboosAssets.appStoreBadge[locale]} alt={alt} width={144} height={48} />
    </a>
  );
}

function ApkBadge({ top, label, published }: { top: string; label: string; published: boolean }) {
  const content = (
    <>
      <svg viewBox="0 0 24 24" className="limbo-apk__icon" aria-hidden="true">
        <path d="M12 3.5v11m0 0-4.5-4.5M12 14.5l4.5-4.5" />
        <path d="M4.5 15.5v4.75h15V15.5" />
      </svg>
      <span className="limbo-apk__text" aria-hidden="true">
        <span className="limbo-apk__top">{top}</span>
        <span className="limbo-apk__name">Android</span>
      </span>
    </>
  );
  return published ? (
    <a href={limboosRelease.apkUrl} className="limbo-apk" aria-label={label} download>
      {content}
    </a>
  ) : (
    <span
      className="limbo-apk"
      role="link"
      aria-disabled="true"
      aria-label={label}
      aria-describedby="limbo-soon"
    >
      {content}
    </span>
  );
}

export function LimboosAndroidView({ qr }: LimboosAndroidViewProps) {
  const { locale } = useLocale();
  const interactive = useSyncExternalStore(
    subscribeNothing,
    () => true,
    () => false
  );
  const [device, setDevice] = useState<Device | null>(null);

  const t = limboosAndroidMessages[locale];
  const release = limboosRelease;
  const published = limboosPublished;
  const vars = { minAndroid: release.minAndroid, version: release.version };
  const sizeLabel = release.sizeBytes > 0 ? formatMegabytes(release.sizeBytes, locale) : "";
  const requirement = fill(t.hero.requirement, vars);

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

  const apkLabel = published
    ? `${t.hero.download} (${sizeLabel})`
    : `${t.hero.download}, ${t.hero.soon.toLowerCase()}`;

  const spec: { key: string; label: string; value: string; version?: boolean }[] = [
    { key: "version", label: t.spec.version, value: release.version, version: true },
    { key: "build", label: t.spec.build, value: String(release.build) },
    {
      key: "date",
      label: t.spec.date,
      value: published && release.releasedAt ? formatReleaseDate(release.releasedAt, locale) : t.spec.waiting,
    },
    { key: "size", label: t.spec.size, value: sizeLabel || t.spec.waiting },
    { key: "android", label: t.spec.android, value: `${release.minAndroid}+` },
  ];

  return (
    <div className="limbo" lang={localeHtmlLang[locale]}>
      <section className="limbo-hero" aria-labelledby="limbo-title">
        <div className="limbo-wrap">
          <figure className="limbo-banner">
            <picture>
              <source media="(min-width: 900px)" srcSet={limboosAssets.banner} />
              <img
                src={limboosAssets.bannerSmall}
                alt={t.hero.bannerAlt}
                width={2400}
                height={1350}
                fetchPriority="high"
                decoding="async"
              />
            </picture>
          </figure>

          <ChamberLink href="/dark-room" className="limbo-studio clear-dark-room" aria-label={t.studio}>
            <DarkRoomLogo />
          </ChamberLink>

          <div className="limbo-hero__grid">
            <div className="min-w-0">
              <div className="limbo-tape">
                <span>DR-001</span>
                <span className="flex items-center gap-2">
                  {t.hero.kind}
                  <span className={`led ${published ? "led-olive" : "led-yellow"}`} aria-hidden="true" />
                </span>
              </div>
              <div className="limbo-hero__name">
                <span
                  className="limbo-icon"
                  aria-hidden="true"
                  style={{ "--limbo-icon": `url(${limboosAssets.icon})` } as CSSProperties}
                />
                <h1 id="limbo-title" className="limbo-title-xl">
                  LimboOS
                </h1>
              </div>
              <p className="limbo-lead mt-5 max-w-[42ch]">{t.hero.lead}</p>

              <div className="limbo-term mt-8">
                <div className="limbo-term__head">
                  <span>{t.spec.title}</span>
                  <span className="flex items-center gap-2">
                    <span className={`led ${published ? "led-olive" : "led-yellow"}`} aria-hidden="true" />
                    {published ? t.hero.published : t.hero.pending}
                  </span>
                </div>
                <dl className="limbo-term__rows">
                  {spec.map((row) => (
                    <div key={row.key}>
                      <dt>{row.label}</dt>
                      <dd className={row.version ? "limbo-term__version" : undefined}>
                        {row.value}
                        {row.key === "android" ? (
                          <span className="limbo-term__cursor" aria-hidden="true" />
                        ) : null}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            <div className="limbo-hero__side">
              {kind === "ios" ? (
                <div className="limbo-card">
                  <p className="limbo-h3">{t.ios.title}</p>
                  <p className="limbo-body mt-2">{t.ios.body}</p>
                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    {limboosAppStoreLive ? <AppStoreBadge alt={t.ios.cta} locale={locale} /> : null}
                    <a href={limboosLinks.web} className="btn-tactical" rel="noopener">
                      {t.ios.web}
                    </a>
                  </div>
                  <a href="#instalar" className="limbo-link mt-3 inline-flex">
                    {t.ios.androidAnyway}
                  </a>
                </div>
              ) : (
                <div className="limbo-hero__actions">
                  <div>
                    <div className="limbo-badges">
                      <ApkBadge
                        top={published ? t.hero.apkTop : t.hero.apkTopSoon}
                        label={apkLabel}
                        published={published}
                      />
                      {limboosAppStoreLive ? <AppStoreBadge alt={t.ios.cta} locale={locale} /> : null}
                    </div>
                    <p id="limbo-soon" className="limbo-body limbo-muted mt-4 max-w-[44ch]">
                      {published ? `${sizeLabel} · ${requirement}` : `${t.hero.soonNote} ${requirement}`}
                    </p>
                  </div>
                  {kind !== "android" ? (
                    <div className="limbo-qr">
                      <svg
                        viewBox={`0 0 ${qr.size} ${qr.size}`}
                        className="limbo-qr__code"
                        role="img"
                        aria-label={t.desktop.qrAlt}
                        shapeRendering="crispEdges"
                      >
                        <rect width={qr.size} height={qr.size} className="limbo-qr__bg" />
                        <path d={qr.d} className="limbo-qr__fg" />
                      </svg>
                      <div className="min-w-0">
                        <p className="limbo-h3">{t.desktop.title}</p>
                        <p className="limbo-body mt-1 max-w-[26ch]">{t.desktop.body}</p>
                      </div>
                    </div>
                  ) : null}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section id="instalar" className="limbo-section" aria-labelledby="limbo-install">
        <div className="limbo-wrap">
          <h2 id="limbo-install" className="section-title dr-rule">
            {t.install.title}
          </h2>
          <p className="limbo-lead mt-5 max-w-[60ch]">{t.install.lead}</p>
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

      <section id="atualizar" className="limbo-section" aria-labelledby="limbo-update">
        <div className="limbo-wrap">
          <h2 id="limbo-update" className="section-title dr-rule">
            {t.update.title}
          </h2>
          <div className="limbo-card mt-8">
            <p className="limbo-lead">{t.update.lead}</p>
            <ol className="limbo-steps mt-6">
              {t.update.steps.map((step, i) => (
                <li key={step} className="limbo-step">
                  <span className="limbo-step__num" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p>{step}</p>
                </li>
              ))}
            </ol>
            <p className="limbo-body limbo-muted mt-6">{t.update.footnote}</p>
            <p className="limbo-body mt-4">
              {t.update.conflict}{" "}
              <a href="#problemas" className="limbo-link">
                {t.update.conflictLink}
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      <section id="problemas" className="limbo-section" aria-labelledby="limbo-problems">
        <div className="limbo-wrap">
          <h2 id="limbo-problems" className="section-title dr-rule">
            {t.problems.title}
          </h2>
          <div className="mt-8 space-y-3">
            {t.problems.items.map((item) => (
              <details key={item.q} className="limbo-faq">
                <summary>{item.q}</summary>
                <p className="limbo-body">{fill(item.a, vars)}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="verificar" className="limbo-section" aria-labelledby="limbo-verify">
        <div className="limbo-wrap">
          <h2 id="limbo-verify" className="section-title dr-rule">
            {t.verify.title}
          </h2>
          <div className="limbo-card mt-8">
            <p className="limbo-body max-w-[60ch]">{t.verify.lead}</p>
            {published ? (
              <>
                <p className="label-caps limbo-muted mt-6">{fill(t.verify.hashLabel, vars)}</p>
                <div className="limbo-terminal mt-2">
                  <CopyTerminal command={release.sha256} />
                </div>
              </>
            ) : (
              <p className="limbo-body limbo-muted mt-6">{t.verify.pending}</p>
            )}
            {LIMBOOS_SIGNING_CERT_SHA256 ? (
              <>
                <p className="label-caps limbo-muted mt-6">{t.verify.certLabel}</p>
                <div className="limbo-terminal mt-2">
                  <CopyTerminal command={LIMBOOS_SIGNING_CERT_SHA256} />
                </div>
              </>
            ) : null}
            <p className="limbo-body mt-6">{t.verify.commandLead}</p>
            <p className="label-caps limbo-muted mt-4">{t.verify.linux}</p>
            <div className="limbo-terminal mt-2">
              <CopyTerminal command="sha256sum limboos-*.apk" />
            </div>
            <p className="label-caps limbo-muted mt-4">{t.verify.mac}</p>
            <div className="limbo-terminal mt-2">
              <CopyTerminal command="shasum -a 256 limboos-*.apk" />
            </div>
          </div>
        </div>
      </section>

      {release.notes[locale].length ? (
        <section className="limbo-section" aria-labelledby="limbo-notes">
          <div className="limbo-wrap">
            <h2 id="limbo-notes" className="section-title dr-rule">
              {fill(t.notes.title, vars)}
            </h2>
            <ul className="limbo-card mt-8 space-y-2">
              {release.notes[locale].map((note) => (
                <li key={note} className="limbo-body flex gap-3">
                  <span className="limbo-dot" aria-hidden="true" />
                  {note}
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <footer className="limbo-section limbo-foot">
        <div className="limbo-wrap">
          <div className="flex items-center gap-3">
            <span
              className="limbo-icon limbo-icon--sm"
              aria-hidden="true"
              style={{ "--limbo-icon": `url(${limboosAssets.icon})` } as CSSProperties}
            />
            <p className="limbo-body font-semibold">{t.footer.madeBy}</p>
          </div>
          <nav aria-label={t.footer.linksLabel} className="mt-5">
            <ul className="flex flex-wrap gap-2">
              {[
                { href: limboosLinks.privacy, label: t.footer.privacy },
                { href: limboosLinks.terms, label: t.footer.terms },
                { href: limboosLinks.support, label: t.footer.support },
                { href: limboosLinks.web, label: t.footer.web },
              ].map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="btn-tactical min-h-11! px-3.5! py-2!" rel="noopener">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </footer>
    </div>
  );
}
