export type ReleaseManifest = {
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

export const isReleasePublished = (release: ReleaseManifest) =>
  /^https:\/\//.test(release.apkUrl) &&
  release.sizeBytes > 0 &&
  /^[0-9a-f]{64}$/i.test(release.sha256);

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

export const fill = (template: string, values: Record<string, string>) =>
  template.replace(/\{(\w+)\}/g, (_, key: string) => values[key] ?? `{${key}}`);
