"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { DOCTOR_PROFILE } from "@/data/doctor-data";
import { MagneticButton } from "./motion/MagneticButton";
import { useBooking } from "./providers/BookingContext";

export function EditorialHero() {
  const { openBooking } = useBooking();
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [0, 32]);

  return (
    <section
      ref={heroRef}
      className="relative overflow-hidden border-b border-emerald-teal/10 bg-alabaster pt-10 pb-16 sm:pt-14 sm:pb-24 lg:pt-16 lg:pb-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Editorial Typography Column */}
          <div className="lg:col-span-7">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="font-display text-xs font-medium tracking-[0.18em] uppercase text-rose-terracotta"
            >
              Obstetrics, Gynaecology &amp; Minimal Access Surgery • Indore
            </motion.p>

            <h1 className="mt-5 font-serif text-5xl sm:text-6xl lg:text-[68px] leading-[1.03] tracking-[-0.015em] text-emerald-teal">
              <span className="block overflow-hidden pb-1">
                <motion.span
                  className="block"
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  transition={{
                    duration: 0.75,
                    delay: 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  Compassionate Care,
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-2">
                <motion.span
                  className="block italic text-rose-terracotta"
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  transition={{
                    duration: 0.8,
                    delay: 0.2,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  Experienced Hands.
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.34 }}
              className="mt-6 max-w-xl font-sans text-base sm:text-[17px] leading-[1.7] text-ink-secondary"
            >
              <strong className="font-semibold text-emerald-teal">
                {DOCTOR_PROFILE.name}
              </strong>{" "}
              ({DOCTOR_PROFILE.credentials}) brings over{" "}
              {DOCTOR_PROFILE.experienceYears} years of clinical and surgical
              mastery—practicing at{" "}
              <strong className="font-medium text-emerald-teal">
                Kokilaben Dhirubhai Ambani Hospital, Indore
              </strong>{" "}
              and{" "}
              <strong className="font-medium text-emerald-teal">
                Women&apos;s Care Clinic, Vijay Nagar
              </strong>
              .
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.44 }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <MagneticButton
                onClick={() => openBooking()}
                className="group rounded-full bg-emerald-teal px-7 py-3.5 font-sans text-sm font-medium text-white shadow-[0_14px_30px_-12px_rgba(21,60,59,0.45)] hover:bg-emerald-deep"
              >
                <span>Book Consultation</span>
                <ArrowRight className="ml-2 h-4 w-4 text-rose-soft transition-transform duration-300 group-hover:translate-x-1" />
              </MagneticButton>

              <Link
                href="/specializations"
                className="inline-flex items-center gap-2 rounded-full border border-emerald-teal/18 bg-white px-6 py-3.5 font-sans text-sm font-medium text-emerald-teal transition-colors hover:border-emerald-teal/40"
              >
                <span>Explore Specializations</span>
              </Link>
            </motion.div>

            {/* Architectural Hairline Facts Strip (No floating stickers) */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.56 }}
              className="mt-12 grid grid-cols-1 gap-6 border-t border-emerald-teal/12 pt-7 sm:grid-cols-3"
            >
              <div>
                <p className="font-display text-2xl font-semibold text-emerald-teal">
                  25+ Years
                </p>
                <p className="mt-0.5 font-sans text-xs text-ink-muted">
                  MBBS MGM Indore (1996) • MS GRMC (2001)
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-semibold text-emerald-teal">
                  4.8★ Trust
                </p>
                <p className="mt-0.5 font-sans text-xs text-ink-muted">
                  Verified Practo &amp; Credihealth consensus
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-semibold text-emerald-teal">
                  F.MAS &amp; FICOG
                </p>
                <p className="mt-0.5 font-sans text-xs text-ink-muted">
                  Life Member: FOGSI &amp; AMASI
                </p>
              </div>
            </motion.div>
          </div>

          {/* Portrait Column (Serene, clean architectural arch) */}
          <div className="mx-auto w-full max-w-[400px] lg:col-span-5 lg:max-w-none">
            <motion.div
              style={{ y: imageY }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden rounded-t-[200px] rounded-b-[24px] border border-emerald-teal/10 bg-ivory-card shadow-[0_32px_70px_-28px_rgba(21,60,59,0.22)]"
            >
              <div className="relative aspect-[3/4] w-full">
                <Image
                  src="/images/dr-sunita-portrait.jpg"
                  alt="Dr. Sunita Chouhan — Obstetrician, Gynaecologist and Laparoscopic Surgeon in Indore"
                  fill
                  priority
                  sizes="(max-width: 1024px) 90vw, 420px"
                  className="object-cover object-top"
                />
              </div>
              <div className="border-t border-emerald-teal/8 bg-white/95 px-6 py-4">
                <p className="font-serif text-lg text-emerald-teal">
                  {DOCTOR_PROFILE.name}
                </p>
                <p className="font-sans text-xs text-ink-muted">
                  Consultant, Mother &amp; Child Care • KDAH Indore
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
