import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, Clock, Stethoscope } from "lucide-react";
import { DOCTOR_PROFILE, SPECIALIZATIONS } from "@/data/doctor-data";
import { ARTICLES } from "@/data/articles-data";
import { TREATMENTS } from "@/data/treatments-data";
import { BookingTriggerButton } from "@/components/BookingTriggerButton";
import { FaqAccordion } from "@/components/FaqAccordion";
import { SpecializationJsonLd } from "@/components/seo/JsonLd";
import { canonicalUrl, OG_IMAGES, twitterCard } from "@/lib/seo-config";

export function generateStaticParams() {
  return SPECIALIZATIONS.map((spec) => ({ slug: spec.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const spec = SPECIALIZATIONS.find((s) => s.slug === slug);
  if (!spec) return {};

  return {
    // seoTitle already carries the doctor's name, so skip the layout template.
    title: { absolute: spec.seoTitle },
    description: spec.seoDescription,
    keywords: spec.keywords,
    alternates: { canonical: canonicalUrl(`/specializations/${spec.slug}`) },
    openGraph: {
      title: spec.seoTitle,
      description: spec.seoDescription,
      url: canonicalUrl(`/specializations/${spec.slug}`),
      type: "article",
      images: OG_IMAGES,
    },
    twitter: twitterCard(spec.seoTitle, spec.seoDescription),
  };
}

/**
 * The page itself never awaits `params`: the article frame and back link form
 * a shell shared by every specialization link (instant navigation), and the
 * slug-specific content streams in inside <Suspense>.
 */
export default function SpecializationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <article className="bg-alabaster py-14 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Suspense fallback={<SpecializationSkeleton />}>
          <SpecializationDetails params={params} />
        </Suspense>

        <div className="mt-14 pt-8 border-t border-emerald-teal/10">
          <Link
            href="/specializations"
            className="inline-flex items-center gap-2 font-sans text-sm font-medium text-emerald-teal hover:text-rose-terracotta"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to all specializations</span>
          </Link>
        </div>
      </div>
    </article>
  );
}

function SpecializationSkeleton() {
  return (
    <div aria-hidden="true" className="animate-pulse">
      <div className="mb-8 h-3 w-56 rounded-full bg-emerald-teal/10" />
      <div className="h-3 w-40 rounded-full bg-rose-terracotta/20" />
      <div className="mt-4 h-12 w-3/4 rounded-2xl bg-emerald-teal/10" />
      <div className="mt-5 h-4 w-full rounded-full bg-emerald-teal/8" />
      <div className="mt-2 h-4 w-5/6 rounded-full bg-emerald-teal/8" />
      <div className="mt-10 h-32 rounded-[24px] bg-white" />
      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="h-56 rounded-[24px] bg-ivory-card" />
        <div className="h-56 rounded-[24px] bg-sage-card" />
      </div>
    </div>
  );
}

async function SpecializationDetails({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const spec = SPECIALIZATIONS.find((s) => s.slug === slug);

  if (!spec) notFound();

  const relatedArticles = ARTICLES.filter(
    (a) => a.relatedSpecialtySlug === spec.slug
  );
  const relatedTreatments = TREATMENTS.filter(
    (t) => t.specialtySlug === spec.slug
  );

  return (
    <>
      <SpecializationJsonLd spec={spec} />

      <div>
        <div>
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex items-center gap-2 font-sans text-xs text-ink-muted"
          >
            <Link href="/" className="hover:text-emerald-teal">
              Home
            </Link>
            <span>/</span>
            <Link href="/specializations" className="hover:text-emerald-teal">
              Specializations
            </Link>
            <span>/</span>
            <span className="text-emerald-teal font-medium">
              {spec.shortTitle}
            </span>
          </nav>

          <header>
            <p className="font-display text-xs font-medium tracking-[0.18em] uppercase text-rose-terracotta">
              {spec.subtitle} • Indore
            </p>
            <h1 className="mt-3 font-serif text-4xl sm:text-5xl lg:text-[54px] leading-[1.06] text-emerald-teal">
              {spec.title}
            </h1>
            <p className="mt-4 font-sans text-base sm:text-lg leading-relaxed text-ink-secondary">
              {spec.description}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-4 text-xs font-sans text-ink-muted">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 border border-emerald-teal/10 text-emerald-teal">
                <Clock className="h-3.5 w-3.5 text-rose-terracotta" />
                <span>{spec.recoveryNote}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 border border-emerald-teal/10 text-emerald-teal">
                <Stethoscope className="h-3.5 w-3.5 text-rose-terracotta" />
                <span>{DOCTOR_PROFILE.name} ({DOCTOR_PROFILE.credentials})</span>
              </span>
            </div>
          </header>

          {/* AEO & AI Overview Quick Clinical Answer Box */}
          <section className="mt-10 rounded-[24px] border border-rose-terracotta/25 bg-white p-6 sm:p-8">
            <p className="font-display text-[11px] font-semibold tracking-[0.16em] uppercase text-rose-terracotta">
              Clinical Summary
            </p>
            <p className="mt-2 font-sans text-sm sm:text-[15.5px] leading-[1.7] text-ink-primary">
              {spec.aeoQuickAnswer}
            </p>
          </section>

          {/* Key Clinical Facts & Ideal Indications */}
          <section className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-[24px] border border-emerald-teal/10 bg-ivory-card p-7">
              <h2 className="font-serif text-2xl text-emerald-teal">
                Key Clinical Advantages
              </h2>
              <ul className="mt-4 space-y-3">
                {spec.clinicalFacts.map((fact) => (
                  <li
                    key={fact}
                    className="flex items-start gap-2.5 font-sans text-sm leading-relaxed text-ink-secondary"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-rose-terracotta" />
                    <span>{fact}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[24px] border border-emerald-teal/10 bg-sage-card p-7 flex flex-col justify-between">
              <div>
                <h2 className="font-serif text-2xl text-emerald-teal">
                  Common Indications
                </h2>
                <p className="mt-3 font-sans text-sm leading-relaxed text-ink-secondary">
                  Recommended for women experiencing or evaluated for:{" "}
                  <strong className="font-medium text-emerald-teal">
                    {spec.idealFor}
                  </strong>
                  .
                </p>
              </div>
              <div className="mt-6 pt-5 border-t border-emerald-teal/10">
                <BookingTriggerButton
                  label={`Consult on ${spec.shortTitle} →`}
                  concern={spec.title}
                />
              </div>
            </div>
          </section>

          {/* Procedures Breakdown */}
          <section className="mt-14">
            <h2 className="font-serif text-3xl text-emerald-teal">
              Procedures &amp; Treatment Protocols
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {spec.procedures.map((proc) => (
                <div
                  key={proc.name}
                  className="rounded-2xl border border-emerald-teal/10 bg-white p-6"
                >
                  <h3 className="font-serif text-xl text-emerald-teal">
                    {proc.name}
                  </h3>
                  <p className="mt-2 font-sans text-sm leading-relaxed text-ink-secondary">
                    {proc.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Dedicated treatment pages under this specialization */}
          {relatedTreatments.length > 0 && (
            <section className="mt-14">
              <h2 className="font-serif text-3xl text-emerald-teal">
                Treatments in Indore
              </h2>
              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {relatedTreatments.map((t) => (
                  <Link
                    key={t.slug}
                    href={`/treatments/${t.slug}`}
                    className="rounded-2xl border border-emerald-teal/10 bg-white px-5 py-4 font-serif text-lg text-emerald-teal transition-colors hover:border-rose-terracotta/40 hover:text-rose-terracotta"
                  >
                    {t.shortName} →
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* FAQs */}
          {spec.faqs.length > 0 && (
            <section className="mt-14">
              <h2 className="mb-6 font-serif text-3xl text-emerald-teal">
                Frequently Asked Questions
              </h2>
              <FaqAccordion items={spec.faqs} />
            </section>
          )}

          {/* Related Articles */}
          {relatedArticles.length > 0 && (
            <section className="mt-14 border-t border-emerald-teal/10 pt-10">
              <h2 className="font-serif text-2xl text-emerald-teal">
                Related Reading by Dr. Sunita Chouhan
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {relatedArticles.map((art) => (
                  <Link
                    key={art.slug}
                    href={`/articles/${art.slug}`}
                    className="rounded-2xl border border-emerald-teal/10 bg-white p-5 transition-colors hover:border-rose-terracotta/40"
                  >
                    <p className="font-display text-[10px] uppercase tracking-wider text-rose-terracotta">
                      {art.category}
                    </p>
                    <h3 className="mt-1 font-serif text-xl text-emerald-teal">
                      {art.title}
                    </h3>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </>
  );
}
