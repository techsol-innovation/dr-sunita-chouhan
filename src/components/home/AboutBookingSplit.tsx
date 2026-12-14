"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ClipboardList, Phone, User } from "lucide-react";
import { DOCTOR_PROFILE, SPECIALIZATIONS } from "@/data/doctor-data";
import { useBooking } from "../providers/BookingContext";
import { LeafSprig, MotherBabyLineArt } from "./Decorations";
import { Scene } from "../motion/Scene";

export function AboutBookingSplit() {
  const { openBooking } = useBooking();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [concern, setConcern] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Opens the full booking drawer pre-filled; it validates and confirms.
    openBooking(concern || undefined, undefined, name, phone);
  };

  return (
    <section className="overflow-hidden bg-alabaster pt-2 pb-16 sm:pb-20">
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-8">
        {/* About — image bleeds to the left edge */}
        <Scene name="about">
        <div className="grid grid-cols-1 items-center gap-6 px-5 sm:grid-cols-[minmax(0,42%)_minmax(0,1fr)] sm:gap-8 sm:pl-0 sm:pr-8 lg:pr-0">
          <div className="relative">
            <div data-s="leaf" className="pointer-events-none absolute -top-4 -left-3 z-10 origin-bottom-right">
              <LeafSprig className="h-20 w-20 -rotate-12 sm:h-24 sm:w-24" />
            </div>
            {/* The photo is already cut to an oval (transparent corners); the frame matches it. */}
            <div data-s="oval" className="relative mx-auto aspect-[1017/1277] w-[78%] max-w-[320px] overflow-hidden rounded-[50%] shadow-[0_24px_50px_-30px_rgba(31,78,78,0.55)] sm:ml-6 sm:w-[calc(100%-1.5rem)] sm:max-w-[380px] xl:ml-10 xl:w-[calc(100%-2.5rem)]">
              <Image
                src="/images/dr-sunita-with-newborn.png"
                alt="Dr. Sunita Chouhan holding a newborn baby — obstetrician and gynaecologist in Indore"
                fill
                quality={90}
                sizes="(min-width: 2400px) 1080px, (min-width: 1900px) 750px, (max-width: 640px) 78vw, 380px"
                className="object-cover"
              />
            </div>
          </div>

          <div className="text-center sm:text-left">
            <h2 data-s="heading" className="font-serif text-[26px] font-bold leading-tight text-emerald-teal sm:text-[28px] xl:text-[30px] 2xl:text-[32px]">
              About {DOCTOR_PROFILE.name}
            </h2>
            <span data-s="swoosh" className="swoosh mx-auto mt-2 w-[110px] sm:mx-0" />
            <p data-s="copy" className="mt-4 font-sans text-[15px] leading-[1.75] text-ink-secondary xl:text-base">
              A {DOCTOR_PROFILE.designation} at Kokilaben Dhirubhai Ambani
              Hospital, Indore, with over {DOCTOR_PROFILE.experienceYears}{" "}
              years of clinical experience. {DOCTOR_PROFILE.name} is committed
              to providing the highest standard of care with compassion and
              expertise.
            </p>
            <Link
              href="/about"
              data-s="cta"
              className="group mt-5 inline-flex items-center gap-2 rounded-full bg-rose-terracotta px-5 py-2.5 font-sans text-sm font-semibold text-white transition-colors hover:bg-rose-hover"
            >
              Learn More
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
        </Scene>

        {/* Booking panel — bleeds to the right edge on desktop */}
        <Scene name="booking" className="px-4 sm:px-6 lg:px-0">
            <div data-s="panel" className="relative overflow-hidden rounded-[24px] bg-emerald-teal px-5 py-7 sm:px-8 sm:py-9 md:pr-[36%] lg:rounded-l-[32px] lg:rounded-r-none lg:pr-[32%] xl:px-10 xl:pr-[30%]">
              {/* Soft corner glow + faint mother & baby art, fully inside the panel */}
              <div className="pointer-events-none absolute -right-16 -bottom-20 hidden h-64 w-64 rounded-full bg-white/[0.04] md:block" />
              <div data-s="panel-art" className="pointer-events-none absolute right-[1%] bottom-0 hidden aspect-[480/464] h-[86%] md:block">
                <MotherBabyLineArt light animate={false} className="h-full w-full" />
              </div>
              <div className="relative max-w-[460px]">
                <h2 data-s="heading" className="font-serif text-[26px] font-bold leading-tight text-white sm:text-[30px] 2xl:text-[32px]">
                  Book Your Appointment
                </h2>
                <p data-s="copy" className="mt-2 font-sans text-[15px] text-white/90">
                  Take the first step towards better women&apos;s health.
                </p>

                <form
                  onSubmit={handleSubmit}
                  className="mt-5 grid grid-cols-1 gap-3 sm:mt-6 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]"
                >
                  <label data-s="field" className="relative block">
                    <span className="sr-only">Your Name</span>
                    <User className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-ink-muted" />
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your Name"
                      autoComplete="name"
                      className="w-full rounded-xl border border-transparent bg-white py-3.5 pr-4 pl-11 font-sans text-sm text-ink-primary placeholder:text-ink-muted focus:border-rose-terracotta focus:outline-none"
                    />
                  </label>
                  <label data-s="field" className="relative block">
                    <span className="sr-only">Phone Number</span>
                    <Phone className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-ink-muted" />
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Phone Number"
                      autoComplete="tel"
                      inputMode="tel"
                      className="w-full rounded-xl border border-transparent bg-white py-3.5 pr-4 pl-11 font-sans text-sm text-ink-primary placeholder:text-ink-muted focus:border-rose-terracotta focus:outline-none"
                    />
                  </label>
                  <label data-s="field" className="relative block">
                    <span className="sr-only">Select Concern</span>
                    <ClipboardList className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-ink-muted" />
                    <select
                      value={concern}
                      onChange={(e) => setConcern(e.target.value)}
                      className="w-full appearance-none rounded-xl border border-transparent bg-white py-3.5 pr-10 pl-11 font-sans text-sm text-ink-primary focus:border-rose-terracotta focus:outline-none"
                      style={{
                        backgroundImage:
                          "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20' fill='none' stroke='%2377817f' stroke-width='2'%3E%3Cpath d='M5 8l5 5 5-5'/%3E%3C/svg%3E\")",
                        backgroundRepeat: "no-repeat",
                        backgroundPosition: "right 14px center",
                        backgroundSize: "16px",
                      }}
                    >
                      <option value="">Select Concern</option>
                      {SPECIALIZATIONS.map((s) => (
                        <option key={s.slug} value={s.title}>
                          {s.shortTitle}
                        </option>
                      ))}
                    </select>
                  </label>
                  <button
                    data-s="field"
                    type="submit"
                    className="group inline-flex items-center justify-center gap-2 rounded-full bg-rose-terracotta px-6 py-3.5 font-sans text-sm font-semibold text-white transition-colors hover:bg-rose-hover"
                  >
                    Book Now
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </form>
              </div>
            </div>
          </Scene>
      </div>
    </section>
  );
}
