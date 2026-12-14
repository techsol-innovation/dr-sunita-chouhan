"use client";

import React, { createContext, useCallback, useContext, useState } from "react";

export type ConsultationMode = "kdah" | "womens-care" | "online";

interface BookingContextValue {
  isOpen: boolean;
  sessionId: number;
  preselectedConcern: string;
  preselectedMode: ConsultationMode;
  prefillName: string;
  prefillPhone: string;
  openBooking: (
    concern?: string,
    mode?: ConsultationMode,
    name?: string,
    phone?: string
  ) => void;
  closeBooking: () => void;
}

const BookingContext = createContext<BookingContextValue | undefined>(
  undefined
);

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [sessionId, setSessionId] = useState(0);
  const [preselectedConcern, setPreselectedConcern] = useState(
    "Gynaec Laparoscopic Surgery"
  );
  const [preselectedMode, setPreselectedMode] =
    useState<ConsultationMode>("kdah");
  const [prefillName, setPrefillName] = useState("");
  const [prefillPhone, setPrefillPhone] = useState("");

  const openBooking = useCallback(
    (
      concern?: string,
      mode?: ConsultationMode,
      name?: string,
      phone?: string
    ) => {
      if (concern) setPreselectedConcern(concern);
      if (mode) setPreselectedMode(mode);
      if (name !== undefined) setPrefillName(name);
      if (phone !== undefined) setPrefillPhone(phone);
      setSessionId((prev) => prev + 1);
      setIsOpen(true);
    },
    []
  );

  const closeBooking = useCallback(() => {
    setIsOpen(false);
  }, []);

  return (
    <BookingContext.Provider
      value={{
        isOpen,
        sessionId,
        preselectedConcern,
        preselectedMode,
        prefillName,
        prefillPhone,
        openBooking,
        closeBooking,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) {
    throw new Error("useBooking must be used within a BookingProvider");
  }
  return ctx;
}
