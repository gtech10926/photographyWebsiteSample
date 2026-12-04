import { useMemo, useState } from 'react';
import { CalendarPlus, Mail, Phone, Trash2, X } from 'lucide-react';
import type { Enquiry, EnquiryStatus, EventType } from '@/types';
import { dayState, indexByDate, store, useBookings } from '@/lib/store';
import { formatLong } from '@/lib/date';
import { Button } from '@/components/ui/Button';
import { StatusPill } from './StatusPill';

const statuses: EnquiryStatus[] = ['new', 'contacted', 'converted', 'closed'];

export function EnquiryDetail({ enquiry, onClose, onToast }: { enquiry: Enquiry; onClose: () => void; onToast: (m: string) => void }) {
  const bookings = useBookings();
  const byDate = useMemo(() => indexByDate(bookings), [bookings]);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const canConvert = !!enquiry.preferredDate && dayState(enquiry.preferredDate, byDate) === 'available' && enquiry.status !== 'converted';

  const convert = () => {
    store.upsertBooking({
      date: enquiry.preferredDate,
      status: 'booked',
      service: (enquiry.eventType as EventType) ?? 'Other',
      clientName: enquiry.fullName,
      location: enquiry.location,
      phone: enquiry.phone,
      email: enquiry.email,
      notes: `Converted from enquiry ${enquiry.id}`,
    });
    store.updateEnquiry(enquiry.id, { status: 'converted' });
    onToast('Enquiry converted to a demo booking.');
  };

  const rows: [string, string][] = [
    ['Event type', enquiry.eventType],
    ['Preferred date', enquiry.preferredDate ? formatLong(enquiry.preferredDate) : '—'],
    ['Location', enquiry.location || '—'],
    ['Budget', enquiry.budget || '—'],
    ['Received', new Date(enquiry.createdAt).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })],
    ['Source', enquiry.source === 'booking' ? 'Availability booking form' : 'Contact form'],
  ];

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-[2px] animate-fadeIn" role="dialog" aria-modal="true" aria-label={`Enquiry from ${enquiry.fullName}`} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <aside className="flex h-full w-full max-w-lg flex-col overflow-y-auto rounded-l-3xl bg-white p-6 font-sans shadow-2xl sm:p-9">
        <div className="flex items-start justify-between gap-4">
          <div>
            <StatusPill status={enquiry.status} />
            <h2 className="mt-3 text-2xl font-semibold tracking-tight">{enquiry.fullName}</h2>
          </div>
          <button onClick={onClose} className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 hover:bg-ink hover:text-ivory" aria-label="Close details">
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="mt-6 flex flex-col gap-2 text-sm">
          <a href={`tel:${enquiry.phone.replace(/\s/g, '')}`} className="flex items-center gap-2 hover:text-gold-dark"><Phone className="h-4 w-4 text-gold-dark" /> {enquiry.phone}</a>
          <a href={`mailto:${enquiry.email}`} className="flex items-center gap-2 break-all hover:text-gold-dark"><Mail className="h-4 w-4 text-gold-dark" /> {enquiry.email}</a>
        </div>
        <dl className="mt-8 divide-y divide-ink/[0.06] rounded-2xl border border-ink/[0.06] bg-[#faf9f7] px-4">
          {rows.map(([k, v]) => (
            <div key={k} className="flex justify-between gap-6 py-3 text-sm">
              <dt className="text-ink-muted">{k}</dt>
              <dd className="text-right font-medium">{v}</dd>
            </div>
          ))}
        </dl>
        {enquiry.message && (
          <div className="mt-6">
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-ink-muted">Message</p>
            <p className="mt-2 whitespace-pre-line leading-relaxed">{enquiry.message}</p>
          </div>
        )}

        <div className="mt-8">
          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-ink-muted">Update status</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {statuses.map((s) => (
              <button key={s} onClick={() => { store.updateEnquiry(enquiry.id, { status: s }); onToast(`Marked as ${s}.`); }} aria-pressed={enquiry.status === s} className={`rounded-full border px-4 py-2 text-xs font-semibold capitalize transition ${enquiry.status === s ? 'border-[#0f0e0c] bg-[#0f0e0c] text-white' : 'border-ink/15 hover:border-ink'}`}>
                {s}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-auto flex flex-wrap gap-3 pt-10">
          <Button size="sm" className="rounded-xl" onClick={convert} disabled={!canConvert} title={canConvert ? '' : 'Requires an available preferred date'}>
            <CalendarPlus className="h-3.5 w-3.5" /> Convert to Booking
          </Button>
          {!confirmDelete ? (
            <Button size="sm" variant="ghost" className="!text-cal-booked" onClick={() => setConfirmDelete(true)}><Trash2 className="h-3.5 w-3.5" /> Delete</Button>
          ) : (
            <Button size="sm" variant="danger" onClick={() => { store.deleteEnquiry(enquiry.id); onToast('Enquiry deleted.'); onClose(); }}>Confirm Delete</Button>
          )}
        </div>
        {!canConvert && enquiry.status !== 'converted' && (
          <p className="mt-3 text-xs text-ink-muted">Conversion needs a preferred date that is still available.</p>
        )}
      </aside>
    </div>
  );
}
