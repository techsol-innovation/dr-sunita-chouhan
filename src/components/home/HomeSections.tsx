import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  Building2,
  Clock,
  MapPin,
  Quote,
  Stethoscope,
} from "lucide-react";
import {
  CLINIC_LOCATIONS,
  DOCTOR_PROFILE,
  PROCEDURES_PERFORMED,
  RECOGNITIONS,
} from "@/data/doctor-data";
import {
  GOOGLE_RATING,
  GOOGLE_REVIEWS,
  GOOGLE_REVIEWS_URL,
  GOOGLE_WRITE_REVIEW_URL,
} from "@/data/google-reviews";
import { ARTICLES } from "@/data/articles-data";
import { cn } from "@/lib/utils";
import { BookingTriggerButton } from "../BookingTriggerButton";
import { SectionTitle } from "./SpecializationStrip";
import { LeafSprig } from "./Decorations";
import { Scene } from "../motion/Scene";

// `motion` says how each value animates in (see the experience scene).
const STATS: {
  value: string;
  label: string;
  motion: Record<string, string>;
}[] = [
  {
    value: `${DOCTOR_PROFILE.experienceYears}+`,
    label: "Years of Experience",
    motion: { "data-kind": "count", "data-to": String(DOCTOR_PROFILE.experienceYears), "data-suffix": "+" },
  },
  {
    value: "2002",
    label: "Women's Care Clinic Since",
    motion: { "data-kind": "year", "data-from": "1975", "data-to": "2002" },
  },
  { value: "F.MAS", label: "Minimal Access Surgery (2014)", motion: { "data-kind": "scramble" } },
  { value: "FICOG", label: "Fellow, ICOG", motion: { "data-kind": "scramble" } },
];

export function ExperienceSection() {
  return (
    <Scene name="experience">
    <section className="overflow-hidden bg-white py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle>Experience &amp; Expertise</SectionTitle>
        <p data-s="copy" className="mx-auto mt-4 max-w-2xl text-center font-sans text-[15px] text-ink-secondary">
          From MGM Medical College, Indore to leading laparoscopic, high-risk
          obstetric and infertility units across the city.
        </p>

        <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {STATS.map((s, i) => (
            <div
              key={s.label}
              data-s="stat"
              className={cn(
                "rounded-2xl px-5 py-6 text-center",
                i % 2 === 0 ? "bg-blush-card" : "bg-sage-card"
              )}
            >
              <p
                data-s="stat-value"
                {...s.motion}
                className="font-serif text-3xl font-bold tabular-nums text-emerald-teal sm:text-4xl"
              >
                {s.value}
              </p>
              <p className="mt-1 font-sans text-sm text-ink-secondary">{s.label}</p>
            </div>
          ))}
        </div>

        <div data-s="cta" className="mt-8 text-center">
          <Link
            href="/about#experience"
            className="inline-flex items-center gap-1.5 font-sans text-sm font-semibold text-emerald-teal underline-offset-4 hover:text-rose-terracotta hover:underline"
          >
            Full career, procedures &amp; qualifications
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
    </Scene>
  );
}

/** Procedures performed and recognitions (shown on the About page). */
export function ProceduresAndRecognitions({ className }: { className?: string }) {
  return (
    <div className={className}>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          <div className="rounded-3xl bg-sage-card p-7 sm:p-8">
            <h3 className="flex items-center gap-2 font-serif text-2xl font-semibold text-emerald-teal">
              <Stethoscope className="h-5 w-5 text-sage" />
              Procedures Performed
            </h3>
            <div className="mt-5 flex flex-wrap gap-2.5">
              {PROCEDURES_PERFORMED.map((p) => (
                <span
                  key={p}
                  className="rounded-full bg-white px-4 py-2 font-sans text-sm text-ink-primary shadow-sm"
                >
                  {p}
                </span>
              ))}
            </div>
          </div>
          <div className="rounded-3xl bg-blush-card p-7 sm:p-8">
            <h3 className="flex items-center gap-2 font-serif text-2xl font-semibold text-emerald-teal">
              <Award className="h-5 w-5 text-rose-terracotta" />
              Recognitions
            </h3>
            <ul className="mt-5 space-y-3">
              {RECOGNITIONS.map((r) => (
                <li key={r.event} className="flex items-start gap-3">
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-rose-terracotta" />
                  <span className="font-sans text-sm text-ink-secondary">
                    <strong className="font-semibold text-emerald-teal">{r.title}</strong>{" "}
                    — {r.event}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-5 border-t border-rose-terracotta/20 pt-4 font-sans text-sm text-ink-secondary">
              <strong className="font-semibold text-emerald-teal">Memberships:</strong>{" "}
              {DOCTOR_PROFILE.membershipShort.join(" • ")}
            </p>
          </div>
        </div>
    </div>
  );
}

export function TestimonialsSection() {
  return (
    <Scene name="testimonials">
    <section
      id="testimonials"
      className="relative scroll-mt-28 overflow-hidden bg-alabaster py-14 sm:py-20"
    >
      <LeafSprig className="pointer-events-none absolute -right-6 top-8 hidden h-28 w-28 -scale-x-100 opacity-70 md:block" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle>What Patients Say</SectionTitle>

        {/* Google rating summary */}
        <div className="mt-6 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
          <a
            href={GOOGLE_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-s="rating"
            className="inline-flex items-center gap-3 rounded-full bg-white px-5 py-2.5 shadow-sm transition-shadow hover:shadow-md"
          >
            <GoogleG className="h-6 w-6" />
            <span
              data-to={GOOGLE_RATING.rating}
              data-decimals="1"
              className="font-serif text-2xl font-bold tabular-nums text-emerald-teal"
            >
              {GOOGLE_RATING.rating.toFixed(1)}
            </span>
            <Stars rating={Math.round(GOOGLE_RATING.rating)} className="h-4 w-4" />
            <span className="font-sans text-sm text-ink-secondary">
              <span data-to={GOOGLE_RATING.count} className="tabular-nums">
                {GOOGLE_RATING.count}
              </span>{" "}
              Google reviews
            </span>
          </a>
          <a
            data-s="write"
            href={GOOGLE_WRITE_REVIEW_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-sans text-sm font-semibold text-emerald-teal underline-offset-4 hover:text-rose-terracotta hover:underline"
          >
            Write a review on Google
          </a>
        </div>

        {/* One row that loops left to right; pauses on hover. The second copy
            of the list only exists to make the loop seamless. */}
        <div data-s="marquee" className="marquee mt-8 -mx-4 overflow-hidden py-4 [mask-image:linear-gradient(to_right,transparent,#000_6%,#000_94%,transparent)] sm:mt-10 sm:-mx-6 lg:-mx-8">
          <div className="marquee-track flex w-max">
          {[0, 1].map((copy) =>
          GOOGLE_REVIEWS.map((r, i) => (
            <div
              key={`${copy}-${r.author}`}
              aria-hidden={copy === 1 || undefined}
              className="w-[300px] shrink-0 px-3 sm:w-[380px]"
            >
            <figure
              className={cn(
                "flex h-full flex-col rounded-3xl p-6 shadow-[0_14px_30px_-22px_rgba(31,78,78,0.45)] sm:p-7",
                i % 2 === 0 ? "bg-blush-card" : "bg-sage-card"
              )}
            >
              <div className="flex items-center justify-between">
                <Stars rating={r.rating} className="h-4 w-4" />
                <Quote className="h-6 w-6 text-rose-terracotta/60" />
              </div>
              <blockquote className="mt-4 line-clamp-5 flex-1 whitespace-pre-line font-sans text-sm leading-relaxed text-ink-secondary">
                {r.text}
              </blockquote>
              <figcaption className="mt-5 flex items-center gap-3 border-t border-emerald-teal/10 pt-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white font-serif text-base font-semibold text-emerald-teal">
                  {r.author.charAt(0)}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-sans text-sm font-semibold text-emerald-teal">
                    {r.author}
                  </span>
                  <span className="block font-sans text-xs text-ink-muted">
                    Google review • {r.month}
                  </span>
                </span>
                <GoogleG className="h-5 w-5 shrink-0" />
              </figcaption>
            </figure>
            </div>
          ))
          )}
          </div>
        </div>

        <div data-s="cta" className="mt-8 text-center">
          <a
            href={GOOGLE_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-emerald-teal/20 px-6 py-3 font-sans text-sm font-semibold text-emerald-teal transition-colors hover:bg-blush-card"
          >
            Read all {GOOGLE_RATING.count} reviews on Google <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
    </Scene>
  );
}

function Stars({ rating, className }: { rating: number; className?: string }) {
  return (
    <span className="inline-flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`} role="img">
      {[1, 2, 3, 4, 5].map((n) => (
        <svg key={n} data-s="star" viewBox="0 0 12 12" className={className} aria-hidden="true">
          <path
            d="M6 .6 2.6 11.1l8.8-6.4H.6l8.8 6.4Z"
            fill={n <= rating ? "#FABB05" : "#E3DCD6"}
            stroke={n <= rating ? "#FABB05" : "#E3DCD6"}
            strokeLinejoin="round"
          />
        </svg>
      ))}
    </span>
  );
}

/** Google "G" mark, used to attribute reviews to Google. */
function GoogleG({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-label="Google" role="img">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  );
}

export function BlogPreviewSection() {
  const featured = ARTICLES.slice(0, 3);
  return (
    <section className="overflow-hidden bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle>From the Blog</SectionTitle>
        <div className="mt-8 sm:mt-10 -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-3 [scrollbar-width:none] sm:-mx-6 sm:px-6 md:mx-0 md:grid md:overflow-visible md:px-0 md:pb-0 md:grid-cols-3 md:gap-6">
          {featured.map((a, i) => (
            <Link
              key={a.slug}
              href={`/articles/${a.slug}`}
              className="group flex w-[82%] shrink-0 snap-start md:w-auto flex-col rounded-3xl border border-emerald-teal/10 bg-alabaster p-6 transition-all sm:p-7 hover:-translate-y-1 hover:shadow-[0_18px_34px_-20px_rgba(31,78,78,0.45)]"
            >
              <span
                className={cn(
                  "self-start rounded-full px-3 py-1 font-sans text-xs font-semibold text-emerald-teal",
                  i % 2 === 0 ? "bg-rose-soft" : "bg-sage-soft"
                )}
              >
                {a.category}
              </span>
              <h3 className="mt-4 font-serif text-xl font-semibold leading-snug text-emerald-teal transition-colors group-hover:text-rose-terracotta">
                {a.title}
              </h3>
              <p className="mt-2 flex-1 font-sans text-sm leading-relaxed text-ink-secondary">
                {a.subtitle}
              </p>
              <div className="mt-6 flex items-center justify-between border-t border-emerald-teal/10 pt-4 font-sans text-xs">
                <span className="inline-flex items-center gap-1.5 text-ink-muted">
                  <BookOpen className="h-3.5 w-3.5 text-rose-terracotta" />
                  {a.readTime}
                </span>
                <span className="inline-flex items-center gap-1 font-semibold text-emerald-teal">
                  Read <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link
            href="/articles"
            className="inline-flex items-center gap-2 rounded-full border border-emerald-teal/20 px-6 py-3 font-sans text-sm font-semibold text-emerald-teal transition-colors hover:bg-blush-card"
          >
            View All Articles <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export function ClinicsSection() {
  return (
    <Scene name="clinics">
    <section className="bg-alabaster py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle>Where to Consult</SectionTitle>
        <div className="relative mt-10 grid grid-cols-1 gap-6 md:mt-20 md:grid-cols-2">
          <ClinicRoute />
          {CLINIC_LOCATIONS.map((loc, i) => (
            <div
              key={loc.id}
              data-s="clinic"
              className={cn(
                "flex flex-col rounded-3xl p-7 sm:p-8",
                i === 0 ? "bg-sage-card" : "bg-blush-card"
              )}
            >
              <span className="inline-flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-wider text-rose-terracotta">
                <Building2 className="h-4 w-4" />
                {loc.id === "kdah" ? "Hospital OPD" : "Private Clinic"}
              </span>
              <h3 className="mt-3 font-serif text-2xl font-semibold text-emerald-teal">
                {loc.name}
              </h3>
              <p className="mt-4 flex items-start gap-2.5 font-sans text-sm text-ink-secondary">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-rose-terracotta" />
                {loc.fullAddress}
              </p>
              <p className="mt-2.5 flex items-start gap-2.5 font-sans text-sm text-ink-secondary">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-sage" />
                {loc.timings}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <BookingTriggerButton label="Book Here" mode={loc.id} />
                <Link
                  href="/contact"
                  className="inline-flex items-center rounded-full border border-emerald-teal/20 bg-white px-6 py-3 font-sans text-sm font-medium text-emerald-teal hover:bg-alabaster"
                >
                  Directions
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
    </Scene>
  );
}

/**
 * Dotted road arching from one clinic card to the other, with a pin at each
 * end and a small heart travelling along it (animated by the clinics scene).
 */
function ClinicRoute() {
  return (
    <div
      data-s="route"
      aria-hidden="true"
      className="pointer-events-none absolute -top-14 left-1/4 hidden aspect-[400/70] w-1/2 md:block"
    >
      <svg viewBox="0 0 400 70" className="h-full w-full overflow-visible">
        <path
          id="clinic-route"
          data-s="road"
          d="M14 62 Q200 -26 386 62"
          fill="none"
          stroke="currentColor"
          className="text-rose-terracotta/55"
          strokeWidth={2}
          strokeDasharray="2 7"
          strokeLinecap="round"
        />
        <g data-s="traveler" opacity="0">
          <circle r="9" fill="#fff" />
          <path
            d="M0 4.2C-4.6 1-6.4-1.3-6.4-3.4c0-1.7 1.3-3 2.9-3 1.1 0 2.1.6 2.5 1.6.4-1 1.4-1.6 2.5-1.6 1.6 0 2.9 1.3 2.9 3 0 2.1-1.8 4.4-6.4 7.6Z"
            fill="#D0707A"
          />
        </g>
      </svg>
      <MapPin data-s="pin" className="absolute -bottom-1 left-0 h-6 w-6 -translate-x-1/4 fill-rose-soft text-rose-terracotta" />
      <MapPin data-s="pin" className="absolute right-0 -bottom-1 h-6 w-6 translate-x-1/4 fill-sage-soft text-emerald-teal" />
    </div>
  );
}
