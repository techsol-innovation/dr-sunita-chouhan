import type { Metadata } from "next";
import Link from "next/link";
import { Building2, Clock, ExternalLink, MapPin, Phone } from "lucide-react";
import { CLINIC_LOCATIONS, DOCTOR_PROFILE } from "@/data/doctor-data";
import { LOCATION_PAGES } from "@/data/treatments-data";
import { BookingTriggerButton } from "@/components/BookingTriggerButton";
import { canonicalUrl } from "@/lib/seo-config";

export const metadata: Metadata = {
  title: "Book an Appointment in Indore",
  description:
    "Book with Dr. Sunita Chouhan at Kokilaben Hospital, Nipania or Women's Care Clinic, Vijay Nagar, Indore. Call or WhatsApp +91 98260 66765.",
  alternates: { canonical: canonicalUrl("/contact") },
};

export default function ContactPage() {
  return (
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
          <span className="text-emerald-teal font-medium">
            Contact &amp; Clinics
          </span>
        </nav>

        <div className="max-w-3xl">
          <p className="font-display text-xs font-medium tracking-[0.18em] uppercase text-rose-terracotta">
            Indore Consultation Centers
          </p>
          <h1 className="mt-3 font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.06] text-emerald-teal">
            Appointments &amp; Clinic Locations
          </h1>
          <p className="mt-4 font-sans text-base leading-relaxed text-ink-secondary">
            Consultations are available in person at Kokilaben Dhirubhai Ambani
            Hospital (Nipania) and Women&apos;s Care Clinic (Vijay Nagar), as
            well as via scheduled online video calls. Because surgical schedules
            can shift, calling ahead is advised.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {CLINIC_LOCATIONS.map((loc) => (
            <div
              key={loc.id}
              className="rounded-[28px] border border-emerald-teal/12 bg-white p-7 sm:p-8 flex flex-col justify-between shadow-[0_18px_46px_-24px_rgba(21,60,59,0.14)]"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 font-display text-xs font-semibold uppercase tracking-wider text-rose-terracotta">
                    <Building2 className="h-4 w-4" />
                    <span>
                      {loc.id === "kdah" ? "Hospital OPD" : "Private Clinic"}
                    </span>
                  </span>
                  <span className="rounded-full bg-ivory-card px-3 py-1 font-sans text-[11px] font-medium text-emerald-teal">
                    Indore 452010
                  </span>
                </div>

                <h2 className="mt-4 font-serif text-2xl sm:text-3xl text-emerald-teal">
                  {loc.name}
                </h2>
                <p className="mt-1 font-sans text-xs font-medium text-ink-muted">
                  {loc.role}
                </p>

                <div className="mt-6 space-y-3.5 font-sans text-sm text-ink-secondary">
                  <p className="flex items-start gap-3">
                    <MapPin className="mt-1 h-4 w-4 shrink-0 text-rose-terracotta" />
                    <span>{loc.fullAddress}</span>
                  </p>
                  <p className="flex items-start gap-3">
                    <Clock className="mt-1 h-4 w-4 shrink-0 text-emerald-teal" />
                    <span>{loc.timings}</span>
                  </p>
                  <a
                    href={`tel:${DOCTOR_PROFILE.phoneHref}`}
                    className="flex items-center gap-3 font-medium text-emerald-teal hover:text-rose-terracotta"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-rose-terracotta" />
                    <span>{loc.phone}</span>
                  </a>
                </div>

                <p className="mt-5 rounded-xl bg-alabaster p-4 font-sans text-xs leading-relaxed text-ink-secondary border border-emerald-teal/8">
                  {loc.note}
                </p>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3 pt-5 border-t border-emerald-teal/10">
                <BookingTriggerButton
                  label={`Request ${loc.id === "kdah" ? "KDAH" : "Clinic"} Slot →`}
                  mode={loc.id}
                />
                {LOCATION_PAGES.filter((l) => l.clinicId === loc.id).map((l) => (
                  <Link
                    key={l.slug}
                    href={`/locations/${l.slug}`}
                    className="font-sans text-xs font-semibold text-emerald-teal underline-offset-4 hover:text-rose-terracotta hover:underline"
                  >
                    Clinic details &amp; directions
                  </Link>
                ))}
                {loc.id === "kdah" && (
                  <a
                    href={DOCTOR_PROFILE.kdahOfficialPortal}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-emerald-teal/18 px-5 py-3 font-sans text-xs font-medium text-emerald-teal hover:bg-ivory-card"
                  >
                    <span>KDAH Official Portal</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Direct Phone & Video Desk */}
        <div className="mt-10 rounded-[28px] bg-emerald-teal p-7 sm:p-10 text-white flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="font-display text-xs font-semibold tracking-[0.16em] uppercase text-rose-soft">
              Outstation &amp; Online Consultation Desk
            </p>
            <h2 className="mt-2 font-serif text-3xl">
              Need an Online Second Opinion?
            </h2>
            <p className="mt-2 max-w-xl font-sans text-sm text-white/80">
              Schedule a structured video review of your ultrasound, MRI, or
              fertility reports before visiting Indore.
            </p>
          </div>
          <BookingTriggerButton
            label="Book Online Video Consult →"
            mode="online"
            className="shrink-0"
          />
        </div>
      </div>
    </section>
  );
}
