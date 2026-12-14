import type { Metadata } from "next";
import { Caveat, DM_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";
import { BookingProvider } from "@/components/providers/BookingContext";
import { LenisSmoothScroll } from "@/components/motion/LenisSmoothScroll";
import { INTRO_DECIDE_SCRIPT, LogoIntro } from "@/components/motion/LogoIntro";
import { PageTransition } from "@/components/motion/PageTransition";
import { TopBar } from "@/components/TopBar";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { AppointmentDrawer } from "@/components/AppointmentDrawer";
import { GlobalEntityJsonLd } from "@/components/seo/JsonLd";
import { CORE_LOCAL_KEYWORDS, OG_IMAGES, SITE_NAME, SITE_URL } from "@/lib/seo-config";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-caveat",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Gynecologist & Laparoscopic Surgeon Indore | Dr. Sunita Chouhan",
    template: "%s | Dr. Sunita Chouhan",
  },
  description:
    "Dr. Sunita Chouhan (MS, F.MAS, FICOG), Lead Consultant OB-GYN at Kokilaben Hospital Indore. 22+ yrs in laparoscopy, high-risk pregnancy & infertility.",
  keywords: CORE_LOCAL_KEYWORDS,
  authors: [{ name: "Dr. Sunita Chouhan", url: SITE_URL }],
  creator: "Dr. Sunita Chouhan",
  publisher: "Dr. Sunita Chouhan Clinical Practice",
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: SITE_NAME,
    title:
      "Dr. Sunita Chouhan | Gynecologist & Laparoscopic Surgeon — Kokilaben Hospital, Indore",
    description:
      "22+ years of trusted Obstetric, Gynaecological, Advanced Laparoscopic & Infertility Care in Indore, Madhya Pradesh.",
    images: OG_IMAGES,
  },
  twitter: {
    card: "summary_large_image",
    title: "Dr. Sunita Chouhan | Obstetrician & Laparoscopic Surgeon — Indore",
    description:
      "Compassionate, evidence-based women's healthcare at Kokilaben Dhirubhai Ambani Hospital & Women's Care Clinic, Indore.",
    images: OG_IMAGES,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${dmSans.variable} ${caveat.variable} antialiased`}
      // The intro script sets data-intro on <html> before React loads.
      suppressHydrationWarning
    >
      <body className="min-h-screen flex flex-col bg-alabaster text-ink-primary">
        <script dangerouslySetInnerHTML={{ __html: INTRO_DECIDE_SCRIPT }} />
        <noscript>
          <style>{`#site-intro{display:none!important}.scene-in{visibility:visible!important}html{overflow:auto!important}[data-brand-mark]{opacity:1!important}`}</style>
        </noscript>
        <GlobalEntityJsonLd />
        <BookingProvider>
          <LenisSmoothScroll>
            <LogoIntro />
            <PageTransition />
            <TopBar />
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
            <AppointmentDrawer />
          </LenisSmoothScroll>
        </BookingProvider>
      </body>
    </html>
  );
}
