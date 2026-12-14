"use client";

import React, { useRef } from "react";
import {
  gsap,
  motionAllowed,
  onIntroReady,
  ScrollTrigger,
  useGsapScene,
} from "./useGsapScene";
import { SCENES, type SceneName } from "./scenes";

/**
 * Wraps a section and plays its named scene (see scenes.ts) once, when the
 * section scrolls into view. Server components can use it too: the scene
 * finds its elements by their data-s attributes.
 *
 * The scene's start state is set on mount (below the fold, so nobody sees
 * it), and the trigger is only armed after the logo intro, so sections that
 * are already on screen play when the intro leaves, not behind it.
 */
export function Scene({
  name,
  className,
  start = "top 80%",
  children,
}: {
  name: SceneName;
  className?: string;
  start?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGsapScene(ref, (ctx) => {
    if (!motionAllowed() || !ref.current) return;
    const root = ref.current;
    const tl = gsap.timeline({ paused: true, defaults: { ease: "power3.out" } });
    const cleanup = SCENES[name]({ root, tl, later: (fn) => ctx.add(fn) });

    const stop = onIntroReady(() =>
      ctx.add(() => {
        ScrollTrigger.create({ trigger: root, start, once: true, onEnter: () => tl.play() });
      })
    );
    return () => {
      stop();
      cleanup?.();
    };
  });

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
