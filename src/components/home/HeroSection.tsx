"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Heart } from "lucide-react";
import { DOCTOR_PROFILE } from "@/data/doctor-data";
import { useBooking } from "../providers/BookingContext";
import { LeafSprig, MotherBabyLineArt } from "./Decorations";
import { EcgLine } from "../motion/Ecg";
import {
  gsap,
  motionAllowed,
  onIntroReady,
  SplitText,
  useGsapScene,
} from "../motion/useGsapScene";

const HERO_POINTS = [
  "High-Risk Pregnancy",
  "Menstrual & Hormonal Health",
  "Advanced Laparoscopic Surgery",
  "Menopause Care",
  "Infertility Treatment",
  "Preventive Women's Health",
];

/**
 * Hero scene: everything waits hidden (class `scene-in`) and plays in as one
 * timeline once the logo intro leaves. Then the circle breathes, the leaves
 * sway, a heartbeat runs along the bottom, and the layers drift apart on
 * scroll (and with the mouse) for depth.
 */
function useHeroScene(root: React.RefObject<HTMLElement | null>) {
  useGsapScene(root, (ctx) => {
    if (!motionAllowed()) return;

    const play = () => {
      const title = new SplitText("[data-hero-title]", {
        type: "lines,chars",
        mask: "lines",
      });
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      // Stage: pink circle swells, the doctor rises out of it, leaves unfurl
      tl.fromTo("[data-hero-circle]", { scale: 0.5, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 1.5, ease: "expo.out" }, 0)
        .fromTo(
          "[data-hero-photo]",
          { clipPath: "inset(100% 0% 0% 0%)", y: 50, scale: 1.05, autoAlpha: 1 },
          { clipPath: "inset(0% 0% 0% 0%)", y: 0, scale: 1, duration: 1.4, ease: "expo.out" },
          0.15
        )
        .fromTo(".hero-leaf", { scale: 0, rotation: -40, autoAlpha: 0 }, { scale: 1, rotation: 0, autoAlpha: 1, duration: 1.1, ease: "back.out(1.7)", stagger: 0.2 }, 0.8)

        // Copy: badge, keyword line, headline letter by letter, swoosh draws
        .fromTo("[data-hero-badge]", { y: 18, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.7 }, 0.25)
        .fromTo("[data-hero-kicker]", { autoAlpha: 0, letterSpacing: "0.35em" }, { autoAlpha: 1, letterSpacing: "0.08em", duration: 1.1 }, 0.35)
        .set("[data-hero-title]", { autoAlpha: 1 }, 0.45)
        .from(
          title.chars,
          {
            yPercent: 115,
            rotation: 5,
            duration: 0.95,
            stagger: 0.022,
            ease: "power4.out",
            // Give the heading back its plain markup once it has landed.
            onComplete: () => title.revert(),
          },
          0.45
        )
        .fromTo("[data-hero-swoosh]", { clipPath: "inset(0% 100% 0% 0%)", autoAlpha: 1 }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.9, ease: "power2.inOut" }, 1.15)
        .fromTo("[data-hero-sub]", { y: 16, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.8 }, 1.05)
        .fromTo("[data-hero-point]", { x: -16, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: 0.6, stagger: 0.07 }, 1.15)
        .fromTo("[data-hero-check]", { scale: 0 }, { scale: 1, duration: 0.5, stagger: 0.07, ease: "back.out(3)" }, 1.25)
        .fromTo("[data-hero-cta] > *", { y: 18, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.7, stagger: 0.12 }, 1.5)

        // Right column: line-art blooms, the quote writes itself left to right
        .fromTo("[data-hero-art]", { scale: 0.85, y: 24, autoAlpha: 0 }, { scale: 1, y: 0, autoAlpha: 1, duration: 1.3, ease: "expo.out" }, 0.6)
        .fromTo(
          "[data-hero-quote]",
          { clipPath: "inset(-10% 100% -10% 0%)", autoAlpha: 1 },
          { clipPath: "inset(-10% 0% -10% 0%)", duration: 1.8, ease: "power1.inOut", clearProps: "clipPath" },
          1.1
        )
        .fromTo("[data-hero-quote-swoosh]", { clipPath: "inset(0% 100% 0% 0%)", autoAlpha: 1 }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.7, ease: "power2.inOut" }, 2.6)

        // Heartbeat line draws across the bottom of the hero
        .set("[data-hero-ecg]", { autoAlpha: 1 }, 0.8)
        // (attr, not CSS: the path uses pathLength=1, and CSS px values get rounded)
        .fromTo("[data-hero-ecg] [data-ecg-base]", { attr: { "stroke-dashoffset": 1 } }, { attr: { "stroke-dashoffset": 0 }, duration: 2.4, ease: "power2.inOut" }, 0.8);

      // Idle life once the entrance has played
      tl.add(() => {
        gsap.to("[data-hero-circle]", { scale: 1.035, duration: 3.2, ease: "sine.inOut", yoyo: true, repeat: -1 });
        gsap.to(".hero-leaf", { rotation: 4, duration: 2.8, ease: "sine.inOut", yoyo: true, repeat: -1, stagger: 0.6 });
        gsap.set("[data-hero-ecg] [data-ecg-pulse]", { opacity: 1 });
        gsap.fromTo(
          "[data-hero-ecg] [data-ecg-pulse]",
          { attr: { "stroke-dashoffset": 0.07 } },
          { attr: { "stroke-dashoffset": -0.93 }, duration: 5, ease: "none", repeat: -1 }
        );
      });
    };

    // Depth on scroll and mouse (larger screens only)
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      const scroll = { trigger: root.current, start: "top top", end: "bottom top", scrub: 0.6 };
      gsap.to("[data-hero-media]", { y: 90, ease: "none", scrollTrigger: scroll });
      gsap.to("[data-hero-circle]", { yPercent: 10, ease: "none", scrollTrigger: scroll });
      gsap.to("[data-hero-copy]", { y: -40, ease: "none", scrollTrigger: scroll });
      gsap.to("[data-hero-side]", { y: -70, ease: "none", scrollTrigger: scroll });
    });
    mm.add("(min-width: 1024px) and (pointer: fine)", () => {
      const el = root.current;
      if (!el) return;
      const mk = (sel: string, prop: "x" | "y") => gsap.quickTo(sel, prop, { duration: 1.2, ease: "power3.out" });
      const circleX = mk("[data-hero-circle]", "x"), circleY = mk("[data-hero-circle]", "y");
      const artX = mk("[data-hero-float]", "x"), artY = mk("[data-hero-float]", "y");
      const leafX = mk(".hero-leaf", "x"), leafY = mk(".hero-leaf", "y");
      const onMove = (e: MouseEvent) => {
        const r = el.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width - 0.5;
        const ny = (e.clientY - r.top) / r.height - 0.5;
        circleX(nx * 28); circleY(ny * 20);
        artX(nx * -18); artY(ny * -14);
        leafX(nx * -36); leafY(ny * -26);
      };
      el.addEventListener("mousemove", onMove);
      return () => el.removeEventListener("mousemove", onMove);
    });

    const stop = onIntroReady(() => ctx.add(play));
    return () => {
      stop();
      mm.revert();
    };
  });
}

export function HeroSection() {
  const { openBooking } = useBooking();
  const root = useRef<HTMLElement>(null);
  useHeroScene(root);

  return (
    <section ref={root} className="hero-wash relative overflow-hidden">
      <div className="relative mx-auto grid max-w-[1600px] grid-cols-1 lg:min-h-[440px] lg:grid-cols-[minmax(0,35%)_minmax(0,1fr)_minmax(0,23%)] xl:min-h-[460px]">
        {/* Doctor photo (background removed) standing in front of a soft pink circle */}
        <div data-hero-media className="relative h-[340px] sm:h-[480px] lg:h-auto">
          <div
            data-hero-circle
            className="scene-in absolute top-[54%] left-1/2 aspect-square h-[84%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blush-strong/75 lg:h-[88%]"
          />
          <div
            data-hero-photo
            className="scene-in absolute inset-x-0 top-5 bottom-0 [mask-image:linear-gradient(to_bottom,#000_88%,transparent_100%)] lg:top-6"
          >
            <Image
              src="/images/dr-sunita-chouhan.png"
              alt={`${DOCTOR_PROFILE.name} — ${DOCTOR_PROFILE.tagline} in Indore`}
              fill
              preload
              quality={90}
              // Large screens are zoomed up in globals.css, so ask for the full-size file there.
              sizes="(min-width: 2400px) 1080px, (min-width: 1900px) 750px, (max-width: 640px) 300px, (max-width: 1024px) 400px, 460px"
              className="object-contain object-bottom"
            />
          </div>
          <LeafSprig className="scene-in hero-leaf pointer-events-none absolute -bottom-3 -left-3 z-10 h-20 w-20 origin-bottom-left rotate-[8deg] sm:h-24 sm:w-24" />
        </div>

        {/* Copy */}
        <div data-hero-copy className="relative z-10 px-5 pt-6 pb-8 sm:px-10 lg:py-10 lg:pr-4 lg:pl-8 xl:pl-12">
          <span
            data-hero-badge
            className="scene-in inline-flex items-center gap-2 rounded-full bg-white/75 px-4 py-1.5 font-sans text-sm font-medium text-emerald-teal shadow-sm xl:text-base"
          >
            <Heart className="heartbeat h-4 w-4 fill-rose-terracotta text-rose-terracotta" />
            {DOCTOR_PROFILE.experienceYears}+ Years of Experience
          </span>

          <h1 className="mt-4 font-serif text-emerald-teal">
            {/* Keyword line: what search engines and AI answers read first */}
            <span
              data-hero-kicker
              className="scene-in block font-sans text-[13px] font-semibold tracking-[0.08em] text-rose-terracotta uppercase sm:text-sm 2xl:text-[15px]"
            >
              Gynecologist &amp; Laparoscopic Surgeon in Indore
            </span>
            <span
              data-hero-title
              className="scene-in mt-2 block text-[34px] font-bold leading-[1.1] sm:text-5xl lg:text-[38px] xl:text-[44px] 2xl:text-[54px]"
            >
              Compassionate Care.
              <br />
              Experienced Hands.
            </span>
          </h1>
          <span data-hero-swoosh className="scene-in swoosh mt-3 w-[180px] sm:w-[250px]" />

          <p data-hero-sub className="scene-in mt-5 font-sans text-[15px] text-ink-primary sm:text-base 2xl:text-[17px]">
            Expert Obstetric &amp; Gynaecological Care for Every Stage of
            Womanhood
          </p>

          <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2.5 sm:gap-x-8">
            {HERO_POINTS.map((point) => (
              <li
                key={point}
                data-hero-point
                className="scene-in flex items-start gap-2 font-sans text-[13px] leading-snug text-ink-secondary sm:items-center sm:gap-2.5 sm:text-[15px] lg:text-sm 2xl:text-[15px]"
              >
                <span
                  data-hero-check
                  className="mt-px flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-sage sm:mt-0"
                >
                  <Check className="h-2.5 w-2.5 text-white" strokeWidth={3.5} />
                </span>
                {point}
              </li>
            ))}
          </ul>

          <div data-hero-cta className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4">
            <button
              type="button"
              onClick={() => openBooking()}
              className="scene-in group inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-rose-terracotta px-6 py-3 font-sans text-[15px] font-semibold text-white shadow-[0_14px_30px_-14px_rgba(208,112,122,0.9)] transition-colors hover:bg-rose-hover sm:px-7 sm:py-3.5 sm:text-base"
            >
              Book Appointment
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
            <Link
              href="/about"
              className="scene-in border-b-2 border-rose-terracotta/50 pb-0.5 font-sans text-[15px] font-medium text-ink-secondary transition-colors hover:text-rose-terracotta sm:text-base"
            >
              Know More
            </Link>
          </div>
        </div>

        {/* Mother & baby line-art + quote */}
        <div
          data-hero-side
          className="relative flex items-center justify-center gap-4 border-t border-rose-terracotta/10 px-5 py-6 lg:flex-col lg:gap-0 lg:border-0 lg:px-4 lg:py-6"
        >
          <LeafSprig className="scene-in hero-leaf pointer-events-none absolute -top-5 -right-5 hidden h-28 w-28 -scale-x-100 rotate-[195deg] opacity-80 lg:block" />
          <div data-hero-art className="scene-in w-[110px] shrink-0 sm:w-[140px] lg:w-full lg:max-w-[250px]">
            <div data-hero-float>
              <MotherBabyLineArt className="h-auto w-full" />
            </div>
          </div>
          <div className="lg:-mt-2 lg:text-center">
            <p
              data-hero-quote
              className="scene-in -rotate-[4deg] font-script text-[22px] leading-[1.25] text-emerald-teal sm:text-[26px] xl:text-[30px]"
            >
              Healthy Women...
              <br />
              <span className="pl-4 lg:pl-6">Healthy Families...</span>
              <br />
              A Healthier Society...
            </p>
            <span data-hero-quote-swoosh className="scene-in swoosh mt-2 w-[100px] -rotate-[4deg] lg:ml-12 lg:w-[120px]" />
          </div>
        </div>
      </div>

      {/* Heartbeat line along the bottom edge */}
      <div data-hero-ecg className="scene-in pointer-events-none absolute inset-x-0 bottom-1 z-0 h-7 sm:h-9">
        <EcgLine className="h-full w-full" />
      </div>
    </section>
  );
}
