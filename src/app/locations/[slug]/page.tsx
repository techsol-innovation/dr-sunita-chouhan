import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Clock, MapPin, Navigation, Phone } from "lucide-react";
import {
  CLINIC_LOCATIONS,
  DOCTOR_PROFILE,
  SPECIALIZATIONS,
} from "@/data/doctor-data";
import { LOCATION_PAGES, NEARBY_CITIES, TREATMENTS } from "@/data/treatments-data";
import { BookingTriggerButton } from "@/components/BookingTriggerButton";
import { FaqAccordion } from "@/components/FaqAccordion";
import { LocationJsonLd } from "@/components/seo/JsonLd";
import { canonicalUrl, OG_IMAGES, twitterCard } from "@/lib/seo-config";

export function generateStaticParams() {
  return LOCATION_PAGES.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const location = LOCATION_PAGES.find((l) => l.slug === slug);
  if (!location) return {};

  const url = canonicalUrl(`/locations/${location.slug}`);
  return {
    title: { absolute: location.seoTitle },
    description: location.seoDescription,
    alternates: { canonical: url },
    openGraph: {
      title: location.seoTitle,
      description: location.seoDescription,
      url,
      type: "website",
      images: OG_IMAGES,
    },
    twitter: twitterCard(location.seoTitle, location.seoDescription),
  };
}

/** The page never awaits `params`; slug content streams in inside <Suspense>. */
export default function LocationPageRoute({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <section className="bg-alabaster py-14 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Suspense fallback={<LocationSkeleton />}>
          <LocationDetails params={params} />
        </Suspense>
      </div>
    </section>
  );
}

function LocationSkeleton() {
  return (
    <div aria-hidden="true" className="animate-pulse">
      <div className="mb-8 h-3 w-48 rounded-full bg-emerald-teal/10" />
      <div className="h-12 w-2/3 rounded-2xl bg-emerald-teal/10" />
      <div className="mt-4 h-4 w-full rounded-full bg-emerald-teal/8" />
      <div className="mt-10 h-56 rounded-[28px] bg-white" />
    </div>
  );
}

async function LocationDetails({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const location = LOCATION_PAGES.find((l) => l.slug === slug);
  const clinic = CLINIC_LOCATIONS.find((c) => c.id === location?.clinicId);
  if (!location || !clinic) notFound();

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${clinic.name}, ${clinic.fullAddress}`
  )}`;
  // Surgery and delivery happen at the hospital; the clinic is for consultations.
  const treatmentLinks =
    location.clinicId === "kdah"
      ? TREATMENTS
      : TREATMENTS.filter((t) =>
          ["iui-treatment-indore", "normal-delivery-indore", "fibroid-treatment-indore", "endometriosis-treatment-indore"].includes(t.slug)
        );

  return (
    <>
      <LocationJsonLd location={location} />

      <nav
        aria-label="Breadcrumb"
        className="mb-8 flex items-center gap-2 font-sans text-xs text-ink-muted"
      >
        <Link href="/" className="hover:text-emerald-teal">
          Home
        </Link>
        <span>/</span>
        <Link href="/contact" className="hover:text-emerald-teal">
          Contact
        </Link>
        <span>/</span>
        <span className="font-medium text-emerald-teal">{location.area}</span>
      </nav>

      <h1 className="font-serif text-4xl leading-[1.08] text-emerald-teal sm:text-5xl">
        {location.name}
      </h1>
      <p className="mt-4 max-w-3xl font-sans text-base leading-relaxed text-ink-secondary">
        {location.intro}
      </p>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <div className="rounded-[28px] border border-emerald-teal/12 bg-white p-7 sm:p-8">
          <h2 className="font-serif text-2xl text-emerald-teal">{clinic.name}</h2>
          <div className="mt-5 space-y-3.5 font-sans text-sm text-ink-secondary">
            <p className="flex items-start gap-3">
              <MapPin className="mt-1 h-4 w-4 shrink-0 text-rose-terracotta" />
              <span>{clinic.fullAddress}</span>
            </p>
            <p className="flex items-start gap-3">
              <Clock className="mt-1 h-4 w-4 shrink-0 text-emerald-teal" />
              <span>{clinic.timings}</span>
            </p>
            <a
              href={`tel:${DOCTOR_PROFILE.phoneHref}`}
              className="flex items-center gap-3 font-medium text-emerald-teal hover:text-rose-terracotta"
            >
              <Phone className="h-4 w-4 shrink-0 text-rose-terracotta" />
              {DOCTOR_PROFILE.phoneDisplay}
            </a>
          </div>
          <div className="mt-6 flex flex-wrap gap-3 border-t border-emerald-teal/10 pt-5">
            <BookingTriggerButton label="Book Appointment" mode={clinic.id as "kdah" | "womens-care"} />
            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-emerald-teal/20 px-5 py-3 font-sans text-xs font-medium text-emerald-teal hover:bg-ivory-card"
            >
              <Navigation className="h-3.5 w-3.5" />
              Get Directions
            </a>
          </div>
        </div>

        <div className="rounded-[28px] bg-sage-card p-7">
          <h2 className="font-serif text-xl text-emerald-teal">Convenient from</h2>
          <p className="mt-3 font-sans text-sm leading-relaxed text-ink-secondary">
            {location.nearbyAreas.join(" • ")}
          </p>
          <h2 className="mt-6 font-serif text-xl text-emerald-teal">
            Patients from outside Indore
          </h2>
          <p className="mt-3 font-sans text-sm leading-relaxed text-ink-secondary">
            Coming from {NEARBY_CITIES.join(", ")}? Call or WhatsApp ahead to book a
            fixed time, or start with an online video consultation.
          </p>
        </div>
      </div>

      <section className="mt-12">
        <h2 className="font-serif text-3xl text-emerald-teal">Care available here</h2>
        <div className="mt-5 flex flex-wrap gap-2.5">
          {SPECIALIZATIONS.map((s) => (
            <Link
              key={s.slug}
              href={`/specializations/${s.slug}`}
              className="rounded-full bg-white px-4 py-2 font-sans text-sm text-emerald-teal shadow-sm hover:text-rose-terracotta"
            >
              {s.shortTitle}
            </Link>
          ))}
          {treatmentLinks.map((t) => (
            <Link
              key={t.slug}
              href={`/treatments/${t.slug}`}
              className="rounded-full bg-blush-card px-4 py-2 font-sans text-sm text-emerald-teal hover:text-rose-terracotta"
            >
              {t.shortName}
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="mb-5 font-serif text-3xl text-emerald-teal">Common Questions</h2>
        <FaqAccordion items={location.faqs} />
      </section>
    </>
  );
}
