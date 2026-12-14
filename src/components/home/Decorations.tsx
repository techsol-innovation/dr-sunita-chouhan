"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const LEAF = "M0 0C6-7 18-8 26 0C18 8 6 7 0 0Z";

/** Sage leaf sprig used in hero / about corners. */
export function LeafSprig({
  className = "h-24 w-24",
  tone = "sage",
}: {
  className?: string;
  tone?: "sage" | "rose" | "light";
}) {
  const fill =
    tone === "rose" ? "#E7A0A6" : tone === "light" ? "rgba(255,255,255,0.22)" : "#5E9480";
  const fill2 =
    tone === "rose" ? "#F4D6D4" : tone === "light" ? "rgba(255,255,255,0.14)" : "#8DB7A5";
  const leaves = [
    { x: 18, y: 92, r: -40, f: fill },
    { x: 30, y: 74, r: -70, f: fill2 },
    { x: 36, y: 70, r: -15, f: fill },
    { x: 50, y: 52, r: -75, f: fill2 },
    { x: 56, y: 48, r: -20, f: fill },
    { x: 70, y: 32, r: -60, f: fill2 },
    { x: 76, y: 28, r: -5, f: fill },
  ];
  return (
    <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
      <path d="M8 112C30 92 60 60 96 16" stroke={fill} strokeWidth="2" strokeLinecap="round" />
      {leaves.map((l, i) => (
        <path
          key={i}
          d={LEAF}
          fill={l.f}
          transform={`translate(${l.x} ${l.y}) rotate(${l.r}) scale(1.15)`}
        />
      ))}
    </svg>
  );
}

/**
 * Mother cradling her baby — the watercolour line illustration from the
 * approved home-page design (public/images/illustrations/mother-baby.png,
 * transparent PNG). `light` renders it as soft white lines for dark panels.
 */
export function MotherBabyLineArt({
  className = "w-full h-auto",
  light = false,
  animate = true,
}: {
  className?: string;
  light?: boolean;
  animate?: boolean;
}) {
  const art = (
    <div className="relative">
      <Image
        src={
          light
            ? "/images/illustrations/mother-baby-panel-v3.png"
            : "/images/illustrations/mother-baby-v3.png"
        }
        alt=""
        aria-hidden="true"
        width={480}
        height={light ? 464 : 544}
        sizes="(max-width: 1024px) 180px, 280px"
        className={cn("h-auto w-full select-none", light && "opacity-75")}
        draggable={false}
      />
      {light ? (
        // Leaf sprig sticker at the bottom-left, as in the design
        <LeafSprig
          tone="light"
          className="absolute bottom-0 left-[4%] aspect-square h-auto w-[26%] -rotate-12"
        />
      ) : (
        // Clean watercolour heart (the one in the source image was too noisy to cut out)
        <svg
          viewBox="0 0 32 28"
          aria-hidden="true"
          className="absolute top-[18%] left-[8%] w-[15%]"
        >
          <defs>
            <linearGradient id="mb-heart" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#F6C3C6" />
              <stop offset="100%" stopColor="#E99AA2" />
            </linearGradient>
          </defs>
          <path
            d="M16 27C14 25 2 17.5 2 9.2C2 4.8 5.3 1.6 9.2 1.6C12.2 1.6 14.6 3.3 16 5.8C17.4 3.3 19.8 1.6 22.8 1.6C26.7 1.6 30 4.8 30 9.2C30 17.5 18 25 16 27Z"
            fill="url(#mb-heart)"
            fillOpacity="0.85"
          />
        </svg>
      )}
    </div>
  );

  if (!animate) return <div className={className}>{art}</div>;

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
    >
      {art}
    </motion.div>
  );
}