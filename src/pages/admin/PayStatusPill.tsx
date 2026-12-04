import type { PayStatus } from '@/lib/payments';

const tone: Record<PayStatus, { pill: string; dot: string; label: string }> = {
  paid: { pill: 'bg-emerald-50 text-emerald-800 ring-emerald-200', dot: 'bg-emerald-500', label: 'Paid' },
  partial: { pill: 'bg-sky-50 text-sky-800 ring-sky-200', dot: 'bg-sky-500', label: 'Advance paid' },
  unpaid: { pill: 'bg-amber-50 text-amber-800 ring-amber-200', dot: 'bg-amber-500', label: 'Unpaid' },
  overdue: { pill: 'bg-rose-50 text-rose-800 ring-rose-200', dot: 'bg-rose-500', label: 'Overdue' },
};

export function PayStatusPill({ status }: { status: PayStatus }) {
  const t = tone[status];
  return (
    <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1 ring-inset ${t.pill}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${t.dot}`} aria-hidden />
      {t.label}
    </span>
  );
}
