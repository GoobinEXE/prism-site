import type { LimboosBrand } from "@/lib/i18n/limboosAndroid";

export type DeviceKind = "android" | "ios" | "desktop";

export type Device = { kind: DeviceKind; brand: LimboosBrand | null };

type UADataValues = { model?: string; platform?: string };

type NavigatorUAData = {
  mobile?: boolean;
  platform?: string;
  getHighEntropyValues?: (hints: string[]) => Promise<UADataValues>;
};

export function brandFromModel(model: string): LimboosBrand | null {
  const m = model.trim();
  if (!m) return null;
  if (/^SM-/i.test(m)) return "samsung";
  if (/pixel/i.test(m)) return "others";
  if (/moto/i.test(m)) return "others";
  if (/redmi|poco|xiaomi|\bmi\s/i.test(m) || /^mi\s/i.test(m)) return "xiaomi";
  return null;
}

function modelFromUserAgent(ua: string) {
  const match = ua.match(/Android[^;)]*;\s*([^;)]+?)(?:\s+Build\/|\))/i);
  return match?.[1] ?? "";
}

export async function detectDevice(): Promise<Device> {
  const ua = navigator.userAgent;
  const uaData = (navigator as Navigator & { userAgentData?: NavigatorUAData }).userAgentData;

  const isIos =
    /iPhone|iPad|iPod/i.test(ua) ||
    (/Macintosh/i.test(ua) && navigator.maxTouchPoints > 1);
  if (isIos) return { kind: "ios", brand: null };

  let platform = uaData?.platform ?? "";
  let model = "";
  if (uaData?.getHighEntropyValues) {
    try {
      const values = await uaData.getHighEntropyValues(["model", "platform"]);
      model = values.model ?? "";
      platform = values.platform ?? platform;
    } catch {
      model = "";
    }
  }

  const isAndroid = /android/i.test(platform) || /Android/i.test(ua);
  if (!isAndroid) return { kind: "desktop", brand: null };

  return {
    kind: "android",
    brand: brandFromModel(model) ?? brandFromModel(modelFromUserAgent(ua)),
  };
}
