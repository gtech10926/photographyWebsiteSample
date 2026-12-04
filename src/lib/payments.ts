import type { BookingRecord, Payment } from '@/types';
import { services } from '@/data/services';
import { site } from '@/config/site';
import { formatLong, todayISO } from '@/lib/date';

/** DEMO starting prices per service, used when a booking has no agreed amount yet. */
export const priceOf: Record<string, number> = {
  ...Object.fromEntries(services.map((s) => [s.eventType, s.priceFrom])),
  Birthday: 12000,
  'Corporate Event': 25000,
  Other: 10000,
};

export const inr = (n: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);

export type PayStatus = 'paid' | 'partial' | 'unpaid' | 'overdue';

export function money(b: BookingRecord, today = todayISO()) {
  const total = b.amount ?? priceOf[b.service] ?? 0;
  const paid = (b.payments ?? []).reduce((s, p) => s + p.amount, 0);
  const balance = Math.max(0, total - paid);
  const status: PayStatus = balance <= 0 ? 'paid' : b.date < today ? 'overdue' : paid > 0 ? 'partial' : 'unpaid';
  const advanceDue = Math.max(0, Math.round((total * site.payments.advancePercent) / 100) - paid);
  return { total, paid, balance, status, advanceDue };
}

/** Digits-only international number for wa.me (assumes India when 10 digits). */
export const waNumber = (phone?: string) => {
  const d = (phone ?? '').replace(/\D/g, '');
  if (!d) return '';
  return d.length === 10 ? `91${d}` : d;
};
export const waLink = (phone: string | undefined, text: string) => `https://wa.me/${waNumber(phone)}?text=${encodeURIComponent(text)}`;

/** Tap-to-pay UPI link — opens PhonePe / GPay / Paytm with the amount filled in. */
export const upiLink = (amount: number, note: string) =>
  `upi://pay?${new URLSearchParams({ pa: site.payments.upiId, pn: site.payments.payeeName, am: amount.toFixed(2), cu: 'INR', tn: note.slice(0, 50) }).toString()}`;

const clientFirst = (b: BookingRecord) => (b.clientName ?? 'there').replace(/\s*\(demo\)/, '');

export function requestMessage(b: BookingRecord, amount: number) {
  const m = money(b);
  const what = m.paid === 0 && amount < m.total ? `an advance of *${inr(amount)}* to confirm your date` : `*${inr(amount)}*`;
  return [
    `Hello ${clientFirst(b)}! 📸`,
    ``,
    `Thank you for choosing ${site.brand.name} for your ${b.service} on ${formatLong(b.date)}.`,
    ``,
    `Package: ${inr(m.total)}`,
    `Paid so far: ${inr(m.paid)}`,
    `Balance: ${inr(m.balance)}`,
    ``,
    `Please pay ${what} using PhonePe / any UPI app:`,
    `• PhonePe number: ${site.payments.phonePeNumber}`,
    `• UPI ID: ${site.payments.upiId}`,
    `• Tap to pay: ${upiLink(amount, `${b.service} ${b.date}`)}`,
    ``,
    `Once paid, please reply with a screenshot or the UPI reference number and we'll send your receipt. 🙏`,
  ].join('\n');
}

export function receiptMessage(b: BookingRecord, p: Payment) {
  const m = money(b);
  return [
    `Hello ${clientFirst(b)}! ✅`,
    ``,
    `We have received your payment of *${inr(p.amount)}* on ${formatLong(p.date)} via ${p.method}${p.reference ? ` (Ref: ${p.reference})` : ''}.`,
    ``,
    `Receipt no: ${p.receiptNo}`,
    `Booking: ${b.service} · ${formatLong(b.date)}`,
    `Total paid: ${inr(m.paid)} of ${inr(m.total)}`,
    m.balance > 0 ? `Balance due: ${inr(m.balance)}` : `Your booking is fully paid. Thank you! 🎉`,
    ``,
    `Your payment slip is attached. — ${site.brand.name}`,
  ].join('\n');
}
