import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import { Geist, Instrument_Serif } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";
import "@/components/minimal/minimal.css";
import { Header } from "@/components/hive/Header";
import { Footer } from "@/components/hive/Footer";
import { PageTransition } from "@/components/hive/Interactions";
import { MotionProvider } from "@/components/hive/Motion";
const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
  preload: true,
});
const instrument = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  preload: false,
});
export const metadata: Metadata = {
  metadataBase: new URL("https://arinzeokigbo.com"),
  other: { "hive:commit": process.env.VERCEL_GIT_COMMIT_SHA || "local" },
  title: {
    default: "Arinze Okigbo: AI, Cybersecurity, Entrepreneurship",
    template: "%s | Arinze Okigbo",
  },
  description:
    "Arinze Okigbo works on AI, cybersecurity, and entrepreneurship. Co-founder and CEO of Splita, security engineering at Cyera, computer science at NYU, Class of 2028.",
  alternates: { canonical: "/", types: { "application/rss+xml": "/feed.xml" } },
  openGraph: { type: "website", siteName: "Arinze Okigbo", locale: "en_US" },
  twitter: { card: "summary_large_image" },
  icons: {
    icon: [
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
};
export const viewport: Viewport = {
  colorScheme: "dark light",
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0a0c0b" },
    { media: "(prefers-color-scheme: light)", color: "#f3f4ef" },
  ],
};
export default async function RootLayout({ children }: { children: ReactNode }) {
  const nonce = (await headers()).get("x-nonce") ?? undefined;
  return (
    <html lang="en" className={`${geist.variable} ${instrument.variable}`} suppressHydrationWarning>
      <head>
        <script
          nonce={nonce}
          dangerouslySetInnerHTML={{
            __html:
              "try{document.documentElement.dataset.theme=localStorage.getItem('hive-theme')||'dark'}catch{}",
          }}
        />
      </head>
      <body>
        <MotionProvider>
          <a className="skip-link" href="#main">
            Skip to content
          </a>
          <Header />
          <main id="main" tabIndex={-1}>
            <PageTransition>{children}</PageTransition>
          </main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
