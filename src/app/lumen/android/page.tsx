import type { Metadata } from "next";
import { Roboto, Roboto_Mono } from "next/font/google";
import { LumenAndroidView } from "./LumenAndroidView";
import { absoluteUrl } from "@/lib/seo";
import { LUMEN_ANDROID_PATH } from "@/lib/lumen";
import { qrSvgPath } from "@/lib/qr";
import "./lumen.css";

const roboto = Roboto({
  subsets: ["latin"],
  variable: "--font-roboto",
  display: "swap",
  preload: false,
});

const robotoMono = Roboto_Mono({
  subsets: ["latin"],
  variable: "--font-roboto-mono",
  display: "swap",
  preload: false,
});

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
  return (
    <div className={`${roboto.variable} ${robotoMono.variable} contents`}>
      <LumenAndroidView qr={qrSvgPath(absoluteUrl(LUMEN_ANDROID_PATH))} />
    </div>
  );
}
