"use client";

import { useEffect, useLayoutEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

/** False when the visitor asked for reduced motion (set before paint in the layout). */
export function motionAllowed() {
  return document.documentElement.dataset.motion === "on";
}

/**
 * Runs `cb` once the page is on show: when the logo intro starts leaving, or
 * the page-transition curtain starts lifting (or right away when neither is
 * in the way). Returns a cleanup that drops the listener.
 */
export function onIntroReady(cb: () => void) {
  const d = document.documentElement;
  const introPlaying = d.dataset.intro === "play" && !d.dataset.introExit;
  const curtainDown = d.dataset.transition === "cover";
  if (!introPlaying && !curtainDown) {
    cb();
    return () => {};
  }
  const event = introPlaying ? "intro:exit" : "transition:lift";
  const handler = () => cb();
  window.addEventListener(event, handler, { once: true });
  return () => window.removeEventListener(event, handler);
}

/**
 * Builds a GSAP scene scoped to `scope`. Selector strings inside `setup` only
 * match elements in the scope, and everything (tweens, ScrollTriggers,
 * SplitText, matchMedia) is reverted on unmount. To create animations later
 * (in a callback), wrap them in `ctx.add(() => ...)`.
 */
export function useGsapScene(
  scope: RefObject<HTMLElement | null>,
  setup: (ctx: gsap.Context) => void | (() => void)
) {
  useIsoLayoutEffect(() => {
    if (!scope.current) return;
    const ctx = gsap.context(setup, scope.current);
    return () => ctx.revert();
    // The scene is built once per mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}

export { gsap, ScrollTrigger, SplitText };
