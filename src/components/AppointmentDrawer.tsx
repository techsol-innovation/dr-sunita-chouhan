"use client";

import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  MessageCircle,
  Phone,
  Stethoscope,
  User,
  Video,
  X,
} from "lucide-react";
import {
  CLINIC_LOCATIONS,
  DOCTOR_PROFILE,
  SPECIALIZATIONS,
} from "@/data/doctor-data";
import { cn } from "@/lib/utils";
import { ConsultationMode, useBooking } from "./providers/BookingContext";

const TIME_SLOTS_BY_MODE: Record<ConsultationMode, string[]> = {
  kdah: ["10:30 AM", "11:45 AM", "01:00 PM", "03:30 PM", "04:45 PM", "05:30 PM"],
  "womens-care": ["10:30 AM", "11:15 AM", "12:00 PM", "12:45 PM", "01:15 PM"],
  online: ["12:30 PM", "02:30 PM", "05:30 PM", "06:15 PM"],
};

function buildUpcomingDates(): { label: string; sub: string; iso: string }[] {
  const results: { label: string; sub: string; iso: string }[] = [];
  const d = new Date();
  let offset = 1;
  while (results.length < 6) {
    const candidate = new Date(d);
    candidate.setDate(d.getDate() + offset);
    offset++;
    if (candidate.getDay() === 0) continue;
    const dayName = candidate.toLocaleDateString("en-IN", { weekday: "short" });
    const dayNum = candidate.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
    });
    results.push({
      label: dayNum,
      sub: dayName,
      iso: candidate.toISOString().split("T")[0],
    });
  }
  return results;
}

interface DrawerContentProps {
  initialConcern: string;
  initialMode: ConsultationMode;
  initialName: string;
  initialPhone: string;
  onClose: () => void;
}

function AppointmentDrawerContent({
  initialConcern,
  initialMode,
  initialName,
  initialPhone,
  onClose,
}: DrawerContentProps) {
  const upcomingDates = useMemo(() => buildUpcomingDates(), []);
  const defaultDate =
    upcomingDates.length > 0
      ? `${upcomingDates[0].sub}, ${upcomingDates[0].label}`
      : "";

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [concern, setConcern] = useState(initialConcern);
  const [mode, setMode] = useState<ConsultationMode>(initialMode);
  const [selectedDate, setSelectedDate] = useState(defaultDate);
  const [selectedSlot, setSelectedSlot] = useState(
    TIME_SLOTS_BY_MODE[initialMode][0]
  );
  const [patientName, setPatientName] = useState(initialName);
  const [patientPhone, setPatientPhone] = useState(initialPhone);
  const [patientNotes, setPatientNotes] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  const refCode = useMemo(() => {
    const cleanPhone = patientPhone.replace(/\D/g, "").slice(-4) || "2026";
    return `SC-${cleanPhone}`;
  }, [patientPhone]);

  const modeLabel =
    mode === "kdah"
      ? CLINIC_LOCATIONS[0].shortName
      : mode === "womens-care"
        ? CLINIC_LOCATIONS[1].shortName
        : "Online Video Consultation";

  const handleModeChange = (nextMode: ConsultationMode) => {
    setMode(nextMode);
    setSelectedSlot(TIME_SLOTS_BY_MODE[nextMode][0]);
  };

  const handleConfirmStep3 = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientName.trim()) {
      setErrorMsg("Please enter the patient's full name.");
      return;
    }
    if (patientPhone.replace(/\D/g, "").length < 10) {
      setErrorMsg("Please enter a valid 10-digit mobile number.");
      return;
    }
    setErrorMsg("");
    setStep(4);
  };

  const whatsappUrl = useMemo(() => {
    const text = `Hello Dr. Sunita Chouhan's Clinic Desk,%0A%0AI would like to request an appointment:%0A• Patient: ${encodeURIComponent(
      patientName || "Patient"
    )}%0A• Mobile: ${encodeURIComponent(
      patientPhone
    )}%0A• Concern: ${encodeURIComponent(
      concern
    )}%0A• Location / Mode: ${encodeURIComponent(
      modeLabel
    )}%0A• Preferred Slot: ${encodeURIComponent(
      `${selectedDate} at ${selectedSlot}`
    )}${
      patientNotes
        ? `%0A• Notes: ${encodeURIComponent(patientNotes)}`
        : ""
    }%0A• Ref: ${refCode}`;
    return `https://wa.me/${DOCTOR_PROFILE.whatsappNumber}?text=${text}`;
  }, [
    patientName,
    patientPhone,
    concern,
    modeLabel,
    selectedDate,
    selectedSlot,
    patientNotes,
    refCode,
  ]);

  const handleCopySummary = () => {
    const summary = `Appointment Request (${refCode})\nDoctor: ${DOCTOR_PROFILE.name}\nPatient: ${patientName}\nPhone: ${patientPhone}\nConcern: ${concern}\nLocation/Mode: ${modeLabel}\nPreferred Window: ${selectedDate} at ${selectedSlot}`;
    navigator.clipboard?.writeText(summary);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <motion.aside
      initial={{ x: "100%" }}
      animate={{ x: "0%" }}
      exit={{ x: "100%" }}
      transition={{ type: "spring", stiffness: 320, damping: 32 }}
      onClick={(e) => e.stopPropagation()}
      role="dialog"
      aria-modal="true"
      aria-label="Schedule Consultation with Dr. Sunita Chouhan"
      className="flex h-full w-full max-w-xl flex-col bg-alabaster shadow-[-24px_0_70px_-16px_rgba(13,41,40,0.3)]"
    >
      {/* Header */}
      <div className="border-b border-emerald-teal/10 bg-white px-6 py-5 sm:px-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="font-display text-[11px] font-semibold tracking-[0.16em] uppercase text-rose-terracotta">
              Appointment Request
            </span>
            <h2 className="mt-1 font-serif text-2xl sm:text-3xl text-emerald-teal">
              {DOCTOR_PROFILE.name}
            </h2>
            <p className="font-sans text-xs text-ink-muted">
              {DOCTOR_PROFILE.credentials} • Indore
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close appointment drawer"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-emerald-teal/15 text-emerald-teal transition-colors hover:bg-ivory-card"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 flex items-center gap-2">
          {[
            { n: 1, label: "Concern" },
            { n: 2, label: "Clinic" },
            { n: 3, label: "Details" },
            { n: 4, label: "Confirm" },
          ].map((item) => (
            <div key={item.n} className="flex-1">
              <div
                className={cn(
                  "h-1 rounded-full transition-colors duration-300",
                  step >= item.n ? "bg-rose-terracotta" : "bg-emerald-teal/12"
                )}
              />
              <p
                className={cn(
                  "mt-1.5 font-sans text-[10px] font-medium tracking-wider uppercase",
                  step === item.n ? "text-emerald-teal" : "text-ink-muted"
                )}
              >
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Body */}
      <div className="flex-1 overflow-y-auto px-6 py-6 sm:px-8">
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step-1"
              initial={{ opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -14 }}
              transition={{ duration: 0.2 }}
              className="space-y-4"
            >
              <div>
                <h3 className="font-serif text-2xl text-emerald-teal">
                  Select Area of Consultation
                </h3>
                <p className="mt-1 font-sans text-xs sm:text-sm text-ink-secondary">
                  Choose the clinical concern you wish to discuss.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-2.5 pt-1">
                {SPECIALIZATIONS.map((spec) => {
                  const selected = concern === spec.title;
                  return (
                    <button
                      key={spec.slug}
                      type="button"
                      onClick={() => setConcern(spec.title)}
                      className={cn(
                        "flex items-center justify-between gap-4 rounded-2xl border p-4 text-left transition-all",
                        selected
                          ? "border-rose-terracotta bg-rose-soft/45"
                          : "border-emerald-teal/10 bg-white hover:border-emerald-teal/25"
                      )}
                    >
                      <div>
                        <p className="font-serif text-lg text-emerald-teal">
                          {spec.title}
                        </p>
                        <p className="font-sans text-xs text-ink-muted">
                          {spec.subtitle}
                        </p>
                      </div>
                      <span
                        className={cn(
                          "flex h-5 w-5 shrink-0 items-center justify-center rounded-full border",
                          selected
                            ? "border-rose-terracotta bg-rose-terracotta text-white"
                            : "border-emerald-teal/20"
                        )}
                      >
                        {selected && <Check className="h-3 w-3" />}
                      </span>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step-2"
              initial={{ opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -14 }}
              transition={{ duration: 0.2 }}
              className="space-y-4"
            >
              <div>
                <h3 className="font-serif text-2xl text-emerald-teal">
                  Choose Location or Video Consult
                </h3>
                <p className="mt-1 font-sans text-xs text-ink-secondary">
                  Selected concern:{" "}
                  <strong className="text-emerald-teal">{concern}</strong>
                </p>
              </div>

              <div className="space-y-3">
                {CLINIC_LOCATIONS.map((loc) => {
                  const active = mode === loc.id;
                  return (
                    <button
                      key={loc.id}
                      type="button"
                      onClick={() => handleModeChange(loc.id)}
                      className={cn(
                        "w-full rounded-2xl border p-5 text-left transition-all",
                        active
                          ? "border-emerald-teal bg-emerald-teal text-white"
                          : "border-emerald-teal/12 bg-white text-emerald-teal hover:border-emerald-teal/35"
                      )}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-wider">
                          <Building2 className="h-4 w-4 text-rose-soft" />
                          <span>{loc.shortName}</span>
                        </span>
                        <span
                          className={cn(
                            "rounded-full px-2.5 py-0.5 font-sans text-[10px]",
                            active
                              ? "bg-white/15 text-white"
                              : "bg-ivory-card text-ink-muted"
                          )}
                        >
                          {loc.id === "kdah" ? "Hospital OPD" : "Private Clinic"}
                        </span>
                      </div>
                      <p
                        className={cn(
                          "mt-2 font-sans text-xs leading-relaxed",
                          active ? "text-white/80" : "text-ink-secondary"
                        )}
                      >
                        {loc.fullAddress}
                      </p>
                      <p
                        className={cn(
                          "mt-2 font-sans text-[11px] font-medium",
                          active ? "text-rose-soft" : "text-rose-terracotta"
                        )}
                      >
                        {loc.timings}
                      </p>
                    </button>
                  );
                })}

                <button
                  type="button"
                  onClick={() => handleModeChange("online")}
                  className={cn(
                    "w-full rounded-2xl border p-5 text-left transition-all",
                    mode === "online"
                      ? "border-emerald-teal bg-emerald-teal text-white"
                      : "border-emerald-teal/12 bg-white text-emerald-teal hover:border-emerald-teal/35"
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-wider">
                      <Video className="h-4 w-4 text-rose-soft" />
                      <span>Online Video Consultation</span>
                    </span>
                    <span
                      className={cn(
                        "rounded-full px-2.5 py-0.5 font-sans text-[10px]",
                        mode === "online"
                          ? "bg-white/15 text-white"
                          : "bg-ivory-card text-ink-muted"
                      )}
                    >
                      Outstation / Reports
                    </span>
                  </div>
                  <p
                    className={cn(
                      "mt-2 font-sans text-xs leading-relaxed",
                      mode === "online" ? "text-white/80" : "text-ink-secondary"
                    )}
                  >
                    For patients outside Indore seeking second surgical
                    opinions, PCOS reviews, or ultrasound report guidance.
                  </p>
                </button>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.form
              id="booking-details-form"
              key="step-3"
              onSubmit={handleConfirmStep3}
              initial={{ opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -14 }}
              transition={{ duration: 0.2 }}
              className="space-y-5"
            >
              <div>
                <h3 className="font-serif text-2xl text-emerald-teal">
                  Preferred Slot &amp; Patient Details
                </h3>
                <p className="mt-1 font-sans text-xs text-ink-secondary">
                  Location: <strong className="text-emerald-teal">{modeLabel}</strong>
                </p>
              </div>

              <div>
                <label className="flex items-center gap-1.5 font-sans text-xs font-semibold text-emerald-teal">
                  <Calendar className="h-3.5 w-3.5 text-rose-terracotta" />
                  <span>Select Preferred Date</span>
                </label>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {upcomingDates.map((d) => {
                    const val = `${d.sub}, ${d.label}`;
                    const active = selectedDate === val;
                    return (
                      <button
                        key={d.iso}
                        type="button"
                        onClick={() => setSelectedDate(val)}
                        className={cn(
                          "rounded-xl border px-3 py-2 text-center transition-all",
                          active
                            ? "border-rose-terracotta bg-rose-soft/65 text-emerald-teal font-semibold"
                            : "border-emerald-teal/10 bg-white text-ink-secondary hover:border-emerald-teal/30"
                        )}
                      >
                        <span className="block font-sans text-[10px] uppercase text-rose-terracotta">
                          {d.sub}
                        </span>
                        <span className="block font-sans text-xs text-emerald-teal">
                          {d.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="flex items-center gap-1.5 font-sans text-xs font-semibold text-emerald-teal">
                  <Clock className="h-3.5 w-3.5 text-rose-terracotta" />
                  <span>Preferred Time Window</span>
                </label>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {TIME_SLOTS_BY_MODE[mode].map((slot) => {
                    const active = selectedSlot === slot;
                    return (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setSelectedSlot(slot)}
                        className={cn(
                          "rounded-xl border py-2 font-sans text-xs font-medium transition-all",
                          active
                            ? "border-emerald-teal bg-emerald-teal text-white"
                            : "border-emerald-teal/12 bg-white text-emerald-teal hover:border-emerald-teal/35"
                        )}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-3">
                <div className="relative">
                  <User className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-emerald-teal/55" />
                  <input
                    type="text"
                    required
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    placeholder="Patient Full Name *"
                    className="w-full rounded-xl border border-emerald-teal/15 bg-white py-3 pr-4 pl-11 font-sans text-sm text-emerald-teal placeholder:text-ink-muted focus:border-rose-terracotta focus:outline-none"
                  />
                </div>

                <div className="relative">
                  <Phone className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-emerald-teal/55" />
                  <input
                    type="tel"
                    required
                    value={patientPhone}
                    onChange={(e) => setPatientPhone(e.target.value)}
                    placeholder="10-Digit Mobile / WhatsApp Number *"
                    className="w-full rounded-xl border border-emerald-teal/15 bg-white py-3 pr-4 pl-11 font-sans text-sm text-emerald-teal placeholder:text-ink-muted focus:border-rose-terracotta focus:outline-none"
                  />
                </div>

                <textarea
                  rows={2}
                  value={patientNotes}
                  onChange={(e) => setPatientNotes(e.target.value)}
                  placeholder="Optional: brief symptoms or scan details"
                  className="w-full resize-none rounded-xl border border-emerald-teal/15 bg-white px-4 py-3 font-sans text-sm text-emerald-teal placeholder:text-ink-muted focus:border-rose-terracotta focus:outline-none"
                />
              </div>

              {errorMsg && (
                <p className="rounded-xl bg-rose-soft/80 px-4 py-2 font-sans text-xs font-medium text-rose-hover">
                  {errorMsg}
                </p>
              )}
            </motion.form>
          )}

          {step === 4 && (
            <motion.div
              key="step-4"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25 }}
              className="space-y-5"
            >
              <div className="rounded-2xl border border-emerald-teal/12 bg-white p-6 text-center">
                <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-teal" />
                <p className="mt-3 font-display text-[11px] font-semibold tracking-[0.16em] uppercase text-rose-terracotta">
                  Request Ready • Ref {refCode}
                </p>
                <h3 className="mt-1 font-serif text-2xl text-emerald-teal">
                  Confirm Your Consultation
                </h3>
                <p className="mt-1 font-sans text-xs sm:text-sm text-ink-secondary">
                  Send your slot summary via WhatsApp or call{" "}
                  {DOCTOR_PROFILE.phoneDisplay} to confirm availability.
                </p>
              </div>

              <div className="rounded-2xl border border-emerald-teal/10 bg-ivory-card p-5 space-y-2.5 text-xs font-sans">
                <div className="flex justify-between gap-2">
                  <span className="text-ink-muted">Patient</span>
                  <span className="font-semibold text-emerald-teal">
                    {patientName} ({patientPhone})
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-ink-muted">Concern</span>
                  <span className="font-semibold text-emerald-teal text-right">
                    {concern}
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-ink-muted">Location / Mode</span>
                  <span className="font-semibold text-emerald-teal text-right">
                    {modeLabel}
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-ink-muted">Preferred Window</span>
                  <span className="font-semibold text-rose-terracotta">
                    {selectedDate} • {selectedSlot}
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-emerald-teal px-6 py-3.5 font-sans text-sm font-medium text-white transition-colors hover:bg-emerald-deep"
                >
                  <MessageCircle className="h-4 w-4 text-rose-soft" />
                  <span>Send Request on WhatsApp</span>
                </a>

                <a
                  href={`tel:${DOCTOR_PROFILE.phoneHref}`}
                  className="flex w-full items-center justify-center gap-2 rounded-full border border-emerald-teal/15 bg-white px-6 py-3 font-sans text-xs font-medium text-emerald-teal hover:bg-ivory-card"
                >
                  <Stethoscope className="h-3.5 w-3.5 text-rose-terracotta" />
                  <span>Call Clinic Desk ({DOCTOR_PROFILE.phoneDisplay})</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="flex w-full items-center justify-center gap-2 rounded-full border border-emerald-teal/10 bg-ivory-card px-6 py-2.5 font-sans text-xs font-medium text-ink-secondary hover:text-emerald-teal"
                >
                  <Copy className="h-3.5 w-3.5" />
                  <span>{copied ? "Copied to clipboard" : "Copy Summary"}</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Footer */}
      <div className="border-t border-emerald-teal/10 bg-white px-6 py-4 sm:px-8">
        {step < 4 ? (
          <div className="flex items-center justify-between gap-3">
            {step > 1 ? (
              <button
                type="button"
                onClick={() => setStep((prev) => (prev - 1) as 1 | 2 | 3 | 4)}
                className="inline-flex items-center gap-1.5 rounded-full border border-emerald-teal/15 px-4 py-2.5 font-sans text-xs font-medium text-emerald-teal hover:bg-ivory-card"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Back</span>
              </button>
            ) : (
              <span className="font-sans text-xs text-ink-muted">
                Step {step} of 3
              </span>
            )}

            {step < 3 ? (
              <button
                type="button"
                onClick={() => setStep((prev) => (prev + 1) as 1 | 2 | 3 | 4)}
                className="inline-flex items-center gap-2 rounded-full bg-rose-terracotta px-6 py-2.5 font-sans text-xs sm:text-sm font-medium text-white hover:bg-rose-hover"
              >
                <span>Continue</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            ) : (
              <button
                type="submit"
                form="booking-details-form"
                className="inline-flex items-center gap-2 rounded-full bg-rose-terracotta px-6 py-2.5 font-sans text-xs sm:text-sm font-medium text-white hover:bg-rose-hover"
              >
                <span>Review &amp; Confirm</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
          </div>
        ) : (
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="font-sans text-xs font-medium text-ink-secondary hover:text-emerald-teal"
            >
              Start Another Request
            </button>
            <button
              type="button"
              onClick={onClose}
              className="rounded-full bg-ivory-card px-5 py-2 font-sans text-xs font-medium text-emerald-teal hover:bg-rose-soft"
            >
              Done
            </button>
          </div>
        )}
      </div>
    </motion.aside>
  );
}

export function AppointmentDrawer() {
  const {
    isOpen,
    sessionId,
    closeBooking,
    preselectedConcern,
    preselectedMode,
    prefillName,
    prefillPhone,
  } = useBooking();

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeBooking}
          className="fixed inset-0 z-[100] flex justify-end bg-emerald-deep/45 backdrop-blur-xs"
        >
          <AppointmentDrawerContent
            key={sessionId}
            initialConcern={preselectedConcern}
            initialMode={preselectedMode}
            initialName={prefillName}
            initialPhone={prefillPhone}
            onClose={closeBooking}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
