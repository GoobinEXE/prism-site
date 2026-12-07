"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import type { Locale } from "@/lib/i18n/locale";
import {
  LIMBOOS_BRANDS,
  type LimboosAndroidMessages,
  type LimboosBrand,
  type LimboosStep,
} from "@/lib/i18n/limboosAndroid";
import { limboosTutorialImageUrl } from "@/lib/limboos";

type InstallGuideProps = {
  t: LimboosAndroidMessages["install"];
  locale: Locale;
  interactive: boolean;
  detected: LimboosBrand | null;
};

function stepsFor(t: LimboosAndroidMessages["install"], brand: LimboosBrand): LimboosStep[] {
  const guide = t.brands[brand];
  const s = t.steps;
  return [
    ...(guide.before ?? []),
    { id: "download", text: s.download },
    { id: "open", text: guide.open ?? s.open },
    { id: "allow", text: s.allow },
    { id: "install", text: s.install },
    ...(guide.afterInstall ?? []),
    { id: "protect", text: s.protect },
    { id: "done", text: s.done },
  ];
}

function BrandPanel({
  t,
  brand,
  locale,
}: {
  t: LimboosAndroidMessages["install"];
  brand: LimboosBrand;
  locale: Locale;
}) {
  const guide = t.brands[brand];
  return (
    <>
      <p className="limbo-body max-w-[65ch]">{guide.intro}</p>
      {guide.note ? (
        <div className="limbo-note mt-5">
          <p className="limbo-note__title">
            <span className="led led-yellow" aria-hidden="true" />
            {guide.note.title}
          </p>
          <p className="limbo-body mt-1.5 max-w-[65ch]">{guide.note.body}</p>
        </div>
      ) : null}
      <ol className="limbo-steps mt-6" aria-label={t.stepsLabel}>
        {stepsFor(t, brand).map((step, i) => {
          const image =
            limboosTutorialImageUrl(`${brand}-${step.id}`) ?? limboosTutorialImageUrl(step.id);
          return (
            <li key={step.id} className="limbo-step">
              <span className="limbo-step__num" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="min-w-0">
                <p>{step.text}</p>
                {image ? (
                  <figure className="limbo-phone limbo-phone--step mt-4">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={image.src} alt={image.alt[locale]} loading="lazy" decoding="async" />
                  </figure>
                ) : null}
              </div>
            </li>
          );
        })}
      </ol>
    </>
  );
}

export function InstallGuide({ t, locale, interactive, detected }: InstallGuideProps) {
  const baseId = useId();
  const [picked, setPicked] = useState<LimboosBrand | null>(null);
  const tabRefs = useRef<Partial<Record<LimboosBrand, HTMLButtonElement | null>>>({});
  const selected = picked ?? detected ?? "all";

  if (!interactive) {
    return (
      <div className="space-y-6">
        {LIMBOOS_BRANDS.map((brand) => (
          <section key={brand} className="limbo-card" aria-labelledby={`${baseId}-${brand}-h`}>
            <h3 id={`${baseId}-${brand}-h`} className="limbo-h3 mb-3">
              {t.brands[brand].label}
            </h3>
            <BrandPanel t={t} brand={brand} locale={locale} />
          </section>
        ))}
      </div>
    );
  }

  const focusTab = (brand: LimboosBrand) => {
    setPicked(brand);
    tabRefs.current[brand]?.focus();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const index = LIMBOOS_BRANDS.indexOf(selected);
    const last = LIMBOOS_BRANDS.length - 1;
    const target =
      event.key === "ArrowRight" || event.key === "ArrowDown"
        ? LIMBOOS_BRANDS[index === last ? 0 : index + 1]
        : event.key === "ArrowLeft" || event.key === "ArrowUp"
          ? LIMBOOS_BRANDS[index === 0 ? last : index - 1]
          : event.key === "Home"
            ? LIMBOOS_BRANDS[0]
            : event.key === "End"
              ? LIMBOOS_BRANDS[last]
              : null;
    if (!target) return;
    event.preventDefault();
    focusTab(target);
  };

  return (
    <div className="limbo-guide">
      <div role="tablist" aria-label={t.tabsLabel} className="limbo-tabs">
        {LIMBOOS_BRANDS.map((brand) => {
          const active = brand === selected;
          return (
            <button
              key={brand}
              ref={(node) => {
                tabRefs.current[brand] = node;
              }}
              type="button"
              role="tab"
              id={`${baseId}-${brand}-tab`}
              aria-selected={active}
              aria-controls={`${baseId}-${brand}-panel`}
              tabIndex={active ? 0 : -1}
              onClick={() => setPicked(brand)}
              onKeyDown={onKeyDown}
              className="limbo-tab"
            >
              <span>{t.brands[brand].label}</span>
              {detected === brand ? (
                <span className="limbo-tab__hint">
                  <span className="led led-olive" aria-hidden="true" />
                  {t.detected}
                </span>
              ) : null}
            </button>
          );
        })}
      </div>
      <div className="limbo-guide__panels">
        {LIMBOOS_BRANDS.map((brand) => (
          <div
            key={brand}
            role="tabpanel"
            id={`${baseId}-${brand}-panel`}
            aria-labelledby={`${baseId}-${brand}-tab`}
            hidden={brand !== selected}
            tabIndex={0}
            className="limbo-card"
          >
            {brand === selected ? <BrandPanel t={t} brand={brand} locale={locale} /> : null}
          </div>
        ))}
      </div>
    </div>
  );
}
