import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { SPECIALIZATIONS } from "@/data/doctor-data";
import { SpotlightCard } from "@/components/SpotlightCard";
import { BookingTriggerButton } from "@/components/BookingTriggerButton";
import { canonicalUrl } from "@/lib/seo-config";

export const metadata: Metadata = {
  title:
    "Gynaecology, Laparoscopic & Infertility Specializations in Indore",
  description:
    "Explore dedicated obstetric, gynaec laparoscopic surgery, high-risk pregnancy, infertility, hysteroscopy, PCOS & preventive screening services offered by Dr. Sunita Chouhan in Indore.",
  alternates: { canonical: canonicalUrl("/specializations") },
};

export default function SpecializationsPage() {
  return (
    <section className="bg-alabaster py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Breadcrumb"
          className="mb-8 flex items-center gap-2 font-sans text-xs text-ink-muted"
        >
          <Link href="/" className="hover:text-emerald-teal">
            Home
          </Link>
          <span>/</span>
          <span className="text-emerald-teal font-medium">Specializations</span>
        </nav>

        <div className="max-w-3xl">
          <p className="font-display text-xs font-medium tracking-[0.18em] uppercase text-rose-terracotta">
            Comprehensive Women&apos;s Care • Indore
          </p>
          <h1 className="mt-3 font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.06] text-emerald-teal">
            Clinical Specializations
          </h1>
          <p className="mt-4 font-sans text-base leading-relaxed text-ink-secondary">
            Every specialization below has a dedicated clinical protocol page
            explaining procedures, ideal indications, recovery timelines, and
            frequently asked patient questions.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {SPECIALIZATIONS.map((spec, idx) => (
            <SpotlightCard key={spec.slug} className="p-8">
              <div className="flex h-full flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-xs font-display text-rose-terracotta">
                    <span>0{idx + 1} / {spec.subtitle}</span>
                    <ArrowUpRight className="h-4 w-4 text-emerald-teal" />
                  </div>
                  <h2 className="mt-3 font-serif text-3xl text-emerald-teal">
                    {spec.title}
                  </h2>
                  <p className="mt-3 font-sans text-sm leading-relaxed text-ink-secondary">
                    {spec.description}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-emerald-teal/10 pt-5">
                    {spec.procedures.map((proc) => (
                      <li
                        key={proc.name}
                        className="flex items-start gap-2 font-sans text-xs sm:text-sm text-ink-primary"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-rose-terracotta" />
                        <span>{proc.name}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-emerald-teal/10 pt-5">
                  <Link
                    href={`/specializations/${spec.slug}`}
                    className="inline-flex items-center gap-1.5 font-sans text-sm font-semibold text-emerald-teal hover:text-rose-terracotta"
                  >
                    <span>Read Full Clinical Guide</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <BookingTriggerButton
                    label="Consult Now"
                    concern={spec.title}
                    className="px-4 py-2 text-xs"
                  />
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
