"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarDays, ChevronDown, Menu, X } from "lucide-react";
import { BrandCrest } from "./BrandMark";
import { EcgProgress } from "./motion/Ecg";
import { useBooking } from "./providers/BookingContext";
import { DOCTOR_PROFILE, SPECIALIZATIONS } from "@/data/doctor-data";
import { cn } from "@/lib/utils";

type NavItem = {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
};

const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  {
    label: "Services",
    href: "/specializations",
    children: [
      ...SPECIALIZATIONS.map((s) => ({
        label: s.shortTitle,
        href: `/specializations/${s.slug}`,
      })),
      { label: "View All Services", href: "/specializations" },
    ],
  },
  { label: "Experience", href: "/about#experience" },
  {
    label: "Patient Info",
    href: "/patient-info",
    children: [
      { label: "OPD Timings & Fees", href: "/patient-info" },
      { label: "First Visit & FAQs", href: "/patient-info#faqs" },
      { label: "Clinic Locations", href: "/contact" },
    ],
  },
  { label: "Testimonials", href: "/#testimonials" },
  { label: "Blog", href: "/articles" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const { openBooking } = useBooking();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) => {
    const path = href.split("#")[0];
    if (href.includes("#")) return false;
    if (path === "/") return pathname === "/";
    return pathname === path || pathname.startsWith(`${path}/`);
  };

  const closeAll = () => {
    setMobileOpen(false);
    setOpenDropdown(null);
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b transition-all duration-300",
        scrolled
          ? "border-emerald-teal/10 bg-alabaster/95 py-2.5 shadow-[0_10px_30px_-18px_rgba(31,78,78,0.25)] backdrop-blur-md"
          : "border-transparent bg-alabaster py-3.5"
      )}
    >
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 2xl:px-12">
        <Link href="/" className="group flex items-center gap-3" onClick={closeAll}>
          <BrandCrest
            priority
            data-brand-mark=""
            className="h-11 w-11 shrink-0 transition-transform duration-300 group-hover:scale-105 sm:h-14 sm:w-14"
          />
          {/* Thin divider, as in the logo */}
          <span aria-hidden="true" className="hidden h-10 w-px bg-emerald-teal/35 sm:block" />
          <div className="leading-tight">
            <span className="block whitespace-nowrap font-serif text-[19px] font-semibold text-emerald-teal sm:text-2xl 2xl:text-[26px]">
              {DOCTOR_PROFILE.name}
            </span>
            <span className="block whitespace-nowrap font-sans text-xs text-ink-secondary sm:text-sm 2xl:text-[15px]">
              {DOCTOR_PROFILE.tagline}
            </span>
          </div>
        </Link>

        <nav aria-label="Primary" className="hidden xl:flex items-center gap-0.5">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            if (!item.children) {
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={cn(
                    "whitespace-nowrap rounded-full px-3 py-2 font-sans text-sm font-medium transition-colors 2xl:px-4 2xl:text-[15px]",
                    active
                      ? "bg-rose-soft text-rose-terracotta"
                      : "text-ink-primary hover:text-rose-terracotta"
                  )}
                >
                  {item.label}
                </Link>
              );
            }
            const open = openDropdown === item.label;
            return (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => setOpenDropdown(item.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button
                  type="button"
                  aria-expanded={open}
                  onClick={() => setOpenDropdown(open ? null : item.label)}
                  className={cn(
                    "inline-flex items-center gap-1 whitespace-nowrap rounded-full px-3 py-2 font-sans text-sm font-medium transition-colors 2xl:px-4 2xl:text-[15px]",
                    active
                      ? "bg-rose-soft text-rose-terracotta"
                      : "text-ink-primary hover:text-rose-terracotta"
                  )}
                >
                  {item.label}
                  <ChevronDown
                    className={cn("h-3.5 w-3.5 transition-transform", open && "rotate-180")}
                  />
                </button>
                <AnimatePresence>
                  {open && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      transition={{ duration: 0.15 }}
                      className="absolute left-0 top-full pt-2"
                    >
                      <div className="w-64 rounded-2xl border border-emerald-teal/10 bg-white p-2 shadow-[0_20px_40px_-20px_rgba(31,78,78,0.35)]">
                        {item.children.map((child) => (
                          <Link
                            key={child.href + child.label}
                            href={child.href}
                            onClick={closeAll}
                            className="block rounded-xl px-3.5 py-2.5 font-sans text-sm text-ink-primary transition-colors hover:bg-blush-card hover:text-rose-terracotta"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => openBooking()}
            className="hidden sm:inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-rose-terracotta px-5 py-3 font-sans text-sm font-semibold text-white shadow-[0_12px_24px_-12px_rgba(208,112,122,0.8)] transition-colors hover:bg-rose-hover"
          >
            <CalendarDays className="h-4 w-4" />
            Book Appointment
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((p) => !p)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex xl:hidden h-10 w-10 items-center justify-center rounded-full border border-emerald-teal/15 bg-white text-emerald-teal"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="xl:hidden overflow-hidden border-t border-emerald-teal/10 bg-alabaster"
          >
            <nav aria-label="Mobile" className="flex flex-col gap-1 px-4 py-4 sm:px-6">
              {NAV_ITEMS.map((item) =>
                item.children ? (
                  <div key={item.label}>
                    <button
                      type="button"
                      onClick={() =>
                        setMobileExpanded((p) => (p === item.label ? null : item.label))
                      }
                      className="flex w-full items-center justify-between rounded-xl px-4 py-3 font-sans text-sm font-medium text-ink-primary hover:bg-blush-card"
                    >
                      {item.label}
                      <ChevronDown
                        className={cn(
                          "h-4 w-4 transition-transform",
                          mobileExpanded === item.label && "rotate-180"
                        )}
                      />
                    </button>
                    {mobileExpanded === item.label && (
                      <div className="ml-4 border-l border-rose-terracotta/30 pl-2">
                        {item.children.map((child) => (
                          <Link
                            key={child.href + child.label}
                            href={child.href}
                            onClick={closeAll}
                            className="block rounded-lg px-3 py-2 font-sans text-sm text-ink-secondary hover:text-rose-terracotta"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={closeAll}
                    className={cn(
                      "rounded-xl px-4 py-3 font-sans text-sm font-medium",
                      isActive(item.href)
                        ? "bg-rose-soft text-rose-terracotta"
                        : "text-ink-primary hover:bg-blush-card"
                    )}
                  >
                    {item.label}
                  </Link>
                )
              )}
              <button
                type="button"
                onClick={() => {
                  closeAll();
                  openBooking();
                }}
                className="mt-3 flex w-full items-center justify-center gap-2 rounded-full bg-rose-terracotta px-5 py-3.5 font-sans text-sm font-semibold text-white"
              >
                <CalendarDays className="h-4 w-4" />
                Book Appointment
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
      {/* Heartbeat line that draws itself as the page scrolls */}
      <EcgProgress />
    </header>
  );
}
