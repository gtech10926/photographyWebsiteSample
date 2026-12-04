import { useSyncExternalStore } from 'react';
import type { BookingRecord, DayState, Enquiry, Payment } from '@/types';
import { generateDemoBookings, seedEnquiries } from '@/data/bookings';
import { todayISO } from '@/lib/date';

/**
 * Tiny local demo store (bookings + enquiries) persisted in localStorage.
 * ⚠️ FRONT-END DEMO ONLY — nothing is sent to a server, nothing is genuinely reserved.
 * Swap these functions for API calls when connecting a real backend.
 */
const KEY = 'nazir-demo-store-v2'; // v2 adds client phone, package amount and payments

interface State {
  bookings: BookingRecord[];
  enquiries: Enquiry[];
}

function freshState(): State {
  return { bookings: generateDemoBookings(), enquiries: seedEnquiries() };
}

function load(): State {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as State;
      if (Array.isArray(parsed.bookings) && Array.isArray(parsed.enquiries)) return parsed;
    }
  } catch {
    /* ignore corrupted storage */
  }
  return freshState();
}

let state: State = load();
const listeners = new Set<() => void>();

function commit(next: State) {
  state = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* storage may be unavailable (private mode) — keep in memory */
  }
  listeners.forEach((l) => l());
}

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};

// Keep multiple tabs (site + demo admin) in sync.
if (typeof window !== 'undefined') {
  window.addEventListener('storage', (e) => {
    if (e.key === KEY) {
      state = load();
      listeners.forEach((l) => l());
    }
  });
}

export const useBookings = () => useSyncExternalStore(subscribe, () => state.bookings);
export const useEnquiries = () => useSyncExternalStore(subscribe, () => state.enquiries);

const uid = (p: string) => `${p}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;

export const store = {
  addEnquiry(e: Omit<Enquiry, 'id' | 'createdAt' | 'status'>) {
    const enquiry: Enquiry = { ...e, id: uid('e'), createdAt: new Date().toISOString(), status: 'new' };
    commit({ ...state, enquiries: [enquiry, ...state.enquiries] });
    return enquiry;
  },
  updateEnquiry(id: string, patch: Partial<Enquiry>) {
    commit({ ...state, enquiries: state.enquiries.map((e) => (e.id === id ? { ...e, ...patch } : e)) });
  },
  deleteEnquiry(id: string) {
    commit({ ...state, enquiries: state.enquiries.filter((e) => e.id !== id) });
  },
  /** Adds or replaces the record for a date (one shoot per day). */
  upsertBooking(b: Omit<BookingRecord, 'id'> & { id?: string }) {
    const others = state.bookings.filter((x) => x.id !== b.id && x.date !== b.date);
    // Keep fields the editor doesn't touch (payments, phone, amount…) when editing an existing record.
    const prev = b.id ? state.bookings.find((x) => x.id === b.id) : undefined;
    const record: BookingRecord = { ...prev, ...b, id: b.id ?? uid('b') };
    commit({ ...state, bookings: [...others, record].sort((a, z) => a.date.localeCompare(z.date)) });
    return record;
  },
  updateBooking(id: string, patch: Partial<BookingRecord>) {
    commit({ ...state, bookings: state.bookings.map((b) => (b.id === id ? { ...b, ...patch } : b)) });
  },
  /** Records a received payment against a booking and gives it the next receipt number. */
  addPayment(bookingId: string, p: Omit<Payment, 'id' | 'receiptNo' | 'createdAt'>) {
    const count = state.bookings.reduce((n, b) => n + (b.payments?.length ?? 0), 0);
    const payment: Payment = {
      ...p,
      id: uid('p'),
      receiptNo: `NP-${p.date.slice(0, 4)}-${String(count + 1).padStart(4, '0')}`,
      createdAt: new Date().toISOString(),
    };
    commit({ ...state, bookings: state.bookings.map((b) => (b.id === bookingId ? { ...b, payments: [...(b.payments ?? []), payment] } : b)) });
    return payment;
  },
  deletePayment(bookingId: string, paymentId: string) {
    commit({ ...state, bookings: state.bookings.map((b) => (b.id === bookingId ? { ...b, payments: (b.payments ?? []).filter((p) => p.id !== paymentId) } : b)) });
  },
  cancelBooking(id: string) {
    commit({ ...state, bookings: state.bookings.filter((b) => b.id !== id) });
  },
  reset() {
    commit(freshState());
  },
};

/** Calendar colour state for a given date. */
export function dayState(iso: string, byDate: Map<string, BookingRecord>, today = todayISO()): DayState {
  // Same-day bookings aren't offered, so today counts as unavailable too.
  if (iso <= today) return 'past';
  const rec = byDate.get(iso);
  if (!rec) return 'available';
  return rec.status === 'booked' ? 'booked' : 'unavailable';
}

export const indexByDate = (bookings: BookingRecord[]) => new Map(bookings.map((b) => [b.date, b]));
