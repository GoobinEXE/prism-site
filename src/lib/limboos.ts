import latest from "../../public/limboos/latest.json";
import { isReleasePublished, type ReleaseManifest } from "@/lib/release";
import { withBase } from "@/lib/site";

export type LimboosRelease = ReleaseManifest;

export const limboosRelease: LimboosRelease = latest;

export const limboosPublished = isReleasePublished(limboosRelease);

export const LIMBOOS_PATH = "/dark-room/limboos";

export const LIMBOOS_APP_STORE_ENABLED = true;

export const LIMBOOS_APP_STORE_URL = "https://apps.apple.com/br/app/limboos/id6843018762";

export const LIMBOOS_SIGNING_CERT_SHA256 = "13:42:4E:1F:4B:B2:B0:40:BD:87:93:82:57:09:0B:00:9A:21:DB:8E:CF:38:D1:92:DA:BB:02:4B:57:47:35:2C";

export const LIMBOOS_WEB_URL = "https://limboos.web.app";

export const limboosLinks = {
  privacy: "https://limboos.web.app/privacidade",
  terms: "https://limboos.web.app/termos",
  support: "https://limboos.web.app/suporte",
  web: LIMBOOS_WEB_URL,
};

export const limboosAppStoreLive = LIMBOOS_APP_STORE_ENABLED && Boolean(LIMBOOS_APP_STORE_URL);

export const limboosAssets = {
  icon: withBase("/limboos/icon-foreground.png"),
  banner: withBase("/limboos/banner-2400.webp"),
  bannerSmall: withBase("/limboos/banner-1280.webp"),
  appStoreBadge: {
    pt: withBase("/limboos/app-store-badge-pt.svg"),
    en: withBase("/limboos/app-store-badge-en.svg"),
  },
};

export type LimboosTutorialImage = {
  file: string;
  alt: { pt: string; en: string };
};

export const limboosTutorialImages: Record<string, LimboosTutorialImage> = {};

export const limboosTutorialImageUrl = (key: string) => {
  const image = limboosTutorialImages[key];
  return image ? { src: withBase(`/limboos/tutorial/${image.file}`), alt: image.alt } : null;
};
