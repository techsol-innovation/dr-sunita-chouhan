import type { Metadata } from "next";
import Link from "next/link";
import { ArticlesBrowser } from "@/components/ArticlesBrowser";
import { canonicalUrl } from "@/lib/seo-config";

export const metadata: Metadata = {
  title:
    "Women's Health Articles & Clinical Reflections | Dr. Sunita Chouhan Indore",
  description:
    "Evidence-based patient guides and personal clinical reflections by Dr. Sunita Chouhan (MBBS, MS, F.MAS, FICOG) on laparoscopic fibroid surgery, high-risk pregnancy, ovarian screening, menstrual hygiene & PCOS care.",
  alternates: { canonical: canonicalUrl("/articles") },
};

export default function ArticlesPage() {
  return (
    <section className="bg-alabaster py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Breadcrumb"
          className="mb-8 flex items-center gap-2 font-sans text-xs text-ink-muted"
        >
          <Link href="/" className="hover:text-emerald-teal">
            Home
          </Link>
          <span>/</span>
          <span className="text-emerald-teal font-medium">
            Articles &amp; Thoughts
          </span>
        </nav>

        <div className="max-w-3xl mb-10">
          <p className="font-display text-xs font-medium tracking-[0.18em] uppercase text-rose-terracotta">
            Editorial Journal &amp; Reflections
          </p>
          <h1 className="mt-3 font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.06] text-emerald-teal">
            Articles &amp; Clinical Thoughts
          </h1>
          <p className="mt-4 font-sans text-base leading-relaxed text-ink-secondary">
            Research-backed women&apos;s health guidance and personal reflections
            written to replace anxiety with medical clarity—covering minimal
            access surgery, maternal safety, preventive screening, and hormonal
            wellness.
          </p>
        </div>

        <ArticlesBrowser />
      </div>
    </section>
  );
}
