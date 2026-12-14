import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Award, Building2, CheckCircle2, GraduationCap } from "lucide-react";
import {
  CAREER_MILESTONES,
  DOCTOR_PROFILE,
  VERIFIED_TRUST_HIGHLIGHTS,
} from "@/data/doctor-data";
import { BookingTriggerButton } from "@/components/BookingTriggerButton";
import { JsonLd } from "@/components/seo/JsonLd";
import { ProceduresAndRecognitions } from "@/components/home/HomeSections";
import { canonicalUrl, SITE_URL } from "@/lib/seo-config";

export const metadata: Metadata = {
  title: { absolute: "About Dr. Sunita Chouhan | Gynecologist in Indore" },
  description:
    "MBBS (MGM Indore), MS OB-GYN (GRMC Gwalior), F.MAS, FICOG. 22+ years; ex-Apollo & Synergy, now Lead Consultant at Kokilaben Hospital Indore.",
  alternates: { canonical: canonicalUrl("/about") },
};

export default function AboutPage() {
  const aboutJsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: canonicalUrl("/about"),
    mainEntity: { "@id": `${SITE_URL}/#physician` },
  };

  return (
    <>
      <JsonLd data={aboutJsonLd} />

      <article className="bg-alabaster py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex items-center gap-2 font-sans text-xs text-ink-muted"
          >
            <Link href="/" className="hover:text-emerald-teal">
              Home
            </Link>
            <span>/</span>
            <span className="text-emerald-teal font-medium">
              About Dr. Sunita Chouhan
            </span>
          </nav>

          {/* Header Split */}
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-display text-xs font-medium tracking-[0.18em] uppercase text-rose-terracotta">
                Physician Profile • 22+ Years Experience
              </p>
              <h1 className="mt-3 font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.06] text-emerald-teal">
                {DOCTOR_PROFILE.name}
              </h1>
              <p className="mt-2 font-sans text-sm sm:text-base font-medium text-rose-terracotta">
                {DOCTOR_PROFILE.credentials} — {DOCTOR_PROFILE.roleTitle}
              </p>

              {/* AEO Summary Block */}
              <div className="mt-6 rounded-2xl border border-emerald-teal/12 bg-white p-6">
                <p className="font-display text-[11px] font-semibold tracking-[0.14em] uppercase text-emerald-teal">
                  Clinical Overview
                </p>
                <p className="mt-2 font-sans text-sm sm:text-[15px] leading-relaxed text-ink-secondary">
                  Dr. Sunita Chouhan is a senior Obstetrician, Gynaecologist,
                  and Gynaec Laparoscopic Surgeon practicing in Indore, Madhya
                  Pradesh. With over 22 years of experience since earning her
                  MBBS at MGM Medical College Indore (1996) and MS at GR Medical
                  College Gwalior (2001), she serves as Lead Consultant,
                  Obstetrics &amp; Gynaecology (Mother &amp; Child) at Kokilaben
                  Dhirubhai Ambani Hospital, Indore, and has run Women&apos;s
                  Care Clinic &amp; Gynec Laparoscopic Center in Vijay Nagar
                  since 2002. Her special interests are gynaecological
                  laparoscopic surgery and infertility.
                </p>
                <p className="mt-3 font-serif italic text-lg text-emerald-teal">
                  “{DOCTOR_PROFILE.mantra}”
                </p>
                <p className="mt-2 font-sans text-xs text-ink-muted">
                  Languages: {DOCTOR_PROFILE.languages.join(", ")}
                </p>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 font-sans text-sm text-ink-primary">
                {[
                  ...DOCTOR_PROFILE.memberships,
                  "F.MAS — Fellowship in Minimal Access Surgery (AMASICON 2014)",
                  "FICOG — Fellow, Indian College of Obstetrics & Gynaecology",
                  "Infertility Training: Niles & Aakar IVF Center, Mumbai (2007)",
                  "Laparoscopy & Hysteroscopy: Paul's Hospital, Cochin (2007)",
                  "Ultrasonography: Sodani Diagnostic Center, Indore (PCPNDT)",
                ].map((cred) => (
                  <div key={cred} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-rose-terracotta" />
                    <span>{cred}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-4">
                <BookingTriggerButton label="Schedule Consultation" />
                <Link
                  href="/specializations"
                  className="inline-flex items-center rounded-full border border-emerald-teal/18 bg-white px-6 py-3 font-sans text-sm font-medium text-emerald-teal hover:bg-ivory-card"
                >
                  Explore Clinical Services →
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-5">
              <div className="overflow-hidden rounded-[28px] border border-emerald-teal/10 bg-gradient-to-b from-blush-card to-ivory-card">
                <div className="relative aspect-[3/4]">
                  <Image
                    src="/images/dr-sunita-chouhan.png"
                    alt="Dr. Sunita Chouhan — Consultant Gynecologist at Kokilaben Dhirubhai Ambani Hospital Indore"
                    fill
                    quality={90}
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-contain object-bottom pt-6"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Academic & Clinical Career Timeline */}
          <section
            id="experience"
            className="mt-20 scroll-mt-28 border-t border-emerald-teal/10 pt-16"
          >
            <div className="max-w-2xl">
              <p className="font-display text-xs font-medium tracking-[0.18em] uppercase text-rose-terracotta">
                Education &amp; Leadership
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-emerald-teal">
                Academic &amp; Clinical Progression
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {CAREER_MILESTONES.map((item) => {
                const Icon =
                  item.id === "mgm" || item.id === "grmc"
                    ? GraduationCap
                    : item.id === "fellowships"
                      ? Award
                      : Building2;
                return (
                  <div
                    key={item.id}
                    className="rounded-[24px] border border-emerald-teal/10 bg-white p-6 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-ivory-card text-emerald-teal">
                          <Icon className="h-5 w-5" />
                        </span>
                        <span className="rounded-full bg-rose-soft/75 px-3 py-1 font-sans text-[11px] font-semibold text-emerald-teal">
                          {item.badge}
                        </span>
                      </div>
                      <p className="mt-4 font-display text-xs uppercase tracking-wider text-rose-terracotta">
                        {item.period}
                      </p>
                      <h3 className="mt-1 font-serif text-2xl text-emerald-teal">
                        {item.institution}
                      </h3>
                      <p className="mt-1 font-sans text-xs font-semibold text-ink-primary">
                        {item.role}
                      </p>
                      <p className="mt-3 font-sans text-sm leading-relaxed text-ink-secondary">
                        {item.details}
                      </p>
                    </div>
                    <p className="mt-5 border-t border-emerald-teal/8 pt-3 font-sans text-xs text-ink-muted">
                      {item.location}
                    </p>
                  </div>
                );
              })}
            </div>

            <ProceduresAndRecognitions className="mt-12" />
          </section>

          {/* Sanctuary Suite Showcase & Trust Pillars */}
          <section className="mt-20 grid grid-cols-1 items-center gap-10 rounded-[28px] border border-emerald-teal/10 bg-white p-7 sm:p-10 lg:grid-cols-12">
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl lg:col-span-5">
              <Image
                src="/images/consultation-suite.jpg"
                alt="Serene private women's health consultation suite environment"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
            <div className="lg:col-span-7 space-y-5">
              <h2 className="font-serif text-3xl text-emerald-teal">
                What Patients Consistently Value
              </h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {VERIFIED_TRUST_HIGHLIGHTS.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl bg-alabaster p-4 border border-emerald-teal/8"
                  >
                    <h3 className="font-serif text-lg text-emerald-teal">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 font-sans text-xs leading-relaxed text-ink-secondary">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      </article>
    </>
  );
}
