import latest from "../../public/lumen/latest.json";
import { isReleasePublished, type ReleaseManifest } from "@/lib/release";
import { withBase } from "@/lib/site";

export type LumenRelease = ReleaseManifest;

export const lumenRelease: LumenRelease = latest;

export const lumenPublished = isReleasePublished(lumenRelease);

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

export type LumenTutorialImage = {
  file: string;
  alt: { pt: string; en: string };
};

export const lumenTutorialImages: Record<string, LumenTutorialImage> = {};

export const lumenTutorialImageUrl = (key: string) => {
  const image = lumenTutorialImages[key];
  return image ? { src: withBase(`/lumen/tutorial/${image.file}`), alt: image.alt } : null;
};
