"use client";

import { gsap, ScrollTrigger, SplitText } from "./useGsapScene";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";

gsap.registerPlugin(ScrambleTextPlugin, MotionPathPlugin);

/**
 * Scroll scenes for the home page and footer, played by <Scene name="...">.
 * Each builder adds its entrance to `tl` (paused until the section is in
 * view) and finds its elements by data-s attributes inside `root`.
 * Builders run inside a GSAP context: selector strings are scoped to the
 * section, and everything is reverted when it unmounts. Work created later
 * (in callbacks) goes through `later`.
 */
export type SceneApi = {
  root: HTMLElement;
  tl: gsap.core.Timeline;
  later: (fn: () => void) => void;
};
type Builder = (api: SceneApi) => void | (() => void);

const all = (root: HTMLElement, sel: string) => gsap.utils.toArray<HTMLElement>(sel, root);
const finePointer = "(min-width: 1024px) and (pointer: fine)";

/** Section title: hairlines grow in from the sides, letters rise. */
function titleIn({ root, tl }: SceneApi, at = 0) {
  const title = root.querySelector("[data-s=title]");
  if (!title) return;
  const split = new SplitText(title, { type: "words,chars", mask: "words" });
  tl.fromTo("[data-s=rule]", { scaleX: 0 }, { scaleX: 1, duration: 1.1, ease: "power3.inOut" }, at).from(
    split.chars,
    {
      yPercent: 110,
      duration: 0.8,
      stagger: 0.025,
      ease: "power4.out",
      onComplete: () => split.revert(),
    },
    at + 0.15
  );
}

/** Words of a heading rise out of a mask. */
function wordsIn(tl: gsap.core.Timeline, el: Element | null, at: number) {
  if (!el) return;
  const split = new SplitText(el, { type: "words", mask: "words" });
  tl.from(split.words, { yPercent: 110, duration: 0.8, stagger: 0.06, ease: "power4.out", onComplete: () => split.revert() }, at);
}

/** Draws a .swoosh (or anything) in from the left. */
function drawIn(tl: gsap.core.Timeline, target: gsap.TweenTarget, at: number, duration = 0.8) {
  tl.fromTo(
    target,
    { clipPath: "inset(-20% 100% -20% 0%)" },
    { clipPath: "inset(-20% 0% -20% 0%)", duration, ease: "power2.inOut", clearProps: "clipPath" },
    at
  );
}

/** Counts a number up into an element: data-to (target), data-from, data-decimals, data-suffix. */
function countUp(tl: gsap.core.Timeline, el: HTMLElement, at: number, duration = 1.6) {
  const to = parseFloat(el.dataset.to ?? "0");
  const from = parseFloat(el.dataset.from ?? "0");
  const decimals = parseInt(el.dataset.decimals ?? "0", 10);
  const suffix = el.dataset.suffix ?? "";
  const final = el.textContent;
  const state = { v: from };
  const render = () => {
    el.textContent = state.v.toFixed(decimals) + suffix;
  };
  render();
  tl.to(state, { v: to, duration, ease: "power3.out", onUpdate: render, onComplete: () => { el.textContent = final; } }, at);
  return () => {
    el.textContent = final;
  };
}

/** Cards lean towards the mouse (desktop). */
function tiltOnHover(cards: HTMLElement[], strength = 12) {
  const offs = cards.map((card) => {
    const rx = gsap.quickTo(card, "rotationX", { duration: 0.5, ease: "power3.out" });
    const ry = gsap.quickTo(card, "rotationY", { duration: 0.5, ease: "power3.out" });
    gsap.set(card, { transformPerspective: 700 });
    const move = (e: MouseEvent) => {
      const r = card.getBoundingClientRect();
      ry(((e.clientX - r.left) / r.width - 0.5) * strength);
      rx(-((e.clientY - r.top) / r.height - 0.5) * strength);
    };
    const leave = () => {
      rx(0);
      ry(0);
    };
    card.addEventListener("mousemove", move);
    card.addEventListener("mouseleave", leave);
    return () => {
      card.removeEventListener("mousemove", move);
      card.removeEventListener("mouseleave", leave);
    };
  });
  return () => offs.forEach((off) => off());
}

const specializations: Builder = (api) => {
  const { root, tl } = api;
  titleIn(api, 0);
  const cards = all(root, "[data-s=card]");
  tl.fromTo(
    cards,
    { y: 70, rotationX: -45, transformPerspective: 700, transformOrigin: "50% 100%", autoAlpha: 0 },
    { y: 0, rotationX: 0, autoAlpha: 1, duration: 1.1, stagger: 0.08, ease: "back.out(1.3)" },
    0.25
  ).fromTo(
    "[data-s=icon]",
    { scale: 0, rotation: -120 },
    { scale: 1, rotation: 0, duration: 0.9, stagger: 0.08, ease: "back.out(2.2)" },
    0.55
  );
  const mm = gsap.matchMedia();
  mm.add(finePointer, () => tiltOnHover(cards));
  return () => mm.revert();
};

const about: Builder = ({ root, tl }) => {
  // The oval opens like an eye, the photo settles inside it
  tl.fromTo(
    "[data-s=oval]",
    { clipPath: "ellipse(0% 0% at 50% 50%)" },
    { clipPath: "ellipse(50% 50% at 50% 50%)", duration: 1.5, ease: "expo.inOut", clearProps: "clipPath" },
    0
  )
    .fromTo("[data-s=oval] img", { scale: 1.35 }, { scale: 1, duration: 2, ease: "expo.out" }, 0.25)
    .fromTo("[data-s=leaf]", { scale: 0, rotation: -50, autoAlpha: 0 }, { scale: 1, rotation: 0, autoAlpha: 1, duration: 1.1, ease: "back.out(1.8)" }, 0.9);
  wordsIn(tl, root.querySelector("[data-s=heading]"), 0.35);
  drawIn(tl, "[data-s=swoosh]", 0.85);
  tl.fromTo("[data-s=copy]", { y: 18, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.8 }, 0.75).fromTo(
    "[data-s=cta]",
    { y: 16, autoAlpha: 0 },
    { y: 0, autoAlpha: 1, duration: 0.7 },
    0.95
  );
};

const booking: Builder = ({ root, tl }) => {
  // The green panel wipes in from the right, then its contents follow
  tl.fromTo(
    "[data-s=panel]",
    { clipPath: "inset(0% 0% 0% 100% round 32px)" },
    { clipPath: "inset(0% 0% 0% 0% round 32px)", duration: 1.3, ease: "expo.inOut", clearProps: "clipPath" },
    0
  ).fromTo("[data-s=panel-art]", { autoAlpha: 0, scale: 0.85, y: 30 }, { autoAlpha: 1, scale: 1, y: 0, duration: 1.5, ease: "expo.out" }, 0.6);
  wordsIn(tl, root.querySelector("[data-s=heading]"), 0.55);
  tl.fromTo("[data-s=copy]", { y: 14, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.7 }, 0.8).fromTo(
    "[data-s=field]",
    { y: 24, autoAlpha: 0 },
    { y: 0, autoAlpha: 1, duration: 0.7, stagger: 0.08 },
    0.9
  );
};

const experience: Builder = (api) => {
  const { root, tl } = api;
  titleIn(api, 0);
  tl.fromTo("[data-s=copy]", { y: 14, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.8 }, 0.35).fromTo(
    "[data-s=stat]",
    { y: 50, scale: 0.92, autoAlpha: 0 },
    { y: 0, scale: 1, autoAlpha: 1, duration: 1, stagger: 0.1, ease: "back.out(1.4)" },
    0.35
  );
  const undo: (() => void)[] = [];
  all(root, "[data-s=stat-value]").forEach((el, i) => {
    const at = 0.5 + i * 0.1;
    if (el.dataset.kind === "scramble") {
      // Letters decode into place, like a code being read
      tl.to(el, { duration: 1.4, scrambleText: { text: el.textContent ?? "", chars: "ABCDEFGHIKMOS.", revealDelay: 0.3, speed: 0.6 } }, at);
    } else {
      undo.push(countUp(tl, el, at, el.dataset.kind === "year" ? 2 : 1.6));
    }
  });
  tl.fromTo("[data-s=cta]", { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.6 }, 1.2);
  return () => undo.forEach((u) => u());
};

const testimonials: Builder = (api) => {
  const { root, tl } = api;
  titleIn(api, 0);
  tl.fromTo("[data-s=rating]", { scale: 0.8, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.9, ease: "back.out(1.8)" }, 0.3).fromTo(
    "[data-s=rating] [data-s=star]",
    { scale: 0, rotation: -90 },
    { scale: 1, rotation: 0, duration: 0.6, stagger: 0.1, ease: "back.out(3)" },
    0.6
  );
  const undo: (() => void)[] = [];
  all(root, "[data-s=rating] [data-to]").forEach((el) => undo.push(countUp(tl, el, 0.45, 1.5)));
  tl.fromTo("[data-s=write]", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6 }, 0.8)
    .fromTo("[data-s=marquee]", { y: 50, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1.2, ease: "expo.out" }, 0.5)
    .fromTo("[data-s=cta]", { y: 14, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.7 }, 0.9);

  // The reviews row runs faster while the page is scrolled, then eases back.
  const track = root.querySelector<HTMLElement>(".marquee-track");
  const speed = { rate: 1 };
  const apply = () => {
    const a = track?.getAnimations()[0];
    if (a) a.playbackRate = speed.rate;
  };
  ScrollTrigger.create({
    trigger: root,
    start: "top bottom",
    end: "bottom top",
    onUpdate: (self) => {
      const boost = Math.min(Math.abs(self.getVelocity()) / 250, 6);
      gsap.to(speed, {
        rate: 1 + boost,
        duration: 0.25,
        overwrite: true,
        onUpdate: apply,
        onComplete: () => {
          gsap.to(speed, { rate: 1, duration: 1.4, ease: "power2.out", onUpdate: apply });
        },
      });
    },
  });
  return () => {
    gsap.killTweensOf(speed);
    speed.rate = 1;
    apply();
    undo.forEach((u) => u());
  };
};

const clinics: Builder = (api) => {
  const { root, tl, later } = api;
  titleIn(api, 0);
  const [first, second] = all(root, "[data-s=clinic]");
  tl.fromTo(first, { x: -90, rotation: -3, autoAlpha: 0 }, { x: 0, rotation: 0, autoAlpha: 1, duration: 1.2, ease: "expo.out" }, 0.2)
    .fromTo(second, { x: 90, rotation: 3, autoAlpha: 0 }, { x: 0, rotation: 0, autoAlpha: 1, duration: 1.2, ease: "expo.out" }, 0.3)
    .fromTo("[data-s=clinic] > *", { y: 16, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.6, stagger: 0.05 }, 0.55);

  // Route between the two clinics: pins drop, the dotted road draws,
  // and a small heart keeps travelling between them.
  if (root.querySelector("[data-s=route]")) {
    tl.fromTo("[data-s=pin]", { y: -50, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.9, stagger: 0.35, ease: "bounce.out" }, 0.8);
    drawIn(tl, "[data-s=route] svg", 1.2, 1.3);
    tl.fromTo("[data-s=traveler]", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 }, 2.4).add(() => {
      later(() => {
        gsap.to("[data-s=traveler]", {
          duration: 3,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
          motionPath: { path: "#clinic-route", align: "#clinic-route", alignOrigin: [0.5, 0.5] },
        });
      });
    }, 2.4);
  }
};

const footer: Builder = ({ tl, later }) => {
  tl.set("[data-s=fecg]", { autoAlpha: 1 }, 0)
    .fromTo("[data-s=fecg] [data-ecg-base]", { attr: { "stroke-dashoffset": 1 } }, { attr: { "stroke-dashoffset": 0 }, duration: 2, ease: "power2.inOut" }, 0)
    .fromTo("[data-s=fcrest]", { scale: 0, rotation: -180 }, { scale: 1, rotation: 0, duration: 1.1, ease: "back.out(1.7)" }, 0.2)
    .fromTo("[data-s=fcol]", { y: 40, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.9, stagger: 0.12 }, 0.25);
  drawIn(tl, "[data-s=fswoosh]", 0.7);
  drawIn(tl, "[data-s=ftagline]", 0.8, 1.6);
  tl.add(() => {
    later(() => {
      gsap.set("[data-s=fecg] [data-ecg-pulse]", { opacity: 1 });
      gsap.fromTo(
        "[data-s=fecg] [data-ecg-pulse]",
        { attr: { "stroke-dashoffset": 0.07 } },
        { attr: { "stroke-dashoffset": -0.93 }, duration: 5, ease: "none", repeat: -1 }
      );
    });
  }, 2);
};

export const SCENES = { specializations, about, booking, experience, testimonials, clinics, footer } satisfies Record<string, Builder>;
export type SceneName = keyof typeof SCENES;
