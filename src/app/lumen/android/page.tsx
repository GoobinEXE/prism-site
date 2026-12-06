import type { Metadata } from "next";
import { LumenAndroidView } from "./LumenAndroidView";
import { absoluteUrl } from "@/lib/seo";
import { LUMEN_ANDROID_PATH } from "@/lib/lumen";
import { qrSvgPath } from "@/lib/qr";
import "./lumen.css";

export const metadata: Metadata = {
  title: "Lumen para Android",
  description:
    "Baixe o Lumen para Android: rotina, humor, foco, remédios e sono, com um resumo para a consulta. Tudo fica no celular.",
  robots: {
    index: false,
    follow: false,
    googleBot: { index: false, follow: false },
  },
  alternates: { canonical: LUMEN_ANDROID_PATH },
};

export default function LumenAndroidPage() {
  return <LumenAndroidView qr={qrSvgPath(absoluteUrl(LUMEN_ANDROID_PATH))} />;
}
