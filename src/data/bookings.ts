import type { BookingRecord, Enquiry, EventType, Payment } from '@/types';
import { toISO } from '@/lib/date';

/**
 * DEMO BOOKING DATA
 * -----------------
 * These records are fictional and exist only to demonstrate the availability calendar.
 * Nothing here represents a real reservation. In production, replace this with data
 * from a real booking backend (e.g. a database or calendar API).
 */

/** Hand-written sample records (from the project brief). */
export const fixedBookings: BookingRecord[] = [
  { id: 'b-2026-12-05', date: '2026-12-05', status: 'booked', service: 'Wedding', clientName: 'Simran & Arjun (demo)', location: 'Chandigarh' },
  { id: 'b-2026-12-12', date: '2026-12-12', status: 'booked', service: 'Engagement', clientName: 'Aisha & Rehan (demo)', location: 'Mohali' },
  { id: 'b-2026-12-25', date: '2026-12-25', status: 'booked', service: 'Wedding', clientName: 'Noor & Zayan (demo)', location: 'Zirakpur' },
];

/** Dates the brief explicitly marks as available — the generator never fills these. */
export const forceAvailable = ['2026-12-08', '2026-12-15', '2026-12-20', '2026-12-28'];

const demoClients = ['Priya & Rohan', 'Gurleen & Aman', 'Sana & Imran', 'Ishita & Dev', 'Kavya & Nikhil', 'Rhea & Kunal', 'Tanvi & Yash', 'Jasmeet & Karan', 'Ayesha & Faraz', 'Nidhi & Sahil', 'Mehak & Varun', 'Zoya & Arman', 'Sakshi (portrait)', 'Aarav’s 1st Birthday', 'TechNova Summit'];
const locations = ['Chandigarh', 'Mohali', 'Panchkula', 'Kasauli', 'Ludhiana', 'Shimla', 'Amritsar', 'Zirakpur'];
const services: EventType[] = ['Wedding', 'Wedding', 'Wedding', 'Pre-Wedding', 'Engagement', 'Portrait', 'Birthday', 'Corporate Event'];

/** Small deterministic hash so the generated calendar looks the same on every visit. */
function hash(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return ((h >>> 0) % 10000) / 10000;
}

/**
 * Generates realistic-looking demo bookings for the next `months` months, relative to today.
 * Weekends and the Nov–Feb wedding season are busier, as they would be in reality.
 */
export function generateDemoBookings(months = 12, from = new Date()): BookingRecord[] {
  const taken = new Set([...fixedBookings.map((b) => b.date), ...forceAvailable]);
  const out: BookingRecord[] = [...fixedBookings];
  const start = new Date(from.getFullYear(), from.getMonth(), 1);
  const end = new Date(from.getFullYear(), from.getMonth() + months, 0);
  for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
    const iso = toISO(d);
    if (taken.has(iso)) continue;
    const r = hash(iso);
    const weekend = d.getDay() === 0 || d.getDay() === 6;
    const season = [10, 11, 0, 1].includes(d.getMonth());
    const pBooked = (weekend ? 0.42 : 0.12) + (season ? 0.12 : 0);
    if (r < pBooked) {
      const k = Math.floor(hash(iso + 'c') * demoClients.length);
      const client = demoClients[k];
      const service: EventType = client.includes('portrait') ? 'Portrait' : client.includes('Birthday') ? 'Birthday' : client.includes('Summit') ? 'Corporate Event' : services[Math.floor(hash(iso + 's') * 5)];
      out.push({ id: `b-${iso}`, date: iso, status: 'booked', service, clientName: `${client} (demo)`, location: locations[Math.floor(hash(iso + 'l') * locations.length)] });
    } else if (r > 0.95) {
      out.push({ id: `b-${iso}`, date: iso, status: 'blocked', service: 'Personal / Unavailable', notes: 'Editing day / travel (demo)' });
    }
  }
  return withDemoPayments(out.sort((a, b) => a.date.localeCompare(b.date)), from);
}

const PRICES: Record<string, number> = { Wedding: 45000, 'Pre-Wedding': 18000, Engagement: 15000, Portrait: 5000, Birthday: 12000, 'Corporate Event': 25000, Other: 10000 };

/** Adds fictional phone numbers and payments: past shoots paid in full, many upcoming ones with a 30% advance. */
function withDemoPayments(list: BookingRecord[], from: Date): BookingRecord[] {
  const today = toISO(from);
  const soon = new Date(from);
  soon.setDate(soon.getDate() + 120);
  const soonISO = toISO(soon);
  let n = 0;
  const pay = (date: string, amount: number, method: Payment['method'], ref?: string): Payment => {
    n++;
    return { id: `p-demo-${n}`, receiptNo: `NP-${date.slice(0, 4)}-${String(n).padStart(4, '0')}`, date, amount, method, reference: ref, createdAt: `${date}T12:00:00.000Z` };
  };
  const daysBefore = (iso: string, d: number) => {
    const x = new Date(iso + 'T00:00');
    x.setDate(x.getDate() - d);
    const v = toISO(x);
    return v > today ? today : v;
  };
  return list.map((b) => {
    if (b.status !== 'booked') return b;
    const r = hash(b.date + 'pay');
    const phone = `+91 90000 ${String(10000 + Math.floor(hash(b.date + 'ph') * 89999)).slice(0, 5)}`;
    const total = PRICES[b.service] ?? 10000;
    const advance = Math.round((total * 0.3) / 1000) * 1000;
    const utr = () => String(400000000000 + Math.floor(hash(b.date + 'utr' + n) * 99999999999));
    const payments: Payment[] = [];
    if (b.date < today) {
      payments.push(pay(daysBefore(b.date, 30), advance, 'UPI / PhonePe', utr()));
      if (r < 0.75) payments.push(pay(daysBefore(b.date, 0), total - advance, r < 0.5 ? 'UPI / PhonePe' : 'Cash', r < 0.5 ? utr() : undefined));
    } else if (b.date <= soonISO && r < 0.7) {
      payments.push(pay(daysBefore(b.date, 25 + Math.floor(r * 20)), advance, r < 0.55 ? 'UPI / PhonePe' : 'Bank transfer', utr()));
    }
    return { ...b, phone, amount: total, payments };
  });
}

/** A few fictional enquiries so the demo admin isn't empty on first visit. */
export function seedEnquiries(): Enquiry[] {
  const now = Date.now();
  const ago = (h: number) => new Date(now - h * 3600_000).toISOString();
  return [
    { id: 'e-seed-1', createdAt: ago(5), fullName: 'Ritika Sharma (demo)', phone: '+91 90000 00001', email: 'ritika@example.com', eventType: 'Wedding', preferredDate: '2026-12-20', location: 'Chandigarh', budget: '₹75,000 – ₹1,50,000', message: 'Two-day wedding, around 400 guests. Interested in candid + traditional coverage.', status: 'new', source: 'booking' },
    { id: 'e-seed-2', createdAt: ago(28), fullName: 'Kabir Malhotra (demo)', phone: '+91 90000 00002', email: 'kabir@example.com', eventType: 'Pre-Wedding', preferredDate: '2026-12-15', location: 'Kasauli', budget: '₹15,000 – ₹30,000', message: 'Looking for a mountain sunrise concept with a short film.', status: 'contacted', source: 'booking' },
    { id: 'e-seed-3', createdAt: ago(60), fullName: 'Anaya Verma (demo)', phone: '+91 90000 00003', email: 'anaya@example.com', eventType: 'Portrait', preferredDate: '', location: 'Panchkula', budget: 'Under ₹15,000', message: 'Family portraits for my grandparents’ anniversary.', status: 'new', source: 'contact' },
  ];
}
