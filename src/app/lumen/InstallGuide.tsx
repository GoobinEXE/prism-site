"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import type { Locale } from "@/lib/i18n/locale";
import {
  LUMEN_BRANDS,
  type LumenAndroidMessages,
  type LumenBrand,
  type LumenStep,
} from "@/lib/i18n/lumenAndroid";
import { lumenTutorialImageUrl } from "@/lib/lumen";

type InstallGuideProps = {
  t: LumenAndroidMessages["install"];
  locale: Locale;
  interactive: boolean;
  detected: LumenBrand | null;
};

function stepsFor(t: LumenAndroidMessages["install"], brand: LumenBrand): LumenStep[] {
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
  t: LumenAndroidMessages["install"];
  brand: LumenBrand;
  locale: Locale;
}) {
  const guide = t.brands[brand];
  return (
    <>
      <p className="lumen-body">{guide.intro}</p>
      {guide.note ? (
        <div className="lumen-note mt-5">
          <p className="font-semibold">{guide.note.title}</p>
          <p className="mt-1">{guide.note.body}</p>
        </div>
      ) : null}
      <ol className="lumen-steps mt-6" aria-label={t.stepsLabel}>
        {stepsFor(t, brand).map((step, i) => {
          const image =
            lumenTutorialImageUrl(`${brand}-${step.id}`) ?? lumenTutorialImageUrl(step.id);
          return (
            <li key={step.id} className="lumen-step">
              <span className="lumen-step__num" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="min-w-0">
                <p>{step.text}</p>
                {image ? (
                  <figure className="lumen-phone lumen-phone--step mt-4">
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
  const [picked, setPicked] = useState<LumenBrand | null>(null);
  const tabRefs = useRef<Partial<Record<LumenBrand, HTMLButtonElement | null>>>({});
  const selected = picked ?? detected ?? "all";

  if (!interactive) {
    return (
      <div className="space-y-6">
        {LUMEN_BRANDS.map((brand) => (
          <section key={brand} className="lumen-card" aria-labelledby={`${baseId}-${brand}-h`}>
            <h3 id={`${baseId}-${brand}-h`} className="lumen-h3 mb-3">
              {t.brands[brand].label}
            </h3>
            <BrandPanel t={t} brand={brand} locale={locale} />
          </section>
        ))}
      </div>
    );
  }

  const focusTab = (brand: LumenBrand) => {
    setPicked(brand);
    tabRefs.current[brand]?.focus();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const index = LUMEN_BRANDS.indexOf(selected);
    const last = LUMEN_BRANDS.length - 1;
    const target =
      event.key === "ArrowRight" || event.key === "ArrowDown"
        ? LUMEN_BRANDS[index === last ? 0 : index + 1]
        : event.key === "ArrowLeft" || event.key === "ArrowUp"
          ? LUMEN_BRANDS[index === 0 ? last : index - 1]
          : event.key === "Home"
            ? LUMEN_BRANDS[0]
            : event.key === "End"
              ? LUMEN_BRANDS[last]
              : null;
    if (!target) return;
    event.preventDefault();
    focusTab(target);
  };

  return (
    <div>
      <div role="tablist" aria-label={t.tabsLabel} className="lumen-tabs">
        {LUMEN_BRANDS.map((brand) => {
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
              className="lumen-tab"
            >
              <span>{t.brands[brand].label}</span>
              {detected === brand ? <span className="lumen-tab__hint">{t.detected}</span> : null}
            </button>
          );
        })}
      </div>
      {LUMEN_BRANDS.map((brand) => (
        <div
          key={brand}
          role="tabpanel"
          id={`${baseId}-${brand}-panel`}
          aria-labelledby={`${baseId}-${brand}-tab`}
          hidden={brand !== selected}
          tabIndex={0}
          className="lumen-card mt-4"
        >
          {brand === selected ? <BrandPanel t={t} brand={brand} locale={locale} /> : null}
        </div>
      ))}
    </div>
  );
}
