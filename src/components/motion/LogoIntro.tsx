"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { DOCTOR_PROFILE } from "@/data/doctor-data";

gsap.registerPlugin(SplitText);

/**
 * Opening title: the logo builds itself piece by piece, the name types in,
 * then the mark flies into its place in the header.
 *
 * Plays on every full page load (including refresh), not on in-site
 * navigation, and never for visitors who ask for reduced motion. The inline script in the layout
 * decides this before the first paint (html[data-intro]).
 */
export function LogoIntro() {
  const root = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const el = root.current;
    const html = document.documentElement;
    if (!el || html.dataset.intro !== "play") {
      setDone(true);
      return;
    }
    el.style.animation = "none"; // cancel the CSS failsafe, GSAP takes over

    const q = gsap.utils.selector(el);
    const split = new SplitText(q("[data-intro-name]"), { type: "chars", mask: "chars" });

    const finish = () => {
      html.dataset.intro = "done";
      window.dispatchEvent(new Event("intro:done"));
      setDone(true);
    };

    const tl = gsap.timeline({ defaults: { ease: "power3.out" }, onComplete: finish });

    tl.set(q(".intro-layer"), { autoAlpha: 1 })
      // Crescent draws itself around the mark
      .fromTo(q("[data-l=crescent]"), { "--sweep": "0deg" }, { "--sweep": "280deg", duration: 0.7, ease: "power2.inOut" }, 0)
      // Mother & baby appear like ink flowing from the top
      .fromTo(q("[data-l=figure]"), { "--reveal": "0%", y: 10 }, { "--reveal": "130%", y: 0, duration: 0.8, ease: "power2.inOut" }, 0.1)
      // Leaf grows from its stem
      .fromTo(q("[data-l=leaf]"), { scale: 0, rotate: -35 }, { scale: 1, rotate: 0, duration: 0.55, ease: "back.out(1.8)" }, 0.6)
      // Plus spins into place
      .fromTo(q("[data-l=cross]"), { scale: 0, rotate: -180 }, { scale: 1, rotate: 0, duration: 0.5, ease: "back.out(2.6)" }, 0.75)
      // Divider grows, name rises letter by letter, tagline settles
      .fromTo(q("[data-intro-divider]"), { scaleY: 0, scaleX: 0 }, { scaleY: 1, scaleX: 1, duration: 0.4 }, 0.65)
      .from(split.chars, { yPercent: 110, duration: 0.5, stagger: 0.015 }, 0.7)
      .fromTo(q("[data-intro-tagline]"), { autoAlpha: 0, letterSpacing: "0.4em" }, { autoAlpha: 1, letterSpacing: "0.08em", duration: 0.6 }, 1.0)
      .fromTo(q("[data-intro-dash]"), { scaleX: 0 }, { scaleX: 1, duration: 0.4, stagger: 0.06 }, 1.15)
      // A gentle heartbeat of the whole mark before leaving
      .to(q("[data-intro-mark]"), { scale: 1.06, duration: 0.18, ease: "power1.out", yoyo: true, repeat: 1 }, 1.45)
      .addLabel("exit", 1.8);

    // Exit: the mark flies to the header logo while the stage fades away.
    tl.add(() => {
      // Let the page start its own entrance while the intro leaves.
      html.dataset.introExit = "1";
      window.dispatchEvent(new Event("intro:exit"));
      const target = document.querySelector<HTMLElement>("[data-brand-mark]");
      const mark = q("[data-intro-mark]")[0] as HTMLElement;
      const exit = gsap.timeline();
      if (target && mark && target.offsetParent !== null) {
        const from = mark.getBoundingClientRect();
        const to = target.getBoundingClientRect();
        exit.to(mark, {
          x: to.left + to.width / 2 - (from.left + from.width / 2),
          y: to.top + to.height / 2 - (from.top + from.height / 2),
          scale: to.width / from.width,
          duration: 0.75,
          ease: "power3.inOut",
        }, 0);
      } else {
        exit.to(mark, { autoAlpha: 0, scale: 0.8, duration: 0.6 }, 0);
      }
      exit
        .to(q("[data-intro-text]"), { autoAlpha: 0, y: -14, duration: 0.45, ease: "power2.in" }, 0)
        .to(q("[data-intro-bg]"), { autoAlpha: 0, duration: 0.6, ease: "power2.inOut" }, 0.15)
        .to(q("[data-intro-skip]"), { autoAlpha: 0, duration: 0.3 }, 0);
      tl.add(exit, "exit");
    }, "exit");

    const skip = () => {
      if (!html.dataset.introExit) {
        html.dataset.introExit = "1";
        window.dispatchEvent(new Event("intro:exit"));
      }
      tl.progress(1);
    };
    const skipBtn = q("[data-intro-skip]")[0];
    skipBtn?.addEventListener("click", skip);

    return () => {
      skipBtn?.removeEventListener("click", skip);
      tl.kill();
      split.revert();
    };
  }, []);

  if (done) return null;

  return (
    <div
      id="site-intro"
      ref={root}
      aria-hidden="true"
      className="fixed inset-0 z-[200] flex items-center justify-center"
    >
      <div data-intro-bg className="absolute inset-0 bg-alabaster" />
      <div className="relative flex flex-col items-center gap-5 px-6 sm:flex-row sm:gap-8">
        {/* The mark, built from four layers cut from the logo */}
        <div data-intro-mark className="relative aspect-square w-[150px] sm:w-[200px] xl:w-[230px]">
          {(["crescent", "figure", "leaf", "cross"] as const).map((l) => (
            <span
              key={l}
              data-l={l}
              className={`intro-layer intro-${l} absolute inset-0 block`}
            >
              <Image
                src={`/images/brand/logo-${l}.png`}
                alt=""
                fill
                preload
                sizes="(min-width: 1280px) 460px, (min-width: 640px) 400px, 300px"
                className="object-contain"
              />
            </span>
          ))}
        </div>

        {/* Divider and text start hidden too (intro-layer), so the name does not
            show on its own before the logo builds; GSAP reveals them in turn. */}
        <span
          data-intro-divider
          className="intro-layer hidden h-[150px] w-px origin-center bg-emerald-teal/45 sm:block xl:h-[170px]"
        />

        <div data-intro-text className="intro-layer text-center sm:text-left">
          <p
            data-intro-name
            className="font-serif text-[length:min(38px,9.6vw)] font-semibold leading-none whitespace-nowrap text-emerald-teal sm:text-[52px] xl:text-[64px]"
          >
            {DOCTOR_PROFILE.name}
          </p>
          <p className="mt-4 flex items-center justify-center gap-2 font-sans sm:gap-3 text-[length:min(13px,3.4vw)] text-emerald-teal sm:justify-start sm:text-base xl:text-lg">
            <span data-intro-dash className="h-px w-4 origin-right bg-emerald-teal/60 sm:w-8" />
            <span data-intro-tagline className="whitespace-nowrap tracking-[0.08em]">
              {DOCTOR_PROFILE.tagline}
            </span>
            <span data-intro-dash className="h-px w-4 origin-left bg-emerald-teal/60 sm:w-8" />
          </p>
        </div>
      </div>

      <button
        type="button"
        data-intro-skip
        className="absolute right-5 bottom-5 rounded-full border border-emerald-teal/20 px-4 py-1.5 font-sans text-xs text-ink-secondary transition-colors hover:text-emerald-teal"
      >
        Skip
      </button>
    </div>
  );
}

/** Runs before the first paint: decides whether the intro plays. */
// It runs only on a full page load (first visit, refresh, hard refresh), so
// moving between pages inside the site never replays the intro.
// It also sets html[data-motion], which the page scenes use to hide their
// elements before they animate in.
export const INTRO_DECIDE_SCRIPT = `(function(){var d=document.documentElement;try{var play=!matchMedia("(prefers-reduced-motion: reduce)").matches;d.dataset.intro=play?"play":"skip";d.dataset.motion=play?"on":"off";}catch(e){d.dataset.intro="skip";d.dataset.motion="off";}})();`;
