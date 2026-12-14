import type { Metadata } from "next";
import { HeroSection } from "@/components/home/HeroSection";
import { SpecializationStrip } from "@/components/home/SpecializationStrip";
import { AboutBookingSplit } from "@/components/home/AboutBookingSplit";
import {
  ClinicsSection,
  ExperienceSection,
  TestimonialsSection,
} from "@/components/home/HomeSections";
import { canonicalUrl } from "@/lib/seo-config";

export const metadata: Metadata = {
  title: {
    absolute: "Gynecologist & Laparoscopic Surgeon Indore | Dr. Sunita Chouhan",
  },
  description:
    "Dr. Sunita Chouhan (MS, F.MAS, FICOG), Lead Consultant OB-GYN at Kokilaben Hospital Indore. 22+ yrs in laparoscopy, high-risk pregnancy & infertility.",
  alternates: {
    canonical: canonicalUrl("/"),
    // Hindi version of the home page for Hindi-language searches.
    languages: {
      "en-IN": canonicalUrl("/"),
      "hi-IN": canonicalUrl("/hi"),
      "x-default": canonicalUrl("/"),
    },
  },
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <SpecializationStrip />
      <AboutBookingSplit />
      <ExperienceSection />
      <TestimonialsSection />
      <ClinicsSection />
    </>
  );
}
