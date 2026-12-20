import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { Footer } from "@/components/site/footer";
import { Nav } from "@/components/site/nav";
import { PlatformProvider, VISITOR_SCRIPT } from "@/components/site/platform";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

// The system font comes first (SF Pro, Segoe UI Variable); Inter covers everyone else.
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

const DESCRIPTION =
  "An overlay that opens under your cursor with the actions for the app you're in, and your phone as a deck, a trackpad, a keyboard, a clicker and a game controller. On every desktop.";
/** Set at build time for the beta site (npm run deploy:beta): keeps it out of search engines. */
const BETA = process.env.NEXT_PUBLIC_NERVEDECK_BETA === "1";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "NerveDeck. Everything, one flick away.", template: "%s · NerveDeck" },
  description: DESCRIPTION,
  openGraph: { type: "website", siteName: "NerveDeck", url: SITE_URL, description: DESCRIPTION },
  twitter: { card: "summary_large_image" },
  ...(BETA ? { robots: { index: false, follow: false } } : {}),
};

export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable} data-visitor="all" suppressHydrationWarning>
      <head>
        {/* Before paint: who is visiting (this device, or ?os= for testing). */}
        <script dangerouslySetInnerHTML={{ __html: VISITOR_SCRIPT }} />
      </head>
      <body className="min-h-dvh">
        <PlatformProvider>
          <Nav />
          <main className="overflow-x-clip">{children}</main>
          <Footer />
        </PlatformProvider>
      </body>
    </html>
  );
}
