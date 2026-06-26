import type { Metadata } from "next";
import {
  Playfair_Display,
  Inter,
  Cormorant_Garamond,
  Plus_Jakarta_Sans,
  IBM_Plex_Mono,
} from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as SonnerToaster } from "@/components/ui/sonner";
import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/footer";
import { CookieConsentBanner } from "@/components/site/cookie-consent";
import { ScrollProgress } from "@/components/site/scroll-progress";
import { RouteTransitionProgress } from "@/components/site/route-transition-progress";
import { BackToTop } from "@/components/site/back-to-top";
import { CallBackModal } from "@/components/site/callback-modal";
import { MobileFab } from "@/components/site/mobile-fab";
import { CommandPalette } from "@/components/site/command-palette";
import { CookiePolicyModal } from "@/components/site/cookie-policy-modal";
import { PremiumCursor } from "@/components/site/premium-cursor";
import { cn } from "@/lib/utils";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

// Premium display serif — used for cinematic hero, oversized editorial
const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

// Modern geometric UI sans — alternative to Inter for premium labels/eyebrows
const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

// Editorial monospace — for film-frame captions, technical labels
const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://manala-inc.co.za"),
  title: {
    default: "Manala & Co Incorporated | Pretoria Multidisciplinary Law Firm",
    template: "%s | Manala & Co Incorporated",
  },
  description:
    "A majority black-owned multidisciplinary law firm in Menlyn Maine, Pretoria. Integrated legal and financial support across employment, competition, civil litigation, public law and forensic investigations.",
  keywords: [
    "Pretoria law firm",
    "attorneys Menlyn Maine",
    "employment lawyers Pretoria",
    "competition law attorneys Pretoria",
    "civil litigation attorneys Pretoria",
    "administrative law attorneys Pretoria",
    "constitutional law attorneys Pretoria",
    "forensic investigation lawyers Pretoria",
    "multidisciplinary law firm South Africa",
    "black owned law firm Pretoria",
  ],
  authors: [{ name: "Manala & Co Incorporated" }],
  creator: "Manala & Co Incorporated",
  publisher: "Manala & Co Incorporated",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_ZA",
    url: "https://manala-inc.co.za",
    siteName: "Manala & Co Incorporated",
    title: "Manala & Co Incorporated | Pretoria Multidisciplinary Law Firm",
    description:
      "Strategic legal support for business, disputes and regulatory complexity. A majority black-owned multidisciplinary law firm in Menlyn Maine, Pretoria.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Manala & Co Incorporated | Pretoria Law Firm",
    description:
      "Integrated legal and financial support across employment, competition, litigation, public law and forensic investigations.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.svg",
    apple: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={cn(
          playfair.variable,
          inter.variable,
          cormorant.variable,
          jakarta.variable,
          plexMono.variable,
          "antialiased bg-background text-foreground font-sans"
        )}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-forest focus:text-ivory focus:px-4 focus:py-2 focus:rounded-md"
        >
          Skip to content
        </a>
        <ScrollProgress />
        <RouteTransitionProgress />
        <Navbar />
        <main id="main-content" className="min-h-screen">
          {children}
        </main>
        <Footer />
        <BackToTop />
        <MobileFab />
        <CallBackModal />
        <CookieConsentBanner />
        <CommandPalette />
        <CookiePolicyModal />
        <PremiumCursor />
        <Toaster />
        <SonnerToaster position="bottom-right" />
      </body>
    </html>
  );
}
