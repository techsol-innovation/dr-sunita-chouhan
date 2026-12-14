import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, BookOpen, CheckCircle2, Quote } from "lucide-react";
import { ARTICLES } from "@/data/articles-data";
import { DOCTOR_PROFILE, SPECIALIZATIONS } from "@/data/doctor-data";
import { ArticleJsonLd } from "@/components/seo/JsonLd";
import { BookingTriggerButton } from "@/components/BookingTriggerButton";
import { FaqAccordion } from "@/components/FaqAccordion";
import { canonicalUrl, OG_IMAGES, twitterCard } from "@/lib/seo-config";

export function generateStaticParams() {
  return ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = ARTICLES.find((a) => a.slug === slug);
  if (!article) return {};

  return {
    // seoTitle already carries the doctor's name, so skip the layout template.
    title: { absolute: article.seoTitle },
    description: article.seoDescription,
    keywords: article.keywords,
    authors: [{ name: DOCTOR_PROFILE.name }],
    alternates: { canonical: canonicalUrl(`/articles/${article.slug}`) },
    openGraph: {
      title: article.seoTitle,
      description: article.seoDescription,
      url: canonicalUrl(`/articles/${article.slug}`),
      type: "article",
      publishedTime: article.publishedDate,
      authors: [DOCTOR_PROFILE.name],
      images: OG_IMAGES,
    },
    twitter: twitterCard(article.seoTitle, article.seoDescription),
  };
}

/**
 * The page never awaits `params`: the article frame is a shell shared by every
 * article link (instant navigation); the slug-specific content streams in
 * inside <Suspense>.
 */
export default function ArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <article className="bg-alabaster py-14 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Suspense fallback={<ArticleSkeleton />}>
          <ArticleDetails params={params} />
        </Suspense>
      </div>
    </article>
  );
}

function ArticleSkeleton() {
  return (
    <div aria-hidden="true" className="animate-pulse">
      <div className="mb-8 h-3 w-56 rounded-full bg-emerald-teal/10" />
      <div className="h-6 w-48 rounded-full bg-rose-soft/80" />
      <div className="mt-4 h-12 w-4/5 rounded-2xl bg-emerald-teal/10" />
      <div className="mt-4 h-4 w-full rounded-full bg-emerald-teal/8" />
      <div className="mt-2 h-4 w-2/3 rounded-full bg-emerald-teal/8" />
      <div className="mt-6 h-20 border-y border-emerald-teal/10" />
      <div className="mt-8 h-28 rounded-[24px] bg-white" />
      <div className="mt-8 h-40 rounded-[24px] bg-ivory-card" />
    </div>
  );
}

async function ArticleDetails({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = ARTICLES.find((a) => a.slug === slug);

  if (!article) notFound();

  const relatedSpec = SPECIALIZATIONS.find(
    (s) => s.slug === article.relatedSpecialtySlug
  );
  const otherArticles = ARTICLES.filter((a) => a.slug !== article.slug).slice(
    0,
    2
  );

  return (
    <>
      <ArticleJsonLd article={article} />

      <div>
        <div>
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex flex-wrap items-center gap-2 font-sans text-xs text-ink-muted"
          >
            <Link href="/" className="hover:text-emerald-teal">
              Home
            </Link>
            <span>/</span>
            <Link href="/articles" className="hover:text-emerald-teal">
              Articles
            </Link>
            <span>/</span>
            <span className="text-emerald-teal font-medium line-clamp-1">
              {article.title}
            </span>
          </nav>

          {/* Header */}
          <header>
            <div className="flex flex-wrap items-center gap-3 text-xs font-sans">
              <span className="rounded-full bg-rose-soft/80 px-3.5 py-1 font-semibold text-emerald-teal">
                {article.category}
              </span>
              <span className="inline-flex items-center gap-1.5 text-ink-muted">
                <BookOpen className="h-3.5 w-3.5 text-rose-terracotta" />
                <span>{article.readTime}</span>
              </span>
              <span className="text-ink-muted">•</span>
              <time
                dateTime={article.publishedDate}
                className="text-ink-muted"
              >
                {article.publishedDate}
              </time>
            </div>

            <h1 className="mt-4 font-serif text-4xl sm:text-5xl leading-[1.08] text-emerald-teal">
              {article.title}
            </h1>

            <p className="mt-4 font-sans text-base sm:text-lg leading-relaxed text-ink-secondary">
              {article.subtitle}
            </p>

            {/* Author Attribution (E-E-A-T Signal) */}
            <div className="mt-6 flex items-center gap-3.5 border-y border-emerald-teal/10 py-4">
              <div className="relative h-11 w-11 overflow-hidden rounded-full border border-emerald-teal/15 bg-blush-card">
                <Image
                  src="/images/dr-sunita-chouhan.png"
                  alt={DOCTOR_PROFILE.name}
                  fill
                  sizes="44px"
                  className="scale-[1.6] object-cover object-[50%_10%] origin-[50%_30%]"
                />
              </div>
              <div className="font-sans text-xs">
                <p className="font-semibold text-emerald-teal">
                  Authored &amp; Medically Reviewed by {DOCTOR_PROFILE.name}
                </p>
                <p className="text-ink-muted">
                  {DOCTOR_PROFILE.credentials} • Kokilaben Dhirubhai Ambani
                  Hospital, Indore
                </p>
              </div>
            </div>
          </header>

          {/* AEO Direct Clinical Summary */}
          <section className="mt-8 rounded-[24px] border border-rose-terracotta/25 bg-white p-6 sm:p-7">
            <p className="font-display text-[11px] font-semibold tracking-[0.15em] uppercase text-rose-terracotta">
              Quick Clinical Summary
            </p>
            <p className="mt-2 font-sans text-sm sm:text-[15.5px] leading-[1.7] text-ink-primary">
              {article.quickAnswer}
            </p>
          </section>

          {/* Key Takeaways */}
          <section className="mt-8 rounded-[24px] border border-emerald-teal/10 bg-ivory-card p-6 sm:p-7">
            <h2 className="font-serif text-2xl text-emerald-teal">
              Key Takeaways
            </h2>
            <ul className="mt-3.5 space-y-2.5">
              {article.keyTakeaways.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 font-sans text-sm leading-relaxed text-ink-secondary"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-rose-terracotta" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Main Body Sections */}
          <div className="mt-10 space-y-10">
            {article.sections.map((section) => (
              <section key={section.heading} className="space-y-4">
                <h2 className="font-serif text-2xl sm:text-3xl text-emerald-teal">
                  {section.heading}
                </h2>

                {section.paragraphs.map((para, pIdx) => (
                  <p
                    key={pIdx}
                    className="font-sans text-[15.5px] leading-[1.8] text-ink-secondary"
                  >
                    {para}
                  </p>
                ))}

                {section.bullets && (
                  <ul className="space-y-2.5 pt-1 pl-1">
                    {section.bullets.map((b) => (
                      <li
                        key={b}
                        className="flex items-start gap-2.5 font-sans text-sm leading-relaxed text-ink-primary"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-terracotta" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {section.comparisonTable && (
                  <div className="mt-4 overflow-x-auto rounded-2xl border border-emerald-teal/12 bg-white">
                    <table className="w-full text-left font-sans text-xs sm:text-sm">
                      <thead className="bg-emerald-teal text-white">
                        <tr>
                          {section.comparisonTable.headers.map((header) => (
                            <th
                              key={header}
                              className="px-4 py-3 font-semibold tracking-wide"
                            >
                              {header}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-emerald-teal/10">
                        {section.comparisonTable.rows.map((row, rIdx) => (
                          <tr key={rIdx} className="even:bg-alabaster/60">
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className={
                                  cIdx === 0
                                    ? "px-4 py-3 font-semibold text-emerald-teal"
                                    : "px-4 py-3 text-ink-secondary"
                                }
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            ))}
          </div>

          {/* Doctor's Perspective Quote Block */}
          <aside className="my-12 rounded-[26px] border border-emerald-teal/12 bg-white p-7 sm:p-8">
            <div className="flex items-start gap-4">
              <Quote className="h-7 w-7 shrink-0 text-rose-terracotta/50" />
              <div>
                <p className="font-display text-[11px] font-semibold tracking-[0.16em] uppercase text-rose-terracotta">
                  Dr. Sunita&apos;s Perspective
                </p>
                <blockquote className="mt-2 font-serif italic text-2xl sm:text-[26px] leading-snug text-emerald-teal">
                  “{article.doctorPerspectiveQuote}”
                </blockquote>
              </div>
            </div>
          </aside>

          {/* Article FAQs */}
          {article.faqs.length > 0 && (
            <section className="mt-10">
              <h2 className="mb-5 font-serif text-3xl text-emerald-teal">
                Patient Questions Answered
              </h2>
              <FaqAccordion items={article.faqs} />
            </section>
          )}

          {/* CTA Card */}
          <section className="mt-12 rounded-[26px] bg-emerald-teal p-7 sm:p-9 text-white flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <p className="font-display text-[11px] font-semibold tracking-[0.16em] uppercase text-rose-soft">
                Personalized Guidance in Indore
              </p>
              <h2 className="mt-1.5 font-serif text-2xl sm:text-3xl">
                Discuss Your Reports Directly
              </h2>
              <p className="mt-1.5 font-sans text-xs sm:text-sm text-white/80">
                Available at Kokilaben Dhirubhai Ambani Hospital, Women&apos;s
                Care Clinic Vijay Nagar, or online video consult.
              </p>
            </div>
            <BookingTriggerButton
              label="Book Consultation →"
              concern={relatedSpec?.title}
              className="shrink-0"
            />
          </section>

          {/* Continue Reading */}
          <section className="mt-12 border-t border-emerald-teal/10 pt-10">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-2xl text-emerald-teal">
                More from the Journal
              </h2>
              <Link
                href="/articles"
                className="inline-flex items-center gap-1.5 font-sans text-xs font-semibold text-emerald-teal hover:text-rose-terracotta"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>All Articles</span>
              </Link>
            </div>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {otherArticles.map((other) => (
                <Link
                  key={other.slug}
                  href={`/articles/${other.slug}`}
                  className="rounded-2xl border border-emerald-teal/10 bg-white p-5 transition-colors hover:border-rose-terracotta/40"
                >
                  <p className="font-display text-[10px] uppercase tracking-wider text-rose-terracotta">
                    {other.category}
                  </p>
                  <h3 className="mt-1.5 font-serif text-xl text-emerald-teal">
                    {other.title}
                  </h3>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
