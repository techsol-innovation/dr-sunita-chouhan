"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Clock, MapPin, Phone } from "lucide-react";
import {
  CLINIC_LOCATIONS,
  DOCTOR_PROFILE,
  SOCIAL_LINKS,
  SPECIALIZATIONS,
} from "@/data/doctor-data";
import { LOCATION_PAGES, TREATMENTS } from "@/data/treatments-data";
import { BrandCrest } from "./BrandMark";
import { Scene } from "./motion/Scene";
import { EcgLine } from "./motion/Ecg";
import { SOCIAL_ICON_MAP } from "./icons/SocialIcons";
import { useBooking } from "./providers/BookingContext";

const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Experience", href: "/about#experience" },
  { label: "Services", href: "/specializations" },
  { label: "Patient Info", href: "/patient-info" },
  { label: "Testimonials", href: "/#testimonials" },
  { label: "Blog", href: "/articles" },
  { label: "Contact", href: "/contact" },
];

export function Footer() {
  const { openBooking } = useBooking();

  return (
    <footer className="relative bg-emerald-teal text-white">
      <Scene name="footer" start="top 92%">
      {/* The page's last heartbeat, along the top edge of the footer */}
      <div data-s="fecg" className="scene-in pointer-events-none absolute inset-x-0 top-0 h-8 -translate-y-1/2">
        <EcgLine className="h-full w-full" />
      </div>
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div data-s="fcol" className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <div data-s="fcrest" className="flex h-14 w-14 items-center justify-center rounded-full bg-alabaster p-1.5">
                <BrandCrest className="h-full w-full" />
              </div>
              <div>
                <p className="font-serif text-2xl font-semibold">{DOCTOR_PROFILE.name}</p>
                <p className="font-sans text-sm text-white/75">{DOCTOR_PROFILE.tagline}</p>
              </div>
            </div>
            <p className="mt-4 max-w-sm font-sans text-sm leading-relaxed text-white/75">
              {DOCTOR_PROFILE.credentials} — {DOCTOR_PROFILE.designation},
              Kokilaben Dhirubhai Ambani Hospital, Indore.
            </p>
            <p data-s="ftagline" className="mt-4 font-script text-2xl text-rose-soft">
              Healthy Women, Healthy Families, A Healthier Society.
            </p>
            <div className="mt-5 flex items-center gap-3">
              {SOCIAL_LINKS.map((s) => {
                const Icon = SOCIAL_ICON_MAP[s.id];
                const cls =
                  "flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-rose-terracotta";
                return s.url ? (
                  <a
                    key={s.id}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className={cls}
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ) : (
                  <span key={s.id} className={cls} title={s.label}>
                    <Icon className="h-4 w-4" />
                  </span>
                );
              })}
            </div>
          </div>

          <div data-s="fcol" className="lg:col-span-2">
            <h3 className="font-serif text-lg font-semibold">Quick Links</h3>
            <span data-s="fswoosh" className="swoosh mt-1 w-[60px]" />
            <ul className="mt-4 space-y-2.5 font-sans text-sm text-white/75">
              {QUICK_LINKS.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="transition-colors hover:text-rose-soft">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div data-s="fcol" className="lg:col-span-3">
            <h3 className="font-serif text-lg font-semibold">Our Services</h3>
            <span data-s="fswoosh" className="swoosh mt-1 w-[60px]" />
            <ul className="mt-4 space-y-2.5 font-sans text-sm text-white/75">
              {SPECIALIZATIONS.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/specializations/${s.slug}`}
                    className="transition-colors hover:text-rose-soft"
                  >
                    {s.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div data-s="fcol" className="space-y-4 lg:col-span-3">
            <h3 className="font-serif text-lg font-semibold">Contact</h3>
            <span data-s="fswoosh" className="swoosh -mt-3 w-[60px]" />
            {CLINIC_LOCATIONS.map((loc) => (
              <div key={loc.id} className="space-y-1.5 font-sans text-xs text-white/75">
                <p className="text-sm font-semibold text-white">{loc.shortName}</p>
                <p className="flex items-start gap-2 leading-relaxed">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-soft" />
                  {loc.fullAddress}
                </p>
                <p className="flex items-start gap-2">
                  <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-soft" />
                  {loc.timings}
                </p>
              </div>
            ))}
            <a
              href={`tel:${DOCTOR_PROFILE.phoneHref}`}
              className="flex items-center gap-2 font-sans text-sm font-medium text-rose-soft hover:text-white"
            >
              <Phone className="h-4 w-4" />
              {DOCTOR_PROFILE.phoneDisplay}
            </a>
            <a
              href={`tel:${DOCTOR_PROFILE.hospitalHelplineHref}`}
              className="flex items-center gap-2 font-sans text-xs text-white/75 hover:text-white"
            >
              <Phone className="h-3.5 w-3.5" />
              KDAH 24 Hrs: {DOCTOR_PROFILE.hospitalHelplineDisplay}
            </a>
            <button
              type="button"
              onClick={() => openBooking()}
              className="group inline-flex items-center gap-2 rounded-full bg-rose-terracotta px-5 py-2.5 font-sans text-sm font-semibold text-white transition-colors hover:bg-rose-hover"
            >
              Book Appointment
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>

        {/* Treatment, location and Hindi links: small, but they help search engines find every page */}
        <div data-s="fcol" className="mt-12 border-t border-white/15 pt-6 font-sans text-xs leading-relaxed text-white/70">
          <p>
            <span className="font-semibold text-white">Treatments: </span>
            {TREATMENTS.map((t, i) => (
              <React.Fragment key={t.slug}>
                {i > 0 && " • "}
                <Link href={`/treatments/${t.slug}`} className="hover:text-rose-soft">
                  {t.shortName}
                </Link>
              </React.Fragment>
            ))}
          </p>
          <p className="mt-2">
            <span className="font-semibold text-white">Clinics: </span>
            {LOCATION_PAGES.map((l, i) => (
              <React.Fragment key={l.slug}>
                {i > 0 && " • "}
                <Link href={`/locations/${l.slug}`} className="hover:text-rose-soft">
                  {l.name}
                </Link>
              </React.Fragment>
            ))}
            {" • "}
            <Link href="/hi" lang="hi" className="hover:text-rose-soft">
              हिंदी में पढ़ें
            </Link>
          </p>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-3 border-t border-white/15 pt-6 text-center font-sans text-xs text-white/60 sm:flex-row sm:text-left">
          <p>© 2026 {DOCTOR_PROFILE.name}. Indore, Madhya Pradesh.</p>
          <p>
            Educational medical content does not replace an individualized
            in-person clinical diagnosis.
          </p>
        </div>
      </div>
      </Scene>
    </footer>
  );
}
