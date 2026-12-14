import type { Metadata } from "next";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/400-italic.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "./globals.css";
import { BookingProvider } from "@/components/providers/BookingContext";
import { LenisSmoothScroll } from "@/components/motion/LenisSmoothScroll";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { AppointmentDrawer } from "@/components/AppointmentDrawer";
import { GlobalEntityJsonLd } from "@/components/seo/JsonLd";
import { CORE_LOCAL_KEYWORDS, SITE_NAME, SITE_URL } from "@/lib/seo-config";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "Dr. Sunita Chouhan | Obstetrician, Gynaecologist & Laparoscopic Surgeon — Indore",
    template: "%s | Dr. Sunita Chouhan — Indore",
  },
  description:
    "Dr. Sunita Chouhan (MBBS, MS OB-GYN, F.MAS, FICOG) — 25+ years clinical experience. Consultant at Kokilaben Dhirubhai Ambani Hospital, Indore & Women's Care Clinic, Vijay Nagar. Specializing in Gynaec Laparoscopy, High-Risk Pregnancy, Infertility & Hysteroscopy.",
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
      "25+ years of trusted Obstetric, Gynaecological, Advanced Laparoscopic & Infertility Care in Indore, Madhya Pradesh.",
    images: [
      {
        url: "/images/dr-sunita-portrait.jpg",
        width: 900,
        height: 1200,
        alt: "Dr. Sunita Chouhan — Obstetrician & Gynaecologist in Indore",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dr. Sunita Chouhan | Obstetrician & Laparoscopic Surgeon — Indore",
    description:
      "Compassionate, evidence-based women's healthcare at Kokilaben Dhirubhai Ambani Hospital & Women's Care Clinic, Indore.",
    images: ["/images/dr-sunita-portrait.jpg"],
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
    <html lang="en" className="antialiased">
      <body className="min-h-screen flex flex-col bg-alabaster text-ink-primary">
        <GlobalEntityJsonLd />
        <BookingProvider>
          <LenisSmoothScroll>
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
