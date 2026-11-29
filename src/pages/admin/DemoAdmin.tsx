import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, ArrowLeft, CalendarCheck, CalendarDays, CalendarX, Inbox, LayoutDashboard, ListChecks, Pencil, RotateCcw, Search } from 'lucide-react';
import type { Enquiry, EnquiryStatus } from '@/types';
import { dayState, indexByDate, store, useBookings, useEnquiries } from '@/lib/store';
import { formatShort, fromISO, toISO, todayISO } from '@/lib/date';
import { Calendar, CalendarLegend } from '@/components/calendar/Calendar';
import { Button } from '@/components/ui/Button';
import { BookingEditor } from './BookingEditor';
import { EnquiryDetail } from './EnquiryDetail';
import { StatusPill } from './StatusPill';

type Tab = 'overview' | 'calendar' | 'enquiries';

const tabs: { id: Tab; label: string; icon: typeof LayoutDashboard }[] = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'calendar', label: 'Bookings', icon: CalendarDays },
  { id: 'enquiries', label: 'Enquiries', icon: Inbox },
];

function Stat({ label, value, icon: Icon, hint }: { label: string; value: number | string; icon: typeof Inbox; hint?: string }) {
  return (
    <div className="border border-ink/10 bg-white p-5 sm:p-6">
      <div className="flex items-center justify-between">
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-ink-muted">{label}</p>
        <Icon className="h-4 w-4 text-gold-dark" strokeWidth={1.6} />
      </div>
      <p className="mt-3 font-serif text-4xl sm:text-5xl">{value}</p>
      {hint && <p className="mt-1 text-xs text-ink-muted">{hint}</p>}
    </div>
  );
}

export default function DemoAdmin() {
  const bookings = useBookings();
  const enquiries = useEnquiries();
  const byDate = useMemo(() => indexByDate(bookings), [bookings]);
  const [tab, setTab] = useState<Tab>('overview');
  const [toast, setToast] = useState<string | null>(null);
  const [openEnquiry, setOpenEnquiry] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [view, setView] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 7);
    return { year: d.getFullYear(), month: d.getMonth() };
  });
  const [selected, setSelected] = useState<string>(todayISO());
  const [filter, setFilter] = useState<'all' | EnquiryStatus>('all');
  const [q, setQ] = useState('');

  useEffect(() => {
    document.title = 'Demo Admin · Nazir Photographer (prototype)';
    return () => {
      document.title = 'Nazir Photographer — Wedding & Portrait Photography in Chandigarh (Demo)';
    };
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2800);
    return () => clearTimeout(t);
  }, [toast]);

  const today = todayISO();
  const upcoming = bookings.filter((b) => b.status === 'booked' && b.date >= today);
  const next30 = useMemo(() => {
    let available = 0;
    let booked = 0;
    const d = fromISO(today);
    for (let i = 1; i <= 30; i++) {
      d.setDate(d.getDate() + 1);
      const s = dayState(toISO(d), byDate, today);
      if (s === 'available') available++;
      if (s === 'booked') booked++;
    }
    return { available, booked };
  }, [byDate, today]);
  const newCount = enquiries.filter((e) => e.status === 'new').length;

  const filteredEnquiries = enquiries.filter(
    (e) => (filter === 'all' || e.status === filter) && (!q || `${e.fullName} ${e.email} ${e.eventType} ${e.location}`.toLowerCase().includes(q.toLowerCase())),
  );
  const current = openEnquiry ? enquiries.find((e) => e.id === openEnquiry) : undefined;

  const jumpTo = (iso: string) => {
    const d = fromISO(iso);
    setView({ year: d.getFullYear(), month: d.getMonth() });
    setSelected(iso);
    setTab('calendar');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const EnquiryRow = ({ e }: { e: Enquiry }) => (
    <li>
      <button onClick={() => setOpenEnquiry(e.id)} className="grid w-full grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 px-4 py-4 text-left transition hover:bg-beige/40 sm:grid-cols-[1.4fr_1fr_1fr_auto] sm:px-6">
        <span className="min-w-0">
          <span className="block truncate font-medium">{e.fullName}</span>
          <span className="block truncate text-xs text-ink-muted">{e.email}</span>
        </span>
        <span className="hidden text-sm sm:block">{e.eventType}</span>
        <span className="hidden text-sm text-ink-muted sm:block">{e.preferredDate ? formatShort(e.preferredDate) : '—'}</span>
        <StatusPill status={e.status} />
      </button>
    </li>
  );

  return (
    <div className="min-h-screen bg-ivory-deep">
      {/* Prototype warning */}
      <div className="bg-gold/90 text-ink">
        <p className="container-x flex items-center gap-3 py-2.5 text-xs font-medium">
          <AlertTriangle className="h-4 w-4 shrink-0" />
          Prototype demo admin — not a secure production panel. Data is fictional and lives only in this browser’s local storage. Do not enter real customer information.
        </p>
      </div>

      <header className="border-b border-ink/10 bg-ivory">
        <div className="container-x flex flex-wrap items-center justify-between gap-4 py-5">
          <div>
            <Link to="/" className="font-serif text-2xl">Nazir<span className="italic text-gold">.</span> <span className="font-sans text-xs font-semibold uppercase tracking-[0.25em] text-ink-muted">Studio Admin · Demo</span></Link>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {!confirmReset ? (
              <Button variant="ghost" size="sm" onClick={() => setConfirmReset(true)}><RotateCcw className="h-3.5 w-3.5" /> Reset Demo Data</Button>
            ) : (
              <span className="flex items-center gap-2 text-xs">
                Restore sample data?
                <Button variant="danger" size="sm" onClick={() => { store.reset(); setConfirmReset(false); setToast('Demo data restored.'); }}>Reset</Button>
                <Button variant="ghost" size="sm" onClick={() => setConfirmReset(false)}>Cancel</Button>
              </span>
            )}
            <Link to="/" className="inline-flex items-center gap-2 border border-ink/20 px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.18em] hover:bg-ink hover:text-ivory">
              <ArrowLeft className="h-3.5 w-3.5" /> View Website
            </Link>
          </div>
        </div>
        <nav className="container-x flex gap-1 overflow-x-auto" aria-label="Admin sections">
          {tabs.map(({ id, label, icon: Icon }) => (
            <button key={id} onClick={() => setTab(id)} aria-current={tab === id ? 'page' : undefined} className={`flex items-center gap-2 border-b-2 px-4 py-3 text-xs font-semibold uppercase tracking-[0.15em] transition ${tab === id ? 'border-gold text-ink' : 'border-transparent text-ink-muted hover:text-ink'}`}>
              <Icon className="h-4 w-4" /> {label}
              {id === 'enquiries' && newCount > 0 && <span className="rounded-full bg-gold px-1.5 text-[10px] text-ink">{newCount}</span>}
            </button>
          ))}
        </nav>
      </header>

      <main className="container-x py-8 sm:py-12">
        {tab === 'overview' && (
          <div className="space-y-10">
            <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
              <Stat label="Total enquiries" value={enquiries.length} icon={Inbox} hint={`${newCount} new`} />
              <Stat label="Upcoming bookings" value={upcoming.length} icon={CalendarCheck} hint="All future booked dates" />
              <Stat label="Available dates" value={next30.available} icon={ListChecks} hint="Next 30 days" />
              <Stat label="Booked dates" value={next30.booked} icon={CalendarX} hint="Next 30 days" />
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
              <section className="border border-ink/10 bg-white" aria-labelledby="recent-enq">
                <div className="flex items-center justify-between border-b border-ink/10 px-4 py-4 sm:px-6">
                  <h2 id="recent-enq" className="font-serif text-2xl">Recent enquiries</h2>
                  <button onClick={() => setTab('enquiries')} className="text-xs font-semibold uppercase tracking-[0.15em] text-gold-dark hover:underline">View all</button>
                </div>
                {enquiries.length === 0 ? <p className="p-6 text-sm text-ink-muted">No enquiries yet.</p> : (
                  <ul className="divide-y divide-ink/10">{enquiries.slice(0, 5).map((e) => <EnquiryRow key={e.id} e={e} />)}</ul>
                )}
              </section>

              <section className="border border-ink/10 bg-white" aria-labelledby="upcoming">
                <div className="flex items-center justify-between border-b border-ink/10 px-4 py-4 sm:px-6">
                  <h2 id="upcoming" className="font-serif text-2xl">Upcoming bookings</h2>
                  <button onClick={() => setTab('calendar')} className="text-xs font-semibold uppercase tracking-[0.15em] text-gold-dark hover:underline">Calendar</button>
                </div>
                <ul className="divide-y divide-ink/10">
                  {upcoming.slice(0, 6).map((b) => (
                    <li key={b.id}>
                      <button onClick={() => jumpTo(b.date)} className="flex w-full items-center gap-4 px-4 py-4 text-left hover:bg-beige/40 sm:px-6">
                        <span className="w-14 shrink-0 text-center">
                          <span className="block font-serif text-2xl leading-none">{fromISO(b.date).getDate()}</span>
                          <span className="text-[10px] uppercase tracking-[0.15em] text-ink-muted">{fromISO(b.date).toLocaleString('en-IN', { month: 'short' })}</span>
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate font-medium">{b.clientName}</span>
                          <span className="block text-xs text-ink-muted">{b.service}{b.location ? ` · ${b.location}` : ''}</span>
                        </span>
                        <Pencil className="h-4 w-4 text-ink-muted" />
                      </button>
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            <section className="border border-ink/10 bg-white p-5 sm:p-8" aria-label="Booking calendar overview">
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
                <div>
                  <h2 className="font-serif text-2xl">Booking calendar</h2>
                  <p className="mt-2 text-sm text-ink-muted">Click any date to add, edit or cancel a demo booking.</p>
                  <div className="mt-6"><CalendarLegend /></div>
                </div>
                <Calendar admin year={view.year} month={view.month} onMonthChange={(y, m) => setView({ year: y, month: m })} byDate={byDate} selected={null} onSelect={jumpTo} />
              </div>
            </section>
          </div>
        )}

        {tab === 'calendar' && (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <section className="border border-ink/10 bg-white p-5 sm:p-8 lg:col-span-7" aria-label="Booking calendar">
              <Calendar admin year={view.year} month={view.month} onMonthChange={(y, m) => setView({ year: y, month: m })} byDate={byDate} selected={selected} onSelect={setSelected} />
              <div className="mt-6 border-t border-ink/10 pt-5"><CalendarLegend /></div>
            </section>
            <section className="border border-ink/10 bg-white p-5 sm:p-8 lg:col-span-5" aria-label="Selected date">
              {selected < today && !byDate.get(selected) ? (
                <p className="text-sm text-ink-muted">{formatShort(selected)} is in the past — choose a future date to add a booking.</p>
              ) : (
                <BookingEditor date={selected} record={byDate.get(selected)} onDone={(m) => setToast(m)} />
              )}
            </section>

            <section className="border border-ink/10 bg-white lg:col-span-12" aria-labelledby="all-bookings">
              <h2 id="all-bookings" className="border-b border-ink/10 px-4 py-4 font-serif text-2xl sm:px-6">All upcoming records</h2>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[640px] text-left text-sm">
                  <thead className="text-[10px] uppercase tracking-[0.18em] text-ink-muted">
                    <tr><th className="px-6 py-3">Date</th><th className="px-6 py-3">Status</th><th className="px-6 py-3">Service</th><th className="px-6 py-3">Client</th><th className="px-6 py-3">Location</th><th className="px-6 py-3"><span className="sr-only">Actions</span></th></tr>
                  </thead>
                  <tbody className="divide-y divide-ink/10">
                    {bookings.filter((b) => b.date >= today).map((b) => (
                      <tr key={b.id} className={selected === b.date ? 'bg-gold/10' : ''}>
                        <td className="px-6 py-3 font-medium">{formatShort(b.date)}</td>
                        <td className="px-6 py-3"><span className={`inline-flex items-center gap-1.5 text-xs font-semibold ${b.status === 'booked' ? 'text-cal-booked' : 'text-ink-muted'}`}><span className={`h-2 w-2 rounded-full ${b.status === 'booked' ? 'bg-cal-booked' : 'bg-cal-off'}`} />{b.status === 'booked' ? 'Booked' : 'Unavailable'}</span></td>
                        <td className="px-6 py-3">{b.service}</td>
                        <td className="px-6 py-3">{b.clientName ?? '—'}</td>
                        <td className="px-6 py-3 text-ink-muted">{b.location ?? '—'}</td>
                        <td className="px-6 py-3 text-right"><button onClick={() => jumpTo(b.date)} className="text-xs font-semibold uppercase tracking-[0.15em] text-gold-dark hover:underline">Edit</button></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </div>
        )}

        {tab === 'enquiries' && (
          <section className="border border-ink/10 bg-white" aria-label="Enquiries">
            <div className="flex flex-col gap-4 border-b border-ink/10 p-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
              <div className="flex flex-wrap gap-2">
                {(['all', 'new', 'contacted', 'converted', 'closed'] as const).map((s) => (
                  <button key={s} onClick={() => setFilter(s)} aria-pressed={filter === s} className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold capitalize ${filter === s ? 'border-ink bg-ink text-ivory' : 'border-ink/15 hover:border-ink'}`}>
                    {s} <span className="opacity-60">{s === 'all' ? enquiries.length : enquiries.filter((e) => e.status === s).length}</span>
                  </button>
                ))}
              </div>
              <label className="flex items-center gap-2 border-b border-ink/20 py-1.5 text-sm">
                <Search className="h-4 w-4 text-ink-muted" />
                <span className="sr-only">Search enquiries</span>
                <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search name, email, event…" className="w-full border-0 bg-transparent p-0 text-sm outline-none focus:ring-0 sm:w-56" />
              </label>
            </div>
            <div className="hidden grid-cols-[1.4fr_1fr_1fr_auto] gap-4 px-6 py-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-ink-muted sm:grid">
              <span>Client</span><span>Event</span><span>Preferred date</span><span>Status</span>
            </div>
            {filteredEnquiries.length === 0 ? (
              <p className="p-6 text-sm text-ink-muted">No enquiries match. Submit one from the <Link to="/#availability" className="text-gold-dark underline">booking form</Link>.</p>
            ) : (
              <ul className="divide-y divide-ink/10 border-t border-ink/10">{filteredEnquiries.map((e) => <EnquiryRow key={e.id} e={e} />)}</ul>
            )}
          </section>
        )}
      </main>

      {current && <EnquiryDetail enquiry={current} onClose={() => setOpenEnquiry(null)} onToast={setToast} />}

      {toast && (
        <div role="status" className="fixed bottom-6 left-1/2 z-[60] -translate-x-1/2 animate-fadeUp bg-ink px-5 py-3 text-sm text-ivory shadow-xl">
          {toast}
        </div>
      )}
    </div>
  );
}
