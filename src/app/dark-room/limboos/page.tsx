import type { Metadata } from "next";
import { LimboosAndroidView } from "./LimboosAndroidView";
import { absoluteUrl, pageMeta, shareImages } from "@/lib/seo";
import { LIMBOOS_PATH } from "@/lib/limboos";
import { qrSvgPath } from "@/lib/qr";
import "./limboos.css";

export const metadata: Metadata = {
  ...pageMeta({
    title: "LimboOS · Dark Room",
    description:
      "Download LimboOS for Android. A companion for tabletop RPG and ARG sessions built as a vintage operating system, from Dark Room.",
    path: LIMBOOS_PATH,
    absoluteTitle: true,
    image: shareImages.darkRoom,
  }),
  robots: {
    index: false,
    follow: false,
    googleBot: { index: false, follow: false },
  },
};

export default function LimboosPage() {
  return <LimboosAndroidView qr={qrSvgPath(absoluteUrl(LIMBOOS_PATH))} />;
}
