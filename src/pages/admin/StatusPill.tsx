import type { EnquiryStatus } from '@/types';

const tone: Record<EnquiryStatus, string> = {
  new: 'bg-gold/20 text-gold-dark',
  contacted: 'bg-sky-100 text-sky-800',
  converted: 'bg-cal-available/15 text-cal-available',
  closed: 'bg-ink/10 text-ink-muted',
};

export function StatusPill({ status }: { status: EnquiryStatus }) {
  return <span className={`inline-block rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.15em] ${tone[status]}`}>{status}</span>;
}
