"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type BookingIntent = {
  roomSlug?: string;
  checkIn?: string;
  checkOut?: string;
  adults?: number;
  children?: number;
} | null;

type BookingContextValue = {
  isOpen: boolean;
  intent: BookingIntent;
  open: (intent?: BookingIntent) => void;
  close: () => void;
};

const BookingContext = createContext<BookingContextValue | null>(null);

export function BookingProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [intent, setIntent] = useState<BookingIntent>(null);

  const open = useCallback((nextIntent?: BookingIntent) => {
    setIntent(nextIntent ?? null);
    setIsOpen(true);
  }, []);

  const close = useCallback(() => setIsOpen(false), []);

  const value = useMemo(
    () => ({ isOpen, intent, open, close }),
    [isOpen, intent, open, close],
  );

  return (
    <BookingContext.Provider value={value}>{children}</BookingContext.Provider>
  );
}

export function useBooking(): BookingContextValue {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error("useBooking must be used within a BookingProvider");
  }
  return context;
}
