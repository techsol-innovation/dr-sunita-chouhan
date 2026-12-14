import React from "react";
import Link from "next/link";
import { SPECIALIZATIONS } from "@/data/doctor-data";
import { cn } from "@/lib/utils";
import { SpecialtyIcon } from "./SpecialtyIcon";
import { Scene } from "../motion/Scene";

// Order and labels follow the home-page design.
const HOME_CARDS: { slug: string; label: [string, string] }[] = [
  { slug: "high-risk-pregnancy", label: ["High-Risk", "Pregnancy"] },
  { slug: "infertility-treatment", label: ["Infertility", "Treatment"] },
  { slug: "laparoscopic-surgery", label: ["Laparoscopic", "Surgery"] },
  { slug: "pcos-menstrual-health", label: ["PCOS &", "Menstrual Health"] },
  { slug: "menopause-preventive-care", label: ["Menopause", "Care"] },
  { slug: "preventive-screening", label: ["Preventive", "Women's Health"] },
];

export function SectionTitle({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex items-center gap-3 sm:gap-8", className)}>
      <span data-s="rule" className="h-px min-w-5 flex-1 origin-right bg-linear-to-r from-transparent to-emerald-teal/25" />
      <h2 data-s="title" className="text-center font-serif text-[25px] font-bold leading-tight text-emerald-teal sm:text-[34px]">
        {children}
      </h2>
      <span data-s="rule" className="h-px min-w-5 flex-1 origin-left bg-linear-to-l from-transparent to-emerald-teal/25" />
    </div>
  );
}

export function SpecializationStrip() {
  const cards = HOME_CARDS.map((c) => ({
    ...c,
    spec: SPECIALIZATIONS.find((s) => s.slug === c.slug),
  })).filter((c) => c.spec);

  return (
    <Scene name="specializations" start="top 85%">
    <section className="bg-alabaster py-10 sm:py-12">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <SectionTitle>Our Specializations</SectionTitle>

        <div className="mt-6 grid grid-cols-3 gap-2.5 [perspective:900px] sm:mt-8 sm:gap-4 lg:grid-cols-6 lg:gap-6">
          {cards.map(({ slug, label, spec }, i) => {
            const pink = i % 2 === 0;
            return (
              <Link
                key={slug}
                href={`/specializations/${slug}`}
                data-s="card"
                className={cn(
                  // Only translate and shadow transition here: GSAP drives the transform (tilt).
                  "group flex flex-col items-center rounded-2xl px-1.5 pt-3.5 pb-3.5 text-center sm:px-3 sm:pt-5 sm:pb-5 shadow-[0_10px_24px_-16px_rgba(31,78,78,0.35)] transition-[translate,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_18px_34px_-18px_rgba(31,78,78,0.45)]",
                  pink ? "bg-blush-card" : "bg-sage-card"
                )}
              >
                <span
                  data-s="icon"
                  className={cn(
                    "icon-wiggle flex h-12 w-12 items-center justify-center rounded-full transition-[scale] sm:h-[68px] sm:w-[68px] duration-300 group-hover:scale-110",
                    pink ? "bg-blush-strong" : "bg-sage-soft"
                  )}
                >
                  <SpecialtyIcon iconKey={spec!.iconKey} className="h-7 w-7 sm:h-10 sm:w-10" />
                </span>
                <span className="mt-2 font-sans text-[12px] font-medium leading-snug text-ink-primary sm:mt-3 sm:text-base xl:text-[17px]">
                  {label[0]}
                  <br />
                  {label[1]}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
    </Scene>
  );
}
