"use client";

import React, { useMemo, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  Check,
  Copy,
  Feather,
  Plus,
  Trash2,
  X,
} from "lucide-react";
import { ARTICLES, ArticleCategory, ArticleItem } from "@/data/articles-data";
import { cn } from "@/lib/utils";
import { SpotlightCard } from "./SpotlightCard";

const CATEGORIES: ("All" | ArticleCategory)[] = [
  "All",
  "Doctor's Reflection",
  "Laparoscopic Surgery",
  "Pregnancy & Birth",
  "Preventive Health",
];

const DRAFT_STORAGE_KEY = "dr_sunita_chouhan_custom_thoughts_v1";
const DRAFT_EVENT = "dr-sunita-drafts-updated";

function subscribeDrafts(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(DRAFT_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(DRAFT_EVENT, callback);
  };
}

function getDraftsSnapshot(): string {
  try {
    return localStorage.getItem(DRAFT_STORAGE_KEY) || "[]";
  } catch {
    return "[]";
  }
}

function getServerDraftsSnapshot(): string {
  return "[]";
}

interface CustomDraftThought {
  id: string;
  title: string;
  category: ArticleCategory;
  quote: string;
  body: string;
  createdAt: string;
}

export function ArticlesBrowser() {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | ArticleCategory
  >("All");
  const [studioOpen, setStudioOpen] = useState(false);
  const rawDrafts = useSyncExternalStore(
    subscribeDrafts,
    getDraftsSnapshot,
    getServerDraftsSnapshot
  );

  const customDrafts = useMemo<CustomDraftThought[]>(() => {
    try {
      const parsed = JSON.parse(rawDrafts) as CustomDraftThought[];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }, [rawDrafts]);

  const [draftTitle, setDraftTitle] = useState("");
  const [draftCategory, setDraftCategory] = useState<ArticleCategory>(
    "Doctor's Reflection"
  );
  const [draftQuote, setDraftQuote] = useState("");
  const [draftBody, setDraftBody] = useState("");
  const [copiedCode, setCopiedCode] = useState(false);

  const persistDrafts = (next: CustomDraftThought[]) => {
    try {
      localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(next));
      window.dispatchEvent(new Event(DRAFT_EVENT));
    } catch {
      // Ignore storage write issues
    }
  };

  const handleSaveDraft = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draftTitle.trim() || !draftBody.trim()) return;
    const slugDate = new Date().toISOString().split("T")[0];
    const newItem: CustomDraftThought = {
      id: `${Date.now()}`,
      title: draftTitle.trim(),
      category: draftCategory,
      quote: draftQuote.trim(),
      body: draftBody.trim(),
      createdAt: slugDate,
    };
    persistDrafts([newItem, ...customDrafts]);
    setDraftTitle("");
    setDraftQuote("");
    setDraftBody("");
    setStudioOpen(false);
  };

  const handleCopyArticleJson = (draft: CustomDraftThought) => {
    const slug = draft.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
    const snippet: ArticleItem = {
      slug,
      title: draft.title,
      subtitle: draft.body.slice(0, 140) + "...",
      category: draft.category,
      isReflection: draft.category === "Doctor's Reflection",
      publishedDate: draft.createdAt,
      readTime: "4 min read",
      seoTitle: `${draft.title} | Dr. Sunita Chouhan Indore`,
      seoDescription: draft.body.slice(0, 155),
      keywords: ["Dr. Sunita Chouhan", "Gynecologist Indore", draft.category],
      quickAnswer: draft.body.slice(0, 220),
      keyTakeaways: [draft.quote || draft.title],
      sections: [
        {
          heading: "Clinical Perspective",
          paragraphs: draft.body.split("\n\n").filter(Boolean),
        },
      ],
      doctorPerspectiveQuote: draft.quote || draft.title,
      relatedSpecialtySlug: "high-risk-pregnancy",
      faqs: [],
    };
    navigator.clipboard?.writeText(JSON.stringify(snippet, null, 2));
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2500);
  };

  const filteredArticles =
    selectedCategory === "All"
      ? ARTICLES
      : ARTICLES.filter((a) => a.category === selectedCategory);

  const filteredDrafts =
    selectedCategory === "All"
      ? customDrafts
      : customDrafts.filter((d) => d.category === selectedCategory);

  return (
    <div className="space-y-10">
      {/* Category Filters & Author Studio Trigger */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-emerald-teal/10 pb-6">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={cn(
                  "relative rounded-full px-4 py-2 font-sans text-xs font-medium transition-colors",
                  active
                    ? "bg-emerald-teal text-white"
                    : "border border-emerald-teal/12 bg-white text-ink-secondary hover:border-emerald-teal/35"
                )}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setStudioOpen(true)}
          className="inline-flex items-center gap-2 rounded-full border border-rose-terracotta/30 bg-rose-soft/55 px-4 py-2 font-sans text-xs font-semibold text-emerald-teal transition-colors hover:bg-rose-soft"
        >
          <Feather className="h-3.5 w-3.5 text-rose-terracotta" />
          <span>Share a Doctor&apos;s Thought</span>
        </button>
      </div>

      {/* Locally Drafted Reflections Preview (if Dr. Sunita adds thoughts in browser) */}
      {filteredDrafts.length > 0 && (
        <div className="space-y-4">
          <p className="font-display text-xs font-semibold tracking-[0.15em] uppercase text-rose-terracotta">
            Your Drafted Reflections (Local Preview)
          </p>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {filteredDrafts.map((draft) => (
              <div
                key={draft.id}
                className="rounded-[24px] border border-rose-terracotta/30 bg-blush-card/55 p-7"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-white px-3 py-1 font-sans text-[11px] font-semibold text-rose-terracotta">
                    {draft.category} • Draft
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleCopyArticleJson(draft)}
                      className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 font-sans text-[11px] font-medium text-emerald-teal hover:bg-ivory-card"
                    >
                      {copiedCode ? (
                        <>
                          <Check className="h-3 w-3" />
                          <span>Copied JSON</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span>Export for Site</span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        persistDrafts(
                          customDrafts.filter((item) => item.id !== draft.id)
                        )
                      }
                      aria-label="Delete draft"
                      className="rounded-full bg-white p-1.5 text-ink-muted hover:text-rose-hover"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
                <h3 className="mt-4 font-serif text-2xl text-emerald-teal">
                  {draft.title}
                </h3>
                <p className="mt-3 whitespace-pre-line font-sans text-sm leading-relaxed text-ink-secondary">
                  {draft.body}
                </p>
                {draft.quote && (
                  <blockquote className="mt-4 border-l-2 border-rose-terracotta pl-4 font-serif italic text-lg text-emerald-teal">
                    “{draft.quote}”
                  </blockquote>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Published SEO Articles & Reflections Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredArticles.map((article) => (
          <SpotlightCard key={article.slug} className="p-7 flex flex-col">
            <Link
              href={`/articles/${article.slug}`}
              className="flex h-full flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-[11px] font-sans">
                  <span
                    className={cn(
                      "rounded-full px-3 py-1 font-semibold",
                      article.isReflection
                        ? "bg-rose-soft/80 text-emerald-teal"
                        : "bg-sage-card text-emerald-teal"
                    )}
                  >
                    {article.category}
                  </span>
                  <span className="text-ink-muted">{article.readTime}</span>
                </div>

                <h3 className="mt-5 font-serif text-2xl leading-snug text-emerald-teal transition-colors group-hover:text-rose-terracotta">
                  {article.title}
                </h3>

                <p className="mt-3 font-sans text-sm leading-relaxed text-ink-secondary">
                  {article.subtitle}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-emerald-teal/10 pt-4 font-sans text-xs font-semibold text-emerald-teal">
                <span className="inline-flex items-center gap-1.5 text-ink-muted font-normal">
                  <BookOpen className="h-3.5 w-3.5 text-rose-terracotta" />
                  <span>{article.publishedDate}</span>
                </span>
                <span className="inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  Read Article <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          </SpotlightCard>
        ))}
      </div>

      {/* Author Thought / Draft Studio Modal */}
      <AnimatePresence>
        {studioOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setStudioOpen(false)}
            className="fixed inset-0 z-[95] flex items-center justify-center bg-emerald-deep/45 backdrop-blur-xs p-4"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.97 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl rounded-[28px] border border-emerald-teal/15 bg-alabaster p-6 sm:p-8 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-display text-[11px] font-semibold tracking-[0.16em] uppercase text-rose-terracotta">
                    Editorial Studio
                  </span>
                  <h3 className="mt-1 font-serif text-2xl sm:text-3xl text-emerald-teal">
                    Compose Reflection or Article
                  </h3>
                  <p className="mt-1 font-sans text-xs text-ink-secondary">
                    Preview your thought live on this browser or export clean
                    structured data to add permanently into{" "}
                    <code className="rounded bg-ivory-card px-1.5 py-0.5 text-[11px]">
                      articles-data.ts
                    </code>
                    .
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setStudioOpen(false)}
                  aria-label="Close studio"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-emerald-teal/15 bg-white text-emerald-teal"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <form onSubmit={handleSaveDraft} className="mt-6 space-y-4">
                <div>
                  <label className="block font-sans text-xs font-semibold text-emerald-teal">
                    Headline *
                  </label>
                  <input
                    type="text"
                    required
                    value={draftTitle}
                    onChange={(e) => setDraftTitle(e.target.value)}
                    placeholder="e.g., Why Early Iron & Nutrition Care Prevents Complications"
                    className="mt-1.5 w-full rounded-xl border border-emerald-teal/15 bg-white px-4 py-3 font-sans text-sm text-emerald-teal focus:border-rose-terracotta focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-sans text-xs font-semibold text-emerald-teal">
                    Category
                  </label>
                  <select
                    value={draftCategory}
                    onChange={(e) =>
                      setDraftCategory(e.target.value as ArticleCategory)
                    }
                    className="mt-1.5 w-full rounded-xl border border-emerald-teal/15 bg-white px-4 py-3 font-sans text-sm text-emerald-teal focus:border-rose-terracotta focus:outline-none"
                  >
                    <option value="Doctor's Reflection">
                      Doctor&apos;s Reflection
                    </option>
                    <option value="Pregnancy & Birth">
                      Pregnancy &amp; Birth
                    </option>
                    <option value="Laparoscopic Surgery">
                      Laparoscopic Surgery
                    </option>
                    <option value="Preventive Health">Preventive Health</option>
                  </select>
                </div>

                <div>
                  <label className="block font-sans text-xs font-semibold text-emerald-teal">
                    Article Body / Clinical Note *
                  </label>
                  <textarea
                    rows={5}
                    required
                    value={draftBody}
                    onChange={(e) => setDraftBody(e.target.value)}
                    placeholder="Write your clinical thoughts or patient guidance here..."
                    className="mt-1.5 w-full rounded-xl border border-emerald-teal/15 bg-white px-4 py-3 font-sans text-sm text-emerald-teal focus:border-rose-terracotta focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-sans text-xs font-semibold text-emerald-teal">
                    Closing Reflection Quote (Optional)
                  </label>
                  <input
                    type="text"
                    value={draftQuote}
                    onChange={(e) => setDraftQuote(e.target.value)}
                    placeholder="A short closing thought for patients..."
                    className="mt-1.5 w-full rounded-xl border border-emerald-teal/15 bg-white px-4 py-3 font-sans text-sm text-emerald-teal focus:border-rose-terracotta focus:outline-none"
                  />
                </div>

                <div className="flex justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setStudioOpen(false)}
                    className="rounded-full border border-emerald-teal/15 px-5 py-2.5 font-sans text-xs font-medium text-emerald-teal"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 rounded-full bg-emerald-teal px-6 py-2.5 font-sans text-xs font-medium text-white hover:bg-emerald-deep"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Preview on Journal</span>
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
