"use client";

import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { BrandCrest } from "../BrandMark";
import { gsap, motionAllowed } from "./useGsapScene";

/**
 * Curtain between pages. A click on an internal link draws two panels up
 * over the page (blush, then cream with the logo), the route changes behind
 * them, and they lift away to show the new page. html[data-transition] is
 * "cover" while the curtain is down; "transition:lift" fires as it lifts so
 * the new page can start its own entrance.
 */
export function PageTransition() {
  const root = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const pathname = usePathname();
  const pending = useRef<string | null>(null);

  // Intercept internal link clicks (capture phase, before next/link).
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (!motionAllowed() || pending.current) return;
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a || a.target === "_blank" || a.hasAttribute("download") || a.dataset.noTransition !== undefined) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin) return;
      // Same page, or a jump to a section: let the browser and Next handle it.
      if (url.hash || (url.pathname === location.pathname && url.search === location.search)) return;

      e.preventDefault();
      const href = url.pathname + url.search;
      pending.current = href;
      document.documentElement.dataset.transition = "cover";
      const el = root.current!;
      const q = gsap.utils.selector(el);
      gsap.set(el, { autoAlpha: 1, pointerEvents: "auto" });
      gsap
        .timeline({ defaults: { ease: "power3.inOut" }, onComplete: () => router.push(href) })
        .fromTo(q("[data-curtain=back]"), { yPercent: 100, y: 0 }, { yPercent: 0, duration: 0.55 }, 0)
        .fromTo(q("[data-curtain=front]"), { yPercent: 100, y: 0 }, { yPercent: 0, duration: 0.55 }, 0.08)
        .fromTo(q("[data-curtain=mark]"), { scale: 0.6, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.45, ease: "back.out(2)" }, 0.35);

      // If the new page never arrives (offline, error), don't leave the curtain down.
      window.setTimeout(() => {
        if (pending.current === href) lift();
      }, 6000);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
    // lift is stable (uses refs only)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [router]);

  function lift() {
    const el = root.current;
    if (!el) return;
    pending.current = null;
    const q = gsap.utils.selector(el);
    window.dispatchEvent(new Event("transition:lift"));
    gsap
      .timeline({
        defaults: { ease: "power3.inOut" },
        onComplete: () => {
          gsap.set(el, { autoAlpha: 0, pointerEvents: "none" });
          delete document.documentElement.dataset.transition;
        },
      })
      .to(q("[data-curtain=mark]"), { scale: 0.8, autoAlpha: 0, duration: 0.3 }, 0)
      .to(q("[data-curtain=front]"), { yPercent: -100, duration: 0.65 }, 0.1)
      .to(q("[data-curtain=back]"), { yPercent: -100, duration: 0.65 }, 0.18);
  }

  // The new route has rendered behind the curtain: lift it.
  useEffect(() => {
    if (!pending.current) return;
    const id = requestAnimationFrame(() => requestAnimationFrame(lift));
    return () => cancelAnimationFrame(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  return (
    <div ref={root} aria-hidden="true" className="pointer-events-none invisible fixed inset-0 z-[150] opacity-0">
      <div data-curtain="back" className="absolute inset-0 bg-blush-strong" />
      <div data-curtain="front" className="absolute inset-0 flex items-center justify-center bg-alabaster">
        <div data-curtain="mark" className="opacity-0">
          <BrandCrest className="heartbeat h-24 w-24 sm:h-28 sm:w-28" />
        </div>
      </div>
    </div>
  );
}
