"use client";

import { useState } from "react";
import { Minus } from "lucide-react";
import { cn } from "@/lib/utils";

export interface FaqEntry {
  id?: string;
  category?: string;
  question: string;
  answer: string;
}

export function FaqAccordion({ items }: { items: FaqEntry[] }) {
  const [openIdx, setOpenIdx] = useState<number>(0);

  return (
    <div className="space-y-3">
      {items.map((item, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div
            key={item.id || item.question}
            className={cn(
              "overflow-hidden rounded-2xl border transition-colors",
              isOpen
                ? "border-rose-terracotta/35 bg-white"
                : "border-emerald-teal/10 bg-white/75 hover:bg-white"
            )}
          >
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIdx(isOpen ? -1 : idx)}
              className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
            >
              <div>
                {item.category && (
                  <span className="block font-display text-[10px] font-semibold tracking-[0.16em] uppercase text-rose-terracotta">
                    {item.category}
                  </span>
                )}
                <h3 className="mt-0.5 font-serif text-xl sm:text-[22px] text-emerald-teal">
                  {item.question}
                </h3>
              </div>

              <span
                className={cn(
                  "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors",
                  isOpen
                    ? "border-rose-terracotta bg-rose-terracotta text-white"
                    : "border-emerald-teal/15 text-emerald-teal"
                )}
              >
                {/* One icon: the plus turns into a minus */}
                <span className="relative block h-3.5 w-3.5">
                  <Minus className="absolute inset-0 h-3.5 w-3.5" />
                  <Minus
                    className={cn(
                      "absolute inset-0 h-3.5 w-3.5 transition-transform duration-300",
                      isOpen ? "rotate-0" : "rotate-90"
                    )}
                  />
                </span>
              </span>
            </button>

            {/* Every answer stays in the HTML (search engines and AI crawlers
                read it); closed panels collapse to zero height via grid rows. */}
            <div
              inert={!isOpen}
              className={cn(
                "grid transition-[grid-template-rows,opacity] duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              )}
            >
              <div className="overflow-hidden">
                {/* The answer slides up a little as the panel opens */}
                <div
                  className={cn(
                    "border-t border-emerald-teal/8 px-6 pt-3 pb-5 font-sans text-sm leading-relaxed text-ink-secondary transition-[translate] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                    isOpen ? "translate-y-0" : "translate-y-3"
                  )}
                >
                  {item.answer}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
