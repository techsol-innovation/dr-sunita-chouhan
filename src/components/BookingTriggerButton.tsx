"use client";

import React from "react";
import {
  ConsultationMode,
  useBooking,
} from "./providers/BookingContext";
import { cn } from "@/lib/utils";

interface BookingTriggerButtonProps {
  label?: string;
  concern?: string;
  mode?: ConsultationMode;
  className?: string;
}

export function BookingTriggerButton({
  label = "Book Consultation",
  concern,
  mode,
  className,
}: BookingTriggerButtonProps) {
  const { openBooking } = useBooking();

  return (
    <button
      type="button"
      onClick={() => openBooking(concern, mode)}
      className={cn(
        "inline-flex items-center justify-center rounded-full bg-rose-terracotta px-6 py-3 font-sans text-sm font-medium text-white transition-colors hover:bg-rose-hover",
        className
      )}
    >
      {label}
    </button>
  );
}
