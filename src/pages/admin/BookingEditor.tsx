import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { Trash2 } from 'lucide-react';
import type { BookingRecord, BookingStatus } from '@/types';
import { eventTypes } from '@/data/form';
import { store } from '@/lib/store';
import { formatLong } from '@/lib/date';
import { SelectField, TextAreaField, TextField } from '@/components/ui/Field';
import { Button } from '@/components/ui/Button';

interface Props {
  date: string;
  record?: BookingRecord;
  onDone?: (msg: string) => void;
}

type Draft = { date: string; status: BookingStatus; service: BookingRecord['service']; clientName: string; location: string; notes: string };

const toDraft = (date: string, r?: BookingRecord): Draft => ({
  date,
  status: r?.status ?? 'booked',
  service: r?.service ?? 'Wedding',
  clientName: r?.clientName ?? '',
  location: r?.location ?? '',
  notes: r?.notes ?? '',
});

/** Add / edit / cancel a demo booking for one date. */
export function BookingEditor({ date, record, onDone }: Props) {
  const [d, setD] = useState<Draft>(toDraft(date, record));
  const [err, setErr] = useState<string | null>(null);
  const [confirmCancel, setConfirmCancel] = useState(false);

  useEffect(() => {
    setD(toDraft(date, record));
    setErr(null);
    setConfirmCancel(false);
  }, [date, record]);

  const save = (e: FormEvent) => {
    e.preventDefault();
    if (d.status === 'booked' && d.clientName.trim().length < 2) return setErr('Add a client name for a booked date.');
    store.upsertBooking({
      id: record?.id,
      date: d.date,
      status: d.status,
      service: d.status === 'blocked' ? 'Personal / Unavailable' : d.service,
      clientName: d.status === 'booked' ? d.clientName.trim() : undefined,
      location: d.location.trim() || undefined,
      notes: d.notes.trim() || undefined,
    });
    onDone?.(record ? 'Booking updated.' : d.status === 'booked' ? 'Demo booking added.' : 'Date marked unavailable.');
  };

  return (
    <form onSubmit={save} className="space-y-6" noValidate>
      <div>
        <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-ink-muted">{record ? 'Edit booking' : 'Add demo booking'}</p>
        <p className="mt-1 font-serif text-2xl">{formatLong(date)}</p>
      </div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <SelectField label="Status" value={d.status} onChange={(e) => setD({ ...d, status: e.target.value as BookingStatus })}>
          <option value="booked">Booked</option>
          <option value="blocked">Unavailable (blocked)</option>
        </SelectField>
        {d.status === 'booked' && (
          <SelectField label="Service" value={d.service} onChange={(e) => setD({ ...d, service: e.target.value as BookingRecord['service'] })}>
            {eventTypes.map((t) => <option key={t}>{t}</option>)}
          </SelectField>
        )}
        <TextField label="Date" type="date" value={d.date} onChange={(e) => e.target.value && setD({ ...d, date: e.target.value })} hint="Moving to a date that has a record will replace it." />
        {d.status === 'booked' && (
          <TextField label="Client name" required value={d.clientName} onChange={(e) => { setD({ ...d, clientName: e.target.value }); setErr(null); }} error={err ?? undefined} placeholder="Fictional name only" />
        )}
        <TextField label="Location" value={d.location} onChange={(e) => setD({ ...d, location: e.target.value })} placeholder="Venue / city" />
        <TextAreaField label="Notes" wrapClass="sm:col-span-2" rows={2} value={d.notes} onChange={(e) => setD({ ...d, notes: e.target.value })} />
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <Button type="submit" size="sm">{record ? 'Save Changes' : 'Add Booking'}</Button>
        {record && !confirmCancel && (
          <Button variant="ghost" size="sm" onClick={() => setConfirmCancel(true)} className="!text-cal-booked">
            <Trash2 className="h-3.5 w-3.5" /> Cancel Booking
          </Button>
        )}
        {record && confirmCancel && (
          <span className="flex items-center gap-2 text-sm">
            Cancel this {record.status === 'booked' ? 'booking' : 'block'}?
            <Button variant="danger" size="sm" onClick={() => { store.cancelBooking(record.id); onDone?.('Booking cancelled — date is available again.'); }}>Yes, cancel</Button>
            <Button variant="ghost" size="sm" onClick={() => setConfirmCancel(false)}>Keep</Button>
          </span>
        )}
      </div>
    </form>
  );
}
