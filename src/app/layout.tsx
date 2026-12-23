import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import { Archivo, IBM_Plex_Mono, Inter } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";
import "@/components/minimal/minimal.css";
import "@/components/minimal/glass.css";
import { Header } from "@/components/hive/Header";
import { Footer } from "@/components/hive/Footer";
import { PageTransition } from "@/components/hive/Interactions";
import { GlassPointer } from "@/components/glass/GlassPointer";
import { MotionProvider } from "@/components/hive/Motion";
const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  display: "swap",
  // Legacy CSS still names Archivo, but every route now sets --font-display to
  // Inter. Declared without a preload so it never competes with the LCP font.
  preload: false,
});
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  preload: true,
});
const plexMono = IBM_Plex_Mono({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--font-plex-mono",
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
  applicationName: "Arinze Okigbo",
  keywords: [
    "Arinze Okigbo",
    "Splita",
    "Cyera",
    "AI agents",
    "agentic security",
    "cybersecurity",
    "GRC",
    "digital identity",
    "group payments",
    "nyc-live",
    "NYU computer science",
    "New York City",
  ],
  authors: [{ name: "Arinze Okigbo", url: "https://arinzeokigbo.com/about" }],
  creator: "Arinze Okigbo",
  publisher: "Arinze Okigbo",
  category: "technology",
  formatDetection: { email: false, address: false, telephone: false },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  alternates: { canonical: "/", types: { "application/rss+xml": "/feed.xml" } },
  openGraph: {
    type: "website",
    siteName: "Arinze Okigbo",
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", site: "@ArinzeOkigbo", creator: "@ArinzeOkigbo" },
  icons: {
    icon: [
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
};
export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f5f7" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
  viewportFit: "cover",
};
export default async function RootLayout({ children }: { children: ReactNode }) {
  const nonce = (await headers()).get("x-nonce") ?? undefined;
  return (
    <html lang="en" className={`${archivo.variable} ${inter.variable} ${plexMono.variable}`} suppressHydrationWarning>
      <head>
        <script
          nonce={nonce}
          dangerouslySetInnerHTML={{
            __html:
              "try{document.documentElement.dataset.theme=localStorage.getItem('hive-theme')||'light'}catch{}",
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
          <GlassPointer />
        </MotionProvider>
      </body>
    </html>
  );
}
