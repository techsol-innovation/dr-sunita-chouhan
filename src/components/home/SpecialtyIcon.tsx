import React from "react";
import type { SpecializationItem } from "@/data/doctor-data";

type IconKey = SpecializationItem["iconKey"];

const ROSE = "#D0707A";
const TEAL = "#1F4E4E";
const SAGE = "#5E9480";

export function SpecialtyIcon({
  iconKey,
  className = "h-9 w-9",
}: {
  iconKey: IconKey;
  className?: string;
}) {
  const s = { fill: "none", strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  switch (iconKey) {
    case "pregnancy":
      return (
        <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
          <circle cx="19" cy="7.5" r="4" fill={ROSE} />
          <path
            d="M16 13c-3 2.5-3.4 7.5-1.6 11.2-1.4 4-1 9 .6 13.8h8c.3-1.8.3-3.6 0-5.6 5.2-.9 7-6 5.2-9.4-1.3-2.4-3.6-3.6-6-3.8.3-2.2-.6-4.8-2.6-6.2H16Z"
            fill={ROSE}
          />
          <path d="M22.5 21.4c2.6.4 4 2.4 3.4 4.6" stroke="#FBE9E7" strokeWidth="1.4" {...s} />
        </svg>
      );
    case "infertility":
      return (
        <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
          <circle cx="20" cy="20" r="13" stroke={TEAL} strokeWidth="2.4" {...s} />
          <circle cx="20" cy="20" r="8.5" fill="#DCE9E2" />
          <circle cx="16.5" cy="18" r="2.6" fill={SAGE} />
          <circle cx="23.5" cy="18.5" r="2.2" fill={SAGE} />
          <circle cx="20" cy="23.8" r="2.4" fill={SAGE} />
        </svg>
      );
    case "laparoscopy":
      return (
        <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
          <path d="M9 31 29 11" stroke={ROSE} strokeWidth="2.6" {...s} />
          <path d="M29 11l3.5-3.5M27 8.5l4.5 4.5" stroke={ROSE} strokeWidth="2.2" {...s} />
          <circle cx="8" cy="32" r="2.6" stroke={ROSE} strokeWidth="2" {...s} />
          <path d="M14 10 30 30" stroke={TEAL} strokeWidth="2.2" {...s} />
          <circle cx="12.5" cy="8.5" r="2.4" stroke={TEAL} strokeWidth="2" {...s} />
        </svg>
      );
    case "pcos":
      return (
        <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
          <path d="M14 13.5c0 9 2.6 14 6 14s6-5 6-14c-2-1.5-10-1.5-12 0Z" fill={TEAL} />
          <path d="M14 14c-3.5-2.6-6.5-1.4-7.6 2.4M26 14c3.5-2.6 6.5-1.4 7.6 2.4" stroke={TEAL} strokeWidth="2.2" {...s} />
          <circle cx="6.6" cy="19.6" r="2.8" fill={SAGE} />
          <circle cx="33.4" cy="19.6" r="2.8" fill={SAGE} />
          <path d="M20 27.5v6" stroke={TEAL} strokeWidth="3" {...s} />
          <path d="M18 18.5c1.2 1.2 2.8 1.2 4 0" stroke="#DCE9E2" strokeWidth="1.4" {...s} />
        </svg>
      );
    case "menopause":
      return (
        <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
          <path d="M20 8c-4.5 5-4.5 13 0 21 4.5-8 4.5-16 0-21Z" {...s} fill="#F4D6D4" stroke={ROSE} strokeWidth="1.8" />
          <path d="M20 29C12.5 27.5 9 21.5 9.5 15c5.5 1.5 9 6 10.5 14Z" {...s} fill="#F4D6D4" stroke={ROSE} strokeWidth="1.8" />
          <path d="M20 29c7.5-1.5 11-7.5 10.5-14-5.5 1.5-9 6-10.5 14Z" {...s} fill="#F4D6D4" stroke={ROSE} strokeWidth="1.8" />
          <path d="M20 29.5c-6 1.6-11.4-.4-14.4-4.6 4.4-1 9.6.4 14.4 4.6ZM20 29.5c6 1.6 11.4-.4 14.4-4.6-4.4-1-9.6.4-14.4 4.6Z" stroke={ROSE} strokeWidth="1.8" {...s} />
        </svg>
      );
    case "preventive":
      return (
        <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
          <path d="M20 5 32 9.5v9c0 8-5 13.4-12 16.5C13 31.9 8 26.5 8 18.5v-9L20 5Z" fill={TEAL} />
          <path d="M20 13.5v11M14.5 19h11" stroke="#FFFFFF" strokeWidth="3" {...s} />
        </svg>
      );
    case "hysteroscopy":
    default:
      return (
        <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
          <circle cx="17" cy="17" r="9" stroke={TEAL} strokeWidth="2.4" {...s} />
          <circle cx="17" cy="17" r="3.2" fill={ROSE} />
          <path d="M23.5 23.5 33 33" stroke={TEAL} strokeWidth="3" {...s} />
        </svg>
      );
  }
}
