"use client";

import React, { useRef } from "react";
import { usePathname } from "next/navigation";
import {
  gsap,
  motionAllowed,
  onIntroReady,
  ScrollTrigger,
  SplitText,
  useGsapScene,
} from "./useGsapScene";

// Blocks that rise into view on inner pages. Only the outermost match is
// animated, so a card moves as one piece with its text inside.
const BLOCKS = [
  "h2", "h3", "p", "ul", "ol", "img", "figure", "blockquote", "table", "form", "details",
  "[class*='rounded-2xl']", "[class*='rounded-3xl']", "[class*='rounded-[']",
  "a[class*='rounded-full']", "button[class*='rounded-full']",
].join(",");

/**
 * Generic entrance for inner pages (the home page has its own scenes):
 * the h1 rises letter by letter, then content blocks rise in batches as they
 * scroll into view.
 */
export function PageReveal({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useGsapScene(root, (ctx) => {
    const el = root.current;
    if (!el || pathname === "/" || !motionAllowed()) return;

    // The page's own markup may still be hydrating on a full load, so touch
    // it only once the intro (or the curtain) starts to leave: it still
    // covers the page at that moment, so the start states never flash.
    const stop = onIntroReady(() =>
      ctx.add(() => {
        const h1 = el.querySelector("h1");
        const candidates = gsap.utils.toArray<HTMLElement>(BLOCKS, el).filter(
          (b) => b !== h1 && !h1?.contains(b) && !b.closest("[data-no-reveal]")
        );
        const blocks = candidates.filter((b) => !candidates.some((o) => o !== b && o.contains(b)));
        const split = h1 ? new SplitText(h1, { type: "words,chars", mask: "words" }) : null;
        if (split) gsap.set(split.chars, { yPercent: 110 });
        gsap.set(blocks, { autoAlpha: 0, y: 36 });

        if (split) {
          gsap.to(split.chars, {
            yPercent: 0,
            duration: 0.9,
            stagger: 0.018,
            ease: "power4.out",
            onComplete: () => split.revert(),
          });
        }
        ScrollTrigger.batch(blocks, {
          start: "top 92%",
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, { autoAlpha: 1, y: 0, duration: 0.85, stagger: 0.08, ease: "power3.out", overwrite: true }),
        });
      })
    );
    return stop;
  });

  return <div ref={root}>{children}</div>;
}
