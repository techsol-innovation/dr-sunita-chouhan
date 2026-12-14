import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, Clock, Stethoscope } from "lucide-react";
import { DOCTOR_PROFILE, SPECIALIZATIONS } from "@/data/doctor-data";
import { TREATMENTS } from "@/data/treatments-data";
import { BookingTriggerButton } from "@/components/BookingTriggerButton";
import { FaqAccordion } from "@/components/FaqAccordion";
import { TreatmentJsonLd } from "@/components/seo/JsonLd";
import { canonicalUrl, OG_IMAGES, twitterCard } from "@/lib/seo-config";

export function generateStaticParams() {
  return TREATMENTS.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const treatment = TREATMENTS.find((t) => t.slug === slug);
  if (!treatment) return {};

  const url = canonicalUrl(`/treatments/${treatment.slug}`);
  return {
    // seoTitle already carries the doctor's name, so skip the layout template.
    title: { absolute: treatment.seoTitle },
    description: treatment.seoDescription,
    alternates: { canonical: url },
    openGraph: {
      title: treatment.seoTitle,
      description: treatment.seoDescription,
      url,
      type: "article",
      images: OG_IMAGES,
    },
    twitter: twitterCard(treatment.seoTitle, treatment.seoDescription),
  };
}

/**
 * Like the specialization pages, the page never awaits `params`: the frame is
 * shared by every treatment link and the slug-specific content streams in
 * inside <Suspense>.
 */
export default function TreatmentPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <article className="bg-alabaster py-14 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Suspense fallback={<TreatmentSkeleton />}>
          <TreatmentDetails params={params} />
        </Suspense>
      </div>
    </article>
  );
}

function TreatmentSkeleton() {
  return (
    <div aria-hidden="true" className="animate-pulse">
      <div className="mb-8 h-3 w-56 rounded-full bg-emerald-teal/10" />
      <div className="h-12 w-3/4 rounded-2xl bg-emerald-teal/10" />
      <div className="mt-8 h-32 rounded-[24px] bg-white" />
      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="h-48 rounded-[24px] bg-ivory-card" />
        <div className="h-48 rounded-[24px] bg-sage-card" />
      </div>
    </div>
  );
}

async function TreatmentDetails({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const treatment = TREATMENTS.find((t) => t.slug === slug);
  if (!treatment) notFound();

  const specialty = SPECIALIZATIONS.find(
    (s) => s.slug === treatment.specialtySlug
  );
  const related = TREATMENTS.filter(
    (t) => t.specialtySlug === treatment.specialtySlug && t.slug !== treatment.slug
  );

  return (
    <>
      <TreatmentJsonLd
        treatment={treatment}
        specialtyName={specialty?.shortTitle ?? "Specializations"}
      />

      <nav
        aria-label="Breadcrumb"
        className="mb-8 flex flex-wrap items-center gap-2 font-sans text-xs text-ink-muted"
      >
        <Link href="/" className="hover:text-emerald-teal">
          Home
        </Link>
        <span>/</span>
        {specialty && (
          <>
            <Link
              href={`/specializations/${specialty.slug}`}
              className="hover:text-emerald-teal"
            >
              {specialty.shortTitle}
            </Link>
            <span>/</span>
          </>
        )}
        <span className="font-medium text-emerald-teal">{treatment.shortName}</span>
      </nav>

      <header>
        <h1 className="font-serif text-4xl leading-[1.08] text-emerald-teal sm:text-5xl">
          {treatment.name}
        </h1>
        <p className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-emerald-teal/10 bg-white px-4 py-2 font-sans text-xs text-emerald-teal">
          <Stethoscope className="h-3.5 w-3.5 text-rose-terracotta" />
          {DOCTOR_PROFILE.name} ({DOCTOR_PROFILE.credentials})
        </p>
      </header>

      {/* Direct answer first, for readers and AI answer engines */}
      <section className="mt-8 rounded-[24px] border border-rose-terracotta/25 bg-white p-6 sm:p-7">
        <p className="font-sans text-[15.5px] leading-[1.75] text-ink-primary">
          {treatment.quickAnswer}
        </p>
      </section>

      <section className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="rounded-[24px] bg-ivory-card p-6 sm:p-7">
          <h2 className="font-serif text-2xl text-emerald-teal">
            {treatment.whoNeedsHeading}
          </h2>
          <ul className="mt-4 space-y-3">
            {treatment.whoNeeds.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 font-sans text-sm leading-relaxed text-ink-secondary"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-rose-terracotta" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-[24px] bg-sage-card p-6 sm:p-7">
          <h2 className="font-serif text-2xl text-emerald-teal">{treatment.howHeading}</h2>
          <ol className="mt-4 space-y-3">
            {treatment.how.map((step, i) => (
              <li
                key={step}
                className="flex items-start gap-3 font-sans text-sm leading-relaxed text-ink-secondary"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white font-semibold text-emerald-teal">
                  {i + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mt-6 flex items-start gap-3 rounded-[24px] border border-emerald-teal/10 bg-white p-6">
        <Clock className="mt-1 h-5 w-5 shrink-0 text-rose-terracotta" />
        <div>
          <h2 className="font-serif text-xl text-emerald-teal">Recovery</h2>
          <p className="mt-1 font-sans text-sm leading-relaxed text-ink-secondary">
            {treatment.recovery}
          </p>
        </div>
      </section>

      <section className="mt-12">
        <h2 className="mb-5 font-serif text-3xl text-emerald-teal">Common Questions</h2>
        <FaqAccordion items={treatment.faqs} />
      </section>

      <section className="mt-12 flex flex-col gap-5 rounded-[26px] bg-emerald-teal p-7 text-white sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <div>
          <h2 className="font-serif text-2xl">Consult Dr. Sunita Chouhan in Indore</h2>
          <p className="mt-1 font-sans text-sm text-white/80">
            Kokilaben Hospital, Nipania • Women&apos;s Care Clinic, Vijay Nagar •{" "}
            {DOCTOR_PROFILE.phoneDisplay}
          </p>
        </div>
        <BookingTriggerButton
          label="Book Appointment"
          concern={specialty?.title}
          className="shrink-0"
        />
      </section>

      {(related.length > 0 || specialty) && (
        <section className="mt-12 border-t border-emerald-teal/10 pt-8">
          <h2 className="font-serif text-2xl text-emerald-teal">Related</h2>
          <div className="mt-4 flex flex-wrap gap-2.5">
            {specialty && (
              <Link
                href={`/specializations/${specialty.slug}`}
                className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 font-sans text-sm text-emerald-teal hover:text-rose-terracotta"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                {specialty.shortTitle}
              </Link>
            )}
            {related.map((t) => (
              <Link
                key={t.slug}
                href={`/treatments/${t.slug}`}
                className="rounded-full bg-white px-4 py-2 font-sans text-sm text-emerald-teal hover:text-rose-terracotta"
              >
                {t.shortName}
              </Link>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
