"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarCheck, Menu, X } from "lucide-react";
import { BrandCrest } from "./BrandMark";
import { useBooking } from "./providers/BookingContext";
import { DOCTOR_PROFILE } from "@/data/doctor-data";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Specializations", href: "/specializations" },
  { label: "Articles", href: "/articles" },
  { label: "Patient Info", href: "/patient-info" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const { openBooking } = useBooking();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isRouteActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        scrolled
          ? "glass-editorial py-3 shadow-[0_10px_30px_-16px_rgba(21,60,59,0.12)]"
          : "bg-alabaster/95 backdrop-blur-md border-b border-emerald-teal/8 py-3.5"
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Identity */}
        <Link href="/" className="group flex items-center gap-3">
          <BrandCrest className="h-10 w-10 shrink-0 transition-transform duration-300 group-hover:scale-105" />
          <div className="leading-tight">
            <span className="block font-serif text-xl sm:text-2xl tracking-tight text-emerald-teal">
              {DOCTOR_PROFILE.name}
            </span>
            <span className="block font-sans text-[11px] font-medium tracking-wide text-ink-muted">
              {DOCTOR_PROFILE.credentials} • Indore
            </span>
          </div>
        </Link>

        {/* Minimalist Multi-Page Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-1"
        >
          {NAV_LINKS.map((item) => {
            const active = isRouteActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative rounded-full px-4 py-1.5 font-sans text-[13px] font-medium transition-colors",
                  active
                    ? "text-emerald-teal"
                    : "text-ink-secondary hover:text-emerald-teal"
                )}
              >
                {active && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-rose-soft/80"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Clean CTA + Mobile Toggle */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => openBooking()}
            className="hidden sm:inline-flex items-center gap-2 rounded-full bg-emerald-teal px-5 py-2.5 font-sans text-xs font-medium tracking-wide text-white transition-all hover:bg-emerald-deep"
          >
            <CalendarCheck className="h-3.5 w-3.5 text-rose-soft" />
            <span>Book Visit</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-full border border-emerald-teal/15 bg-white text-emerald-teal transition-colors hover:bg-ivory-card"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden border-t border-emerald-teal/10 bg-alabaster px-4 py-5 shadow-lg sm:px-6"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-1.5">
              {NAV_LINKS.map((item) => {
                const active = isRouteActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={cn(
                      "flex items-center justify-between rounded-xl px-4 py-3 font-sans text-sm font-medium transition-colors",
                      active
                        ? "bg-rose-soft/70 text-emerald-teal"
                        : "text-ink-secondary hover:bg-ivory-card"
                    )}
                  >
                    <span>{item.label}</span>
                    <span className="text-xs text-rose-terracotta">→</span>
                  </Link>
                );
              })}
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  openBooking();
                }}
                className="mt-3 flex w-full items-center justify-center gap-2 rounded-full bg-emerald-teal px-5 py-3.5 font-sans text-sm font-medium text-white"
              >
                <CalendarCheck className="h-4 w-4 text-rose-soft" />
                <span>Book Consultation</span>
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
