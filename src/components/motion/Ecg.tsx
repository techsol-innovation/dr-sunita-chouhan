"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ScrollTrigger } from "./useGsapScene";

/** Builds an ECG (heartbeat) path across `w` x `h`, one beat every `every` units. */
export function ecgPath(w: number, h: number, every: number) {
  const b = +(h * 0.62).toFixed(1);
  const a = h * 0.55;
  const r = (n: number) => +n.toFixed(1);
  let d = `M0 ${b}`;
  for (let x = every * 0.5; x < w; x += every) {
    const s = x - 75;
    d +=
      ` L${r(s)} ${b} Q${r(s + 15)} ${r(b - a * 0.18)} ${r(s + 30)} ${b}` + // P wave
      ` L${r(s + 45)} ${b} L${r(s + 51)} ${r(b + a * 0.15)}` + // Q
      ` L${r(s + 59)} ${r(b - a)} L${r(s + 69)} ${r(b + a * 0.35)} L${r(s + 77)} ${b}` + // R, S
      ` L${r(s + 102)} ${b} Q${r(s + 124)} ${r(b - a * 0.3)} ${r(s + 147)} ${b}`; // T wave
  }
  return `${d} L${w} ${b}`;
}

/**
 * A heartbeat line along the bottom of the header that draws itself as the
 * page is scrolled: the site's reading-progress bar. The path is built for the
 * header's real width, so beats keep their shape and the line starts at the
 * left edge on every screen.
 */
export function EcgProgress() {
  const svgRef = useRef<SVGSVGElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const pathname = usePathname();
  const [width, setWidth] = useState(1600);
  const d = useMemo(() => ecgPath(width, 14, width < 768 ? 180 : 320), [width]);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const ro = new ResizeObserver(([entry]) => {
      setWidth(Math.max(200, Math.round(entry.contentRect.width)));
    });
    ro.observe(svg);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const path = pathRef.current;
    if (!path) return;
    const st = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        path.style.strokeDashoffset = String(1 - self.progress);
      },
    });
    // Page content has changed size: measure again once it has rendered.
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => {
      cancelAnimationFrame(id);
      st.kill();
    };
  }, [pathname]);

  return (
    <svg
      ref={svgRef}
      aria-hidden="true"
      viewBox={`0 0 ${width} 14`}
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-x-0 -bottom-[7px] h-[14px] w-full overflow-visible"
    >
      <path d={d} fill="none" stroke="currentColor" className="text-emerald-teal/10" strokeWidth={1} vectorEffect="non-scaling-stroke" />
      <path
        ref={pathRef}
        d={d}
        fill="none"
        stroke="currentColor"
        className="text-rose-terracotta"
        strokeWidth={1.6}
        strokeLinejoin="round"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
        pathLength={1}
        strokeDasharray="1 1"
        strokeDashoffset={1}
      />
    </svg>
  );
}

const HERO_PATH = ecgPath(1600, 40, 400);

/**
 * Heartbeat line for a section edge. `data-ecg-base` draws in, and
 * `data-ecg-pulse` is a short bright segment that can run along it.
 */
export function EcgLine({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1600 40"
      preserveAspectRatio="xMidYMid slice"
      className={`pointer-events-none overflow-visible ${className}`}
    >
      <path
        data-ecg-base=""
        d={HERO_PATH}
        fill="none"
        stroke="currentColor"
        className="text-rose-terracotta/40"
        strokeWidth={1.4}
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
        pathLength={1}
        strokeDasharray="1 1"
        strokeDashoffset={0}
      />
      <path
        data-ecg-pulse=""
        d={HERO_PATH}
        fill="none"
        stroke="currentColor"
        className="text-rose-terracotta opacity-0"
        strokeWidth={2.2}
        strokeLinejoin="round"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
        pathLength={1}
        strokeDasharray="0.07 0.93"
        style={{ filter: "drop-shadow(0 0 4px rgba(208,112,122,0.7))" }}
      />
    </svg>
  );
}
