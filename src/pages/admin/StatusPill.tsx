import type { EnquiryStatus } from '@/types';

const tone: Record<EnquiryStatus, { pill: string; dot: string }> = {
  new: { pill: 'bg-amber-50 text-amber-800 ring-amber-200', dot: 'bg-amber-500' },
  contacted: { pill: 'bg-sky-50 text-sky-800 ring-sky-200', dot: 'bg-sky-500' },
  converted: { pill: 'bg-emerald-50 text-emerald-800 ring-emerald-200', dot: 'bg-emerald-500' },
  closed: { pill: 'bg-stone-100 text-stone-600 ring-stone-200', dot: 'bg-stone-400' },
};

export function StatusPill({ status }: { status: EnquiryStatus }) {
  const t = tone[status];
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold capitalize ring-1 ring-inset ${t.pill}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${t.dot}`} aria-hidden />
      {status}
    </span>
  );
}
