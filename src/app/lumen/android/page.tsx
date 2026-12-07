import type { Metadata } from "next";
import { RedirectTo } from "@/components/RedirectTo";
import { legacyMeta } from "@/lib/seo";
import { LUMEN_PATH } from "@/lib/lumen";
import { withBase } from "@/lib/site";

export const metadata: Metadata = legacyMeta("Lumen", LUMEN_PATH);

export default function LumenAndroidLegacyPage() {
  return (
    <>
      <meta httpEquiv="refresh" content={`0; url=${withBase(LUMEN_PATH)}`} />
      <RedirectTo href={LUMEN_PATH} />
    </>
  );
}
