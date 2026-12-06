import latest from "../../public/lumen/latest.json";
import { withBase } from "@/lib/site";

export type LumenRelease = {
  schema: number;
  app: string;
  version: string;
  build: number;
  releasedAt: string;
  minAndroid: string;
  minSdk: number;
  minSupportedBuild: number;
  apkUrl: string;
  sizeBytes: number;
  sha256: string;
  pageUrl: string;
  notes: { pt: string[]; en: string[] };
};

export const lumenRelease: LumenRelease = latest;

export const lumenPublished =
  /^https:\/\//.test(lumenRelease.apkUrl) &&
  lumenRelease.sizeBytes > 0 &&
  /^[0-9a-f]{64}$/i.test(lumenRelease.sha256);

export const LUMEN_ANDROID_PATH = "/lumen/android";

export const LUMEN_APP_STORE_URL = "https://apps.apple.com/br/app/lumen-rotina-e-foco/id6818320308";

export const LUMEN_PRIVACY_URL = "https://goobinexe.github.io/lumen-privacy/";

export const lumenAssets = {
  icon: withBase("/lumen/icon-foreground.png"),
  iconNight: withBase("/lumen/icon-foreground-night.png"),
  banner: withBase("/lumen/banner-2400.webp"),
  bannerSmall: withBase("/lumen/banner-1280.webp"),
  appStoreBadge: {
    pt: withBase("/lumen/app-store-badge-pt.svg"),
    en: withBase("/lumen/app-store-badge-en.svg"),
  },
};

export type LumenScreenKey = "home" | "day" | "meds" | "clinical";

export const lumenScreens: Partial<Record<LumenScreenKey, string>> = {
  home: "inicio.webp",
  day: "dia.webp",
  meds: "remedios.webp",
  clinical: "pasta-clinica.webp",
};

export const lumenScreenUrl = (key: LumenScreenKey) => {
  const file = lumenScreens[key];
  return file ? withBase(`/lumen/screens/${file}`) : null;
};

export type LumenTutorialImage = {
  file: string;
  alt: { pt: string; en: string };
};

export const lumenTutorialImages: Record<string, LumenTutorialImage> = {};

export const lumenTutorialImageUrl = (key: string) => {
  const image = lumenTutorialImages[key];
  return image ? { src: withBase(`/lumen/tutorial/${image.file}`), alt: image.alt } : null;
};

export const formatMegabytes = (bytes: number, locale: "en" | "pt") =>
  `${new Intl.NumberFormat(locale === "pt" ? "pt-BR" : "en-US", {
    maximumFractionDigits: 1,
  }).format(bytes / 1048576)} MB`;

export const formatReleaseDate = (iso: string, locale: "en" | "pt") =>
  new Intl.DateTimeFormat(
    locale === "pt" ? "pt-BR" : "en-US",
    locale === "pt"
      ? { day: "2-digit", month: "2-digit", year: "numeric", timeZone: "UTC" }
      : { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" },
  ).format(new Date(`${iso}T00:00:00Z`));
