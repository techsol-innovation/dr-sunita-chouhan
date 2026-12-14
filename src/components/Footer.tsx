"use client";

import React from "react";
import Link from "next/link";
import { Clock, MapPin, Phone } from "lucide-react";
import {
  CLINIC_LOCATIONS,
  DOCTOR_PROFILE,
  SPECIALIZATIONS,
} from "@/data/doctor-data";
import { BrandCrest } from "./BrandMark";
import { useBooking } from "./providers/BookingContext";

export function Footer() {
  const { openBooking } = useBooking();

  return (
    <footer className="bg-emerald-deep text-[#F4EFEA] border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-18">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Identity */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-alabaster p-1.5">
                <BrandCrest className="h-full w-full" />
              </div>
              <div>
                <p className="font-serif text-2xl text-white">
                  {DOCTOR_PROFILE.name}
                </p>
                <p className="font-sans text-xs text-rose-soft">
                  {DOCTOR_PROFILE.credentials}
                </p>
              </div>
            </div>

            <p className="mt-4 max-w-sm font-sans text-sm leading-relaxed text-white/75">
              Consultant in Obstetrics, Gynaecology, Minimally Invasive
              Laparoscopic Surgery &amp; Infertility Care in Indore, Madhya
              Pradesh.
            </p>

            <p className="mt-5 font-serif italic text-xl text-rose-soft/90">
              “{DOCTOR_PROFILE.signatureQuote}”
            </p>

            <button
              type="button"
              onClick={() => openBooking()}
              className="mt-6 inline-flex items-center rounded-full bg-rose-terracotta px-5 py-2.5 font-sans text-xs font-medium text-white transition-colors hover:bg-rose-hover"
            >
              Book Appointment →
            </button>
          </div>

          {/* Navigation & Specialties */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-xs font-semibold tracking-[0.14em] uppercase text-rose-soft">
              Pages
            </h3>
            <ul className="mt-4 space-y-2.5 font-sans text-sm text-white/75">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="hover:text-white transition-colors"
                >
                  About &amp; Credentials
                </Link>
              </li>
              <li>
                <Link
                  href="/specializations"
                  className="hover:text-white transition-colors"
                >
                  All Specializations
                </Link>
              </li>
              <li>
                <Link
                  href="/articles"
                  className="hover:text-white transition-colors"
                >
                  Articles &amp; Thoughts
                </Link>
              </li>
              <li>
                <Link
                  href="/patient-info"
                  className="hover:text-white transition-colors"
                >
                  Patient Guide &amp; FAQs
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-white transition-colors"
                >
                  Clinic Locations
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-display text-xs font-semibold tracking-[0.14em] uppercase text-rose-soft">
              Treatments (Indore)
            </h3>
            <ul className="mt-4 space-y-2.5 font-sans text-sm text-white/75">
              {SPECIALIZATIONS.map((spec) => (
                <li key={spec.slug}>
                  <Link
                    href={`/specializations/${spec.slug}`}
                    className="hover:text-white transition-colors"
                  >
                    {spec.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Verified Indore Locations */}
          <div className="lg:col-span-3 space-y-5">
            <h3 className="font-display text-xs font-semibold tracking-[0.14em] uppercase text-rose-soft">
              Indore Consultation Desks
            </h3>
            {CLINIC_LOCATIONS.map((loc) => (
              <div
                key={loc.id}
                className="space-y-1.5 border-l border-white/15 pl-3.5 text-xs font-sans text-white/80"
              >
                <p className="font-semibold text-white">{loc.shortName}</p>
                <p className="flex items-start gap-1.5 leading-relaxed text-white/70">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-soft" />
                  <span>{loc.fullAddress}</span>
                </p>
                <p className="flex items-center gap-1.5 text-white/70">
                  <Clock className="h-3.5 w-3.5 shrink-0 text-rose-soft" />
                  <span>{loc.timings}</span>
                </p>
              </div>
            ))}
            <a
              href={`tel:${DOCTOR_PROFILE.phoneHref}`}
              className="inline-flex items-center gap-2 font-sans text-sm font-medium text-rose-soft hover:text-white"
            >
              <Phone className="h-4 w-4" />
              <span>{DOCTOR_PROFILE.phoneDisplay}</span>
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-center font-sans text-xs text-white/55 sm:flex-row sm:text-left">
          <p>© 2026 {DOCTOR_PROFILE.name}. Indore, Madhya Pradesh.</p>
          <p>
            Educational medical content does not replace an individualized
            in-person clinical diagnosis.
          </p>
        </div>
      </div>
    </footer>
  );
}
