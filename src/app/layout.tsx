import type { Metadata } from "next";
import { Archivo, IBM_Plex_Sans_KR, Source_Code_Pro } from "next/font/google";
import "./globals.css";
import { LaborProvider } from "@/context/LaborContext";
import { AppShell } from "@/components/AppShell";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  weight: ["600", "700"],
});

const ibmPlexSansKr = IBM_Plex_Sans_KR({
  variable: "--font-ibm-plex-sans-kr",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const sourceCodePro = Source_Code_Pro({
  variable: "--font-source-code-pro",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Kusa Labor — 오늘의 노동 일지",
  description: "치이카와 세계관 기반 데일리 퀘스트 & 보수 관리 앱",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ko"
      className={`${archivo.variable} ${ibmPlexSansKr.variable} ${sourceCodePro.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <LaborProvider>
          <AppShell>{children}</AppShell>
        </LaborProvider>
      </body>
    </html>
  );
}
