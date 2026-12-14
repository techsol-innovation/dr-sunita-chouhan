import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Building2,
  Clock,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import { EditorialHero } from "@/components/EditorialHero";
import { SpotlightCard } from "@/components/SpotlightCard";
import { BookingTriggerButton } from "@/components/BookingTriggerButton";
import {
  CLINIC_LOCATIONS,
  DOCTOR_PROFILE,
  SPECIALIZATIONS,
  VERIFIED_TRUST_HIGHLIGHTS,
} from "@/data/doctor-data";
import { ARTICLES } from "@/data/articles-data";
import { canonicalUrl } from "@/lib/seo-config";

export const metadata: Metadata = {
  title:
    "Dr. Sunita Chouhan | Best Gynecologist & Laparoscopic Surgeon in Indore",
  description:
    "Consult Dr. Sunita Chouhan (MBBS, MS, F.MAS, FICOG) in Indore at Kokilaben Dhirubhai Ambani Hospital (Nipania) & Women's Care Clinic (Vijay Nagar). 25+ years expertise in Laparoscopic Surgery, High-Risk Pregnancy, Infertility & Hysteroscopy.",
  alternates: { canonical: canonicalUrl("/") },
};

export default function HomePage() {
  const featuredArticles = ARTICLES.slice(0, 3);

  return (
    <>
      <EditorialHero />

      {/* Minimalist Specializations Directory */}
      <section className="py-18 sm:py-24 bg-alabaster">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-emerald-teal/10 pb-8 md:flex-row md:items-end">
            <div>
              <p className="font-display text-xs font-medium tracking-[0.18em] uppercase text-rose-terracotta">
                Clinical Practice
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-5xl text-emerald-teal">
                Focused Areas of Care
              </h2>
            </div>
            <Link
              href="/specializations"
              className="inline-flex items-center gap-1.5 font-sans text-sm font-medium text-emerald-teal hover:text-rose-terracotta transition-colors"
            >
              <span>View all specializations</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {SPECIALIZATIONS.map((spec, idx) => (
              <SpotlightCard key={spec.slug} className="p-7">
                <Link
                  href={`/specializations/${spec.slug}`}
                  className="group flex h-full flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs font-display text-ink-muted">
                      <span>0{idx + 1}</span>
                      <ArrowUpRight className="h-4 w-4 text-emerald-teal transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-rose-terracotta" />
                    </div>
                    <h3 className="mt-4 font-serif text-2xl text-emerald-teal group-hover:text-rose-terracotta transition-colors">
                      {spec.title}
                    </h3>
                    <p className="mt-2 font-sans text-sm leading-relaxed text-ink-secondary">
                      {spec.tagline}
                    </p>
                  </div>

                  <p className="mt-6 border-t border-emerald-teal/8 pt-4 font-sans text-xs font-medium text-ink-muted">
                    {spec.recoveryNote}
                  </p>
                </Link>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* Dual-Practice Sanctuary & Philosophy */}
      <section className="border-y border-emerald-teal/10 bg-ivory-card py-18 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-[28px] border border-emerald-teal/10 bg-white shadow-[0_24px_54px_-24px_rgba(21,60,59,0.18)]">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src="/images/mother-baby-editorial.jpg"
                    alt="Safe maternity and mother-newborn care in Indore"
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <p className="font-serif italic text-xl text-emerald-teal">
                    “{DOCTOR_PROFILE.signatureQuote}”
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div>
                <p className="font-display text-xs font-medium tracking-[0.18em] uppercase text-rose-terracotta">
                  Pedigree &amp; Trust
                </p>
                <h2 className="mt-2 font-serif text-3xl sm:text-5xl leading-tight text-emerald-teal">
                  Clinical Rigor Paired with Calm Empathy
                </h2>
                <p className="mt-4 font-sans text-base leading-relaxed text-ink-secondary">
                  An alumna of MGM Medical College (Indore) and GRMC (Gwalior),
                  with specialized endoscopic training from Paul&apos;s Hospital
                  (Cochin) and infertility training from Mumbai,{" "}
                  {DOCTOR_PROFILE.name} previously led the Laparoscopic &amp;
                  High-Risk Obstetrics unit at Synergy Hospital and served as
                  Senior Consultant at Apollo Hospitals, Indore.
                </p>
              </div>

              {/* Verified Directory Consensus Highlights */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {VERIFIED_TRUST_HIGHLIGHTS.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-emerald-teal/10 bg-white p-5"
                  >
                    <p className="font-display text-[10px] font-semibold tracking-wider uppercase text-rose-terracotta">
                      {item.tag}
                    </p>
                    <h3 className="mt-1.5 font-serif text-lg text-emerald-teal">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 font-sans text-xs leading-relaxed text-ink-secondary">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-full bg-emerald-teal px-6 py-3 font-sans text-sm font-medium text-white transition-colors hover:bg-emerald-deep"
                >
                  <span>Full Biography &amp; Credentials</span>
                  <ArrowRight className="h-4 w-4 text-rose-soft" />
                </Link>
                <Link
                  href="/patient-info"
                  className="font-sans text-sm font-medium text-emerald-teal underline decoration-rose-terracotta/50 underline-offset-4 hover:text-rose-terracotta"
                >
                  OPD Fees &amp; First-Visit Guide
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Articles & Doctor's Reflections Preview */}
      <section className="py-18 sm:py-24 bg-alabaster">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-emerald-teal/10 pb-8 md:flex-row md:items-end">
            <div>
              <p className="font-display text-xs font-medium tracking-[0.18em] uppercase text-rose-terracotta">
                Journal &amp; Reflections
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-5xl text-emerald-teal">
                Articles &amp; Clinical Thoughts
              </h2>
            </div>
            <Link
              href="/articles"
              className="inline-flex items-center gap-1.5 font-sans text-sm font-medium text-emerald-teal hover:text-rose-terracotta transition-colors"
            >
              <span>Explore all articles &amp; reflections</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {featuredArticles.map((article) => (
              <SpotlightCard key={article.slug} className="p-7">
                <Link
                  href={`/articles/${article.slug}`}
                  className="group flex h-full flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between text-[11px] font-sans">
                      <span className="rounded-full bg-rose-soft/75 px-3 py-1 font-semibold text-emerald-teal">
                        {article.category}
                      </span>
                      <span className="text-ink-muted">{article.readTime}</span>
                    </div>
                    <h3 className="mt-4 font-serif text-2xl leading-snug text-emerald-teal group-hover:text-rose-terracotta transition-colors">
                      {article.title}
                    </h3>
                    <p className="mt-2.5 font-sans text-sm leading-relaxed text-ink-secondary">
                      {article.subtitle}
                    </p>
                  </div>
                  <div className="mt-6 flex items-center justify-between border-t border-emerald-teal/8 pt-4 font-sans text-xs font-medium text-emerald-teal">
                    <span className="inline-flex items-center gap-1.5 text-ink-muted">
                      <BookOpen className="h-3.5 w-3.5 text-rose-terracotta" />
                      <span>{article.publishedDate}</span>
                    </span>
                    <span className="inline-flex items-center gap-1">
                      Read <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* Dual Indore Clinic Locations Band */}
      <section className="border-t border-emerald-teal/10 bg-white py-18 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-display text-xs font-medium tracking-[0.18em] uppercase text-rose-terracotta">
                Indore Consultation Desks
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-emerald-teal">
                Two Accessible Centers in Indore
              </h2>
              <p className="mt-3 font-sans text-sm sm:text-base leading-relaxed text-ink-secondary">
                Consult at Kokilaben Dhirubhai Ambani Hospital (Nipania) for
                integrated diagnostics, painless labor &amp; surgical suites, or
                visit Women&apos;s Care Clinic (Vijay Nagar) during morning OPD.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <BookingTriggerButton label="Schedule Visit" />
                <Link
                  href="/contact"
                  className="inline-flex items-center rounded-full border border-emerald-teal/18 px-6 py-3 font-sans text-sm font-medium text-emerald-teal hover:bg-ivory-card"
                >
                  Directions &amp; Timings
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {CLINIC_LOCATIONS.map((loc) => (
                <div
                  key={loc.id}
                  className="rounded-[24px] border border-emerald-teal/10 bg-alabaster p-6 flex flex-col justify-between"
                >
                  <div>
                    <span className="inline-flex items-center gap-1.5 font-display text-[11px] font-semibold tracking-wider uppercase text-rose-terracotta">
                      <Building2 className="h-3.5 w-3.5" />
                      <span>
                        {loc.id === "kdah" ? "Tertiary Hospital" : "Private Clinic"}
                      </span>
                    </span>
                    <h3 className="mt-2 font-serif text-xl text-emerald-teal">
                      {loc.name}
                    </h3>
                    <p className="mt-3 flex items-start gap-2 font-sans text-xs leading-relaxed text-ink-secondary">
                      <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-terracotta" />
                      <span>{loc.fullAddress}</span>
                    </p>
                    <p className="mt-2.5 flex items-start gap-2 font-sans text-xs text-ink-secondary">
                      <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-teal" />
                      <span>{loc.timings}</span>
                    </p>
                  </div>
                  <p className="mt-5 flex items-center gap-1.5 border-t border-emerald-teal/8 pt-3.5 font-sans text-[11px] text-ink-muted">
                    <ShieldCheck className="h-3.5 w-3.5 text-emerald-teal" />
                    <span>{loc.feeNote}</span>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
