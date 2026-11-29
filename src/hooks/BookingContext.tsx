import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import type { EventType } from '@/types';

/** Lets any section (e.g. a service package) preselect a service in the availability calendar. */
interface Ctx {
  service: EventType;
  setService: (s: EventType) => void;
  selectedDate: string | null;
  setSelectedDate: (d: string | null) => void;
  bookService: (s: EventType) => void;
}

const BookingCtx = createContext<Ctx | null>(null);

export function BookingProvider({ children }: { children: ReactNode }) {
  const [service, setService] = useState<EventType>('Wedding');
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const bookService = useCallback((s: EventType) => {
    setService(s);
    document.getElementById('availability')?.scrollIntoView({ behavior: 'smooth' });
  }, []);
  const value = useMemo(() => ({ service, setService, selectedDate, setSelectedDate, bookService }), [service, selectedDate, bookService]);
  return <BookingCtx.Provider value={value}>{children}</BookingCtx.Provider>;
}

export function useBooking() {
  const ctx = useContext(BookingCtx);
  if (!ctx) throw new Error('useBooking must be used inside <BookingProvider>');
  return ctx;
}
