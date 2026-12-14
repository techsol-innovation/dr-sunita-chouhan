import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, Clock, FileText, Video } from "lucide-react";
import {
  CLINIC_LOCATIONS,
  DOCTOR_PROFILE,
  PATIENT_FAQS,
} from "@/data/doctor-data";
import { FaqAccordion } from "@/components/FaqAccordion";
import { BookingTriggerButton } from "@/components/BookingTriggerButton";
import { FaqPageJsonLd } from "@/components/seo/JsonLd";
import { canonicalUrl } from "@/lib/seo-config";

export const metadata: Metadata = {
  title:
    "Patient Information, OPD Timings, Fees & FAQs | Dr. Sunita Chouhan Indore",
  description:
    "Consultation timings at Kokilaben Hospital Indore & Women's Care Clinic Vijay Nagar, estimated OPD fees (~₹1,000), report checklist, online video consults, and clinical FAQs.",
  alternates: { canonical: canonicalUrl("/patient-info") },
};

export default function PatientInfoPage() {
  return (
    <>
      <FaqPageJsonLd
        faqs={PATIENT_FAQS.map((f) => ({
          question: f.question,
          answer: f.answer,
        }))}
      />

      <section className="bg-alabaster py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex items-center gap-2 font-sans text-xs text-ink-muted"
          >
            <Link href="/" className="hover:text-emerald-teal">
              Home
            </Link>
            <span>/</span>
            <span className="text-emerald-teal font-medium">Patient Info</span>
          </nav>

          <div className="max-w-3xl">
            <p className="font-display text-xs font-medium tracking-[0.18em] uppercase text-rose-terracotta">
              Visitor &amp; Consultation Guide
            </p>
            <h1 className="mt-3 font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.06] text-emerald-teal">
              Patient Information &amp; FAQs
            </h1>
            <p className="mt-4 font-sans text-base leading-relaxed text-ink-secondary">
              Clear logistics, OPD hours, fee transparency, and preparation
              checklists for both Indore clinic locations and online second
              opinions.
            </p>
          </div>

          {/* 3-Card Preparation Strip */}
          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
            <div className="rounded-[24px] border border-emerald-teal/10 bg-white p-6">
              <Clock className="h-5 w-5 text-rose-terracotta" />
              <h2 className="mt-3 font-serif text-2xl text-emerald-teal">
                OPD Hours &amp; Fee Clarity
              </h2>
              <p className="mt-2 font-sans text-xs sm:text-sm leading-relaxed text-ink-secondary">
                <strong>Kokilaben Hospital (Nipania):</strong> Mon–Sat, 10:00
                AM – 6:00 PM ({DOCTOR_PROFILE.consultationFeeRange}).
                <br />
                <strong>Women&apos;s Care Clinic (Vijay Nagar):</strong> 10:30
                AM – 1:30 PM.
              </p>
            </div>

            <div className="rounded-[24px] border border-emerald-teal/10 bg-white p-6">
              <FileText className="h-5 w-5 text-rose-terracotta" />
              <h2 className="mt-3 font-serif text-2xl text-emerald-teal">
                What to Bring
              </h2>
              <ul className="mt-2 space-y-1.5 font-sans text-xs sm:text-sm text-ink-secondary">
                {[
                  "Recent pelvic ultrasound / Doppler scans",
                  "Blood work (CBC, Thyroid, HbA1c, AMH)",
                  "Previous surgical discharge summaries",
                  "Active medications & supplement list",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-teal" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[24px] border border-emerald-teal/10 bg-ivory-card p-6 flex flex-col justify-between">
              <div>
                <Video className="h-5 w-5 text-rose-terracotta" />
                <h2 className="mt-3 font-serif text-2xl text-emerald-teal">
                  Outstation Video Consults
                </h2>
                <p className="mt-2 font-sans text-xs sm:text-sm leading-relaxed text-ink-secondary">
                  Families traveling from Ujjain, Dewas, Ratlam, Bhopal, or
                  overseas can schedule a pre-travel report review before
                  planning hospital visits.
                </p>
              </div>
              <div className="mt-5">
                <BookingTriggerButton
                  label="Request Video Slot →"
                  mode="online"
                  className="w-full text-xs py-2.5"
                />
              </div>
            </div>
          </div>

          {/* Clinic Quick Directory */}
          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
            {CLINIC_LOCATIONS.map((loc) => (
              <div
                key={loc.id}
                className="rounded-2xl border border-emerald-teal/10 bg-white p-6"
              >
                <p className="font-display text-[11px] font-semibold tracking-wider uppercase text-rose-terracotta">
                  {loc.shortName}
                </p>
                <h3 className="mt-1 font-serif text-2xl text-emerald-teal">
                  {loc.name}
                </h3>
                <p className="mt-2 font-sans text-sm text-ink-secondary">
                  {loc.fullAddress}
                </p>
                <p className="mt-2 font-sans text-xs font-medium text-emerald-teal">
                  {loc.timings} • Call {loc.phone}
                </p>
              </div>
            ))}
          </div>

          {/* Comprehensive FAQ Section */}
          <div className="mt-14">
            <h2 className="mb-6 font-serif text-3xl text-emerald-teal">
              Frequently Asked Questions
            </h2>
            <FaqAccordion
              items={PATIENT_FAQS.map((f) => ({
                id: f.id,
                category: f.category,
                question: f.question,
                answer: f.answer,
              }))}
            />
          </div>
        </div>
      </section>
    </>
  );
}
