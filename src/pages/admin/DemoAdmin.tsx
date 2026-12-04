import { useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  BarChart3,
  Bell,
  CalendarCheck,
  CalendarDays,
  CalendarPlus,
  ExternalLink,
  IndianRupee,
  Inbox,
  LayoutDashboard,
  Layers,
  Wallet,
  MapPin,
  Menu,
  RotateCcw,
  Search,
  ShieldAlert,
  TrendingUp,
  X,
} from 'lucide-react';
import type { BookingRecord, Enquiry, EnquiryStatus } from '@/types';
import { dayState, indexByDate, store, useBookings, useEnquiries } from '@/lib/store';
import { MONTHS, formatShort, fromISO, toISO, todayISO } from '@/lib/date';
import { inr, money } from '@/lib/payments';
import type { PayStatus } from '@/lib/payments';
import { Calendar, CalendarLegend } from '@/components/calendar/Calendar';
import { BookingEditor } from './BookingEditor';
import { EnquiryDetail } from './EnquiryDetail';
import { StatusPill } from './StatusPill';
import { BarChart, Donut, SERIES, Sparkline } from './Charts';
import { PaymentPanel } from './PaymentPanel';
import { PayStatusPill } from './PayStatusPill';

type Tab = 'overview' | 'calendar' | 'enquiries' | 'payments' | 'reports';

const tabs: { id: Tab; label: string; icon: typeof LayoutDashboard; title: string; sub: string }[] = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard, title: 'Dashboard', sub: 'Your studio at a glance' },
  { id: 'calendar', label: 'Bookings', icon: CalendarDays, title: 'Bookings & availability', sub: 'Add, move or block dates' },
  { id: 'enquiries', label: 'Enquiries', icon: Inbox, title: 'Enquiries', sub: 'Leads from the website' },
  { id: 'payments', label: 'Payments', icon: Wallet, title: 'Payments', sub: 'Charges, received payments and receipts' },
  { id: 'reports', label: 'Reports', icon: BarChart3, title: 'Reports & analytics', sub: 'Occupancy, services and revenue' },
];

const inrShort = (n: number) => (n >= 100000 ? `₹${(n / 100000).toFixed(n >= 1000000 ? 0 : 1)}L` : n >= 1000 ? `₹${Math.round(n / 1000)}k` : `₹${n}`);
const initials = (name: string) =>
  name
    .replace(/\(.*?\)/g, '')
    .split(/[\s&]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join('');
const avatarTone = ['bg-amber-100 text-amber-800', 'bg-sky-100 text-sky-800', 'bg-emerald-100 text-emerald-800', 'bg-violet-100 text-violet-800', 'bg-rose-100 text-rose-800'];
const toneFor = (s: string) => avatarTone[[...s].reduce((a, c) => a + c.charCodeAt(0), 0) % avatarTone.length];

function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <section className={`rounded-2xl border border-[#0f0e0c]/[0.06] bg-white shadow-[0_1px_2px_rgba(15,14,12,0.04),0_8px_24px_-12px_rgba(15,14,12,0.08)] ${className}`}>{children}</section>;
}

function CardHead({ title, sub, action }: { title: string; sub?: string; action?: ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-4 px-5 pt-5 sm:px-6 sm:pt-6">
      <div>
        <h2 className="text-[15px] font-semibold text-[#0f0e0c]">{title}</h2>
        {sub && <p className="mt-0.5 text-xs text-[#6b665e]">{sub}</p>}
      </div>
      {action}
    </div>
  );
}

function LinkAction({ onClick, children }: { onClick: () => void; children: ReactNode }) {
  return (
    <button onClick={onClick} className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-[#8f6f3e] transition hover:bg-[#b8935a]/10">
      {children} <ArrowUpRight className="h-3.5 w-3.5" />
    </button>
  );
}

function Kpi({ label, value, hint, icon: Icon, tone, children }: { label: string; value: string | number; hint: ReactNode; icon: typeof Inbox; tone: string; children?: ReactNode }) {
  return (
    <Card className="p-5 sm:p-6">
      <div className="flex items-center justify-between">
        <span className={`grid h-10 w-10 place-items-center rounded-xl ${tone}`}>
          <Icon className="h-5 w-5" strokeWidth={1.8} />
        </span>
        {children}
      </div>
      <p className="mt-5 text-[13px] font-medium text-[#6b665e]">{label}</p>
      <p className="mt-1 text-3xl font-semibold tracking-tight text-[#0f0e0c] tabular-nums">{value}</p>
      <div className="mt-2 text-xs text-[#6b665e]">{hint}</div>
    </Card>
  );
}

export default function DemoAdmin() {
  const bookings = useBookings();
  const enquiries = useEnquiries();
  const byDate = useMemo(() => indexByDate(bookings), [bookings]);
  const [tab, setTab] = useState<Tab>('overview');
  const [drawer, setDrawer] = useState(false);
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
  const [payFor, setPayFor] = useState<string | null>(null);
  const [payFilter, setPayFilter] = useState<'all' | PayStatus>('all');
  const [payLimit, setPayLimit] = useState(25);

  useEffect(() => {
    document.title = 'Studio Admin · Nazir Photographer (demo)';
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
  const upcoming = useMemo(() => bookings.filter((b) => b.status === 'booked' && b.date >= today), [bookings, today]);
  const newCount = enquiries.filter((e) => e.status === 'new').length;

  /* ── Derived analytics ─────────────────────────────── */
  const next30 = useMemo(() => {
    let available = 0;
    let booked = 0;
    let blocked = 0;
    const d = fromISO(today);
    for (let i = 1; i <= 30; i++) {
      d.setDate(d.getDate() + 1);
      const s = dayState(toISO(d), byDate, today);
      if (s === 'available') available++;
      else if (s === 'booked') booked++;
      else if (s === 'unavailable') blocked++;
    }
    return { available, booked, blocked, occupancy: Math.round((booked / 30) * 100) };
  }, [byDate, today]);

  const weekly = useMemo(() => {
    const out = Array(8).fill(0) as number[];
    const start = fromISO(today).getTime();
    upcoming.forEach((b) => {
      const w = Math.floor((fromISO(b.date).getTime() - start) / (7 * 86400000));
      if (w >= 0 && w < 8) out[w]++;
    });
    return out;
  }, [upcoming, today]);

  const monthly = useMemo(() => {
    const now = fromISO(today);
    return Array.from({ length: 6 }, (_, k) => {
      const y = now.getFullYear() + Math.floor((now.getMonth() + k) / 12);
      const m = (now.getMonth() + k) % 12;
      const prefix = `${y}-${String(m + 1).padStart(2, '0')}`;
      const days = new Date(y, m + 1, 0).getDate();
      const recs = bookings.filter((b) => b.date.startsWith(prefix));
      const booked = recs.filter((b) => b.status === 'booked');
      const blocked = recs.length - booked.length;
      const revenue = booked.reduce((s, b) => s + money(b).total, 0);
      return { label: MONTHS[m].slice(0, 3), sub: `${MONTHS[m]} ${y}`, booked: booked.length, blocked, days, available: days - recs.length, occupancy: Math.round((booked.length / days) * 100), revenue };
    });
  }, [bookings, today]);

  const serviceMix = useMemo(() => {
    const counts = new Map<string, number>();
    upcoming.forEach((b) => counts.set(b.service, (counts.get(b.service) ?? 0) + 1));
    const sorted = [...counts.entries()].sort((a, b) => b[1] - a[1]);
    const colors = [SERIES.blue, SERIES.gold, SERIES.aqua, SERIES.violet];
    const head = sorted.slice(0, 4).map(([label, value], i) => ({ label, value, color: colors[i] }));
    const rest = sorted.slice(4).reduce((s, [, v]) => s + v, 0);
    return rest ? [...head, { label: 'Other', value: rest, color: SERIES.other }] : head;
  }, [upcoming]);

  const payRows = useMemo(
    () =>
      bookings
        .filter((b) => b.status === 'booked')
        .map((b) => ({ b, m: money(b, today) }))
        .sort((x, y) => (x.m.status === 'overdue' ? -1 : 0) - (y.m.status === 'overdue' ? -1 : 0) || x.b.date.localeCompare(y.b.date)),
    [bookings, today],
  );
  const payTotals = useMemo(() => {
    const billed = payRows.reduce((s, r) => s + r.m.total, 0);
    const received = payRows.reduce((s, r) => s + r.m.paid, 0);
    const overdue = payRows.filter((r) => r.m.status === 'overdue');
    const monthPrefix = today.slice(0, 7);
    const thisMonth = payRows.flatMap((r) => r.b.payments ?? []).filter((p) => p.date.startsWith(monthPrefix)).reduce((s, p) => s + p.amount, 0);
    const recent = payRows
      .flatMap((r) => (r.b.payments ?? []).map((p) => ({ p, b: r.b })))
      .sort((x, y) => y.p.date.localeCompare(x.p.date) || y.p.createdAt.localeCompare(x.p.createdAt))
      .slice(0, 6);
    return { billed, received, outstanding: billed - received, overdue: overdue.length, overdueAmt: overdue.reduce((s, r) => s + r.m.balance, 0), thisMonth, recent };
  }, [payRows, today]);
  const payShown = payRows.filter(
    (r) => (payFilter === 'all' || r.m.status === payFilter) && (!q || `${r.b.clientName} ${r.b.service} ${r.b.location} ${r.b.phone}`.toLowerCase().includes(q.toLowerCase())),
  );
  const payBooking = payFor ? bookings.find((b) => b.id === payFor) : undefined;

  const pipeline = (['new', 'contacted', 'converted', 'closed'] as const).map((s) => ({ s, n: enquiries.filter((e) => e.status === s).length }));
  const conversion = enquiries.length ? Math.round((pipeline[2].n / enquiries.length) * 100) : 0;

  const filteredEnquiries = enquiries.filter(
    (e) => (filter === 'all' || e.status === filter) && (!q || `${e.fullName} ${e.email} ${e.eventType} ${e.location}`.toLowerCase().includes(q.toLowerCase())),
  );
  const current = openEnquiry ? enquiries.find((e) => e.id === openEnquiry) : undefined;

  const go = (t: Tab) => {
    setTab(t);
    setDrawer(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  const jumpTo = (iso: string) => {
    const d = fromISO(iso);
    setView({ year: d.getFullYear(), month: d.getMonth() });
    setSelected(iso);
    go('calendar');
  };
  const newBooking = () => {
    const d = fromISO(today);
    for (let i = 1; i < 400; i++) {
      d.setDate(d.getDate() + 1);
      if (dayState(toISO(d), byDate, today) === 'available') return jumpTo(toISO(d));
    }
  };

  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
  const meta = tabs.find((t) => t.id === tab)!;

  const EnquiryRow = ({ e, compact }: { e: Enquiry; compact?: boolean }) => (
    <li>
      <button
        onClick={() => setOpenEnquiry(e.id)}
        className={`grid w-full items-center gap-x-4 gap-y-1 px-5 py-3.5 text-left transition hover:bg-[#f7f5f1] sm:px-6 ${compact ? 'grid-cols-[auto_1fr_auto]' : 'grid-cols-[auto_1fr_auto] md:grid-cols-[auto_1.6fr_1fr_1fr_1fr_auto]'}`}
      >
        <span className={`grid h-9 w-9 place-items-center rounded-full text-xs font-bold ${toneFor(e.fullName)}`}>{initials(e.fullName)}</span>
        <span className="min-w-0">
          <span className="block truncate text-sm font-semibold text-[#0f0e0c]">{e.fullName}</span>
          <span className="block truncate text-xs text-[#6b665e]">
            {compact ? `${e.eventType} · ${e.preferredDate ? formatShort(e.preferredDate) : 'Date TBC'}` : e.email}
          </span>
        </span>
        {!compact && <span className="hidden text-sm md:block">{e.eventType}</span>}
        {!compact && <span className="hidden text-sm text-[#6b665e] md:block">{e.preferredDate ? formatShort(e.preferredDate) : '—'}</span>}
        {!compact && <span className="hidden text-xs text-[#6b665e] md:block">{new Date(e.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</span>}
        <StatusPill status={e.status} />
      </button>
    </li>
  );

  const Sidebar = (
    <div className="flex h-full flex-col bg-[#0f0e0c] text-white">
      <div className="flex items-center gap-3 px-6 py-6">
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-[#d4b98a] to-[#8f6f3e] font-serif text-xl text-[#0f0e0c]">N</span>
        <div className="leading-tight">
          <p className="font-serif text-lg">Nazir Studio</p>
          <p className="text-[10px] uppercase tracking-[0.2em] text-white/40">Business Pro · Demo</p>
        </div>
      </div>
      <p className="px-6 pb-2 pt-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/30">Menu</p>
      <nav className="space-y-1 px-3" aria-label="Admin sections">
        {tabs.map(({ id, label, icon: Icon }) => {
          const active = tab === id;
          return (
            <button
              key={id}
              onClick={() => go(id)}
              aria-current={active ? 'page' : undefined}
              className={`group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${active ? 'bg-white/10 text-white' : 'text-white/55 hover:bg-white/5 hover:text-white'}`}
            >
              <Icon className={`h-[18px] w-[18px] ${active ? 'text-[#d4b98a]' : ''}`} strokeWidth={1.8} />
              <span className="flex-1 text-left">{label}</span>
              {id === 'enquiries' && newCount > 0 && <span className="rounded-full bg-[#d4b98a] px-2 py-0.5 text-[10px] font-bold text-[#0f0e0c]">{newCount}</span>}
              {active && <span className="h-5 w-1 rounded-full bg-[#d4b98a]" aria-hidden />}
            </button>
          );
        })}
      </nav>
      <p className="px-6 pb-2 pt-8 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/30">Website</p>
      <div className="space-y-1 px-3">
        <Link to="/" className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-white/55 transition hover:bg-white/5 hover:text-white">
          <ExternalLink className="h-[18px] w-[18px]" strokeWidth={1.8} /> View website
        </Link>
        <Link to="/packages" className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-white/55 transition hover:bg-white/5 hover:text-white">
          <Layers className="h-[18px] w-[18px]" strokeWidth={1.8} /> Packages
        </Link>
      </div>

      <div className="mt-auto space-y-3 p-4">
        <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3">
          {!confirmReset ? (
            <button onClick={() => setConfirmReset(true)} className="flex w-full items-center gap-2 text-xs text-white/60 hover:text-white">
              <RotateCcw className="h-3.5 w-3.5" /> Reset demo data
            </button>
          ) : (
            <div className="text-xs">
              <p className="text-white/70">Restore the sample data?</p>
              <div className="mt-2 flex gap-2">
                <button
                  onClick={() => {
                    store.reset();
                    setConfirmReset(false);
                    setToast('Demo data restored.');
                  }}
                  className="rounded-lg bg-[#b3473e] px-3 py-1.5 font-semibold"
                >
                  Reset
                </button>
                <button onClick={() => setConfirmReset(false)} className="rounded-lg px-3 py-1.5 text-white/60 hover:text-white">
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>
        <div className="flex items-center gap-3 rounded-xl p-2">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-[#d4b98a]/20 text-xs font-bold text-[#d4b98a]">NK</span>
          <div className="min-w-0 leading-tight">
            <p className="truncate text-sm font-medium">Nazir Khan</p>
            <p className="text-[11px] text-white/40">Owner · demo account</p>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#f5f3ef] font-sans text-[#0f0e0c] [&_h1]:font-sans [&_h2]:font-sans">
      {/* Sidebar (desktop) */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 lg:block">{Sidebar}</aside>

      {/* Sidebar drawer (mobile) */}
      <div className={`fixed inset-0 z-50 lg:hidden ${drawer ? '' : 'pointer-events-none'}`} {...(!drawer ? { inert: '' as unknown as boolean } : {})}>
        <button aria-label="Close menu" onClick={() => setDrawer(false)} className={`absolute inset-0 bg-black/50 transition-opacity ${drawer ? 'opacity-100' : 'opacity-0'}`} />
        <aside className={`absolute inset-y-0 left-0 w-72 transition-transform duration-300 ${drawer ? 'translate-x-0' : '-translate-x-full'}`}>{Sidebar}</aside>
      </div>

      <div className="lg:pl-64">
        {/* Prototype notice */}
        <p className="flex items-center gap-2 border-b border-amber-200 bg-amber-50 px-5 py-2 text-[11px] text-amber-900 sm:px-8">
          <ShieldAlert className="h-3.5 w-3.5 shrink-0" />
          Prototype demo admin — not a secure production panel. Data is fictional and stored only in this browser. Don’t enter real customer information.
        </p>

        {/* Top bar */}
        <header className="sticky top-0 z-20 border-b border-[#0f0e0c]/[0.06] bg-[#f5f3ef]/85 backdrop-blur-xl">
          <div className="flex items-center gap-3 px-5 py-4 sm:px-8">
            <button onClick={() => setDrawer(true)} className="grid h-10 w-10 place-items-center rounded-xl border border-[#0f0e0c]/10 bg-white lg:hidden" aria-label="Open menu">
              <Menu className="h-5 w-5" />
            </button>
            <div className="min-w-0 flex-1">
              <h1 className="truncate text-lg font-semibold sm:text-xl">{tab === 'overview' ? `${greeting}, Nazir` : meta.title}</h1>
              <p className="truncate text-xs text-[#6b665e]">
                {tab === 'overview' ? new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) : meta.sub}
              </p>
            </div>
            <label className="hidden items-center gap-2 rounded-xl border border-[#0f0e0c]/10 bg-white px-3 py-2 text-sm md:flex">
              <Search className="h-4 w-4 text-[#6b665e]" />
              <span className="sr-only">Search enquiries</span>
              <input
                value={q}
                onChange={(e) => {
                  setQ(e.target.value);
                  if (tab !== 'enquiries') setTab('enquiries');
                }}
                placeholder="Search clients, events…"
                className="w-44 border-0 bg-transparent p-0 text-sm outline-none focus:ring-0 lg:w-56"
              />
            </label>
            <button
              onClick={() => {
                setFilter('new');
                go('enquiries');
              }}
              className="relative grid h-10 w-10 place-items-center rounded-xl border border-[#0f0e0c]/10 bg-white transition hover:bg-[#f7f5f1]"
              aria-label={`${newCount} new enquiries`}
            >
              <Bell className="h-[18px] w-[18px]" />
              {newCount > 0 && <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-[#b3473e] px-1 text-[10px] font-bold text-white">{newCount}</span>}
            </button>
            <button onClick={newBooking} className="hidden items-center gap-2 rounded-xl bg-[#0f0e0c] px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-black/10 transition hover:bg-[#2a2622] sm:inline-flex">
              <CalendarPlus className="h-4 w-4" /> New booking
            </button>
          </div>
        </header>

        <main className="space-y-6 px-5 py-6 sm:px-8 sm:py-8">
          {/* ───────────── OVERVIEW ───────────── */}
          {tab === 'overview' && (
            <>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <Kpi label="New enquiries" value={newCount} icon={Inbox} tone="bg-amber-100 text-amber-800" hint={<>{enquiries.length} total · <button onClick={() => go('enquiries')} className="font-semibold text-[#8f6f3e] hover:underline">Review</button></>}>
                  <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">{conversion}% converted</span>
                </Kpi>
                <Kpi label="Upcoming bookings" value={upcoming.length} icon={CalendarCheck} tone="bg-sky-100 text-sky-800" hint="Bookings per week, next 8 weeks">
                  <Sparkline values={weekly} color={SERIES.blue} />
                </Kpi>
                <Kpi
                  label="Occupancy, next 30 days"
                  value={`${next30.occupancy}%`}
                  icon={TrendingUp}
                  tone="bg-emerald-100 text-emerald-800"
                  hint={
                    <div>
                      <div className="mb-1.5 flex h-1.5 overflow-hidden rounded-full bg-[#0f0e0c]/[0.06]">
                        <span className="bg-[#b3473e]" style={{ width: `${(next30.booked / 30) * 100}%` }} />
                        <span className="ml-0.5 bg-[#a8a39b]" style={{ width: `${(next30.blocked / 30) * 100}%` }} />
                      </div>
                      {next30.booked} booked · {next30.available} open · {next30.blocked} blocked
                    </div>
                  }
                />
                <Kpi
                  label="Payments received this month"
                  value={inr(payTotals.thisMonth)}
                  icon={Wallet}
                  tone="bg-violet-100 text-violet-800"
                  hint={
                    <>
                      {inr(payTotals.outstanding)} outstanding{payTotals.overdue ? <span className="font-semibold text-[#b3473e]"> · {payTotals.overdue} overdue</span> : null} ·{' '}
                      <button onClick={() => go('payments')} className="font-semibold text-[#8f6f3e] hover:underline">
                        Payments
                      </button>
                    </>
                  }
                />
              </div>

              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                <Card className="lg:col-span-8">
                  <CardHead title="Bookings by month" sub="Booked shoot days, next 6 months" action={<LinkAction onClick={() => go('reports')}>Reports</LinkAction>} />
                  <div className="px-3 pb-4 pt-4 sm:px-5">
                    <BarChart data={monthly.map((m) => ({ label: m.label, sub: m.sub, value: m.booked }))} color={SERIES.gold} unit="booked days" />
                  </div>
                </Card>
                <Card className="lg:col-span-4">
                  <CardHead title="Service mix" sub="All upcoming bookings" />
                  <div className="p-5 sm:p-6">
                    <Donut data={serviceMix} centerLabel="Bookings" />
                  </div>
                </Card>
              </div>

              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                <Card className="lg:col-span-7">
                  <CardHead title="Recent enquiries" sub="Latest leads from the website" action={<LinkAction onClick={() => go('enquiries')}>View all</LinkAction>} />
                  {enquiries.length === 0 ? (
                    <p className="p-6 text-sm text-[#6b665e]">No enquiries yet.</p>
                  ) : (
                    <ul className="mt-3 divide-y divide-[#0f0e0c]/[0.06] pb-2">
                      {enquiries.slice(0, 5).map((e) => (
                        <EnquiryRow key={e.id} e={e} compact />
                      ))}
                    </ul>
                  )}
                </Card>
                <Card className="lg:col-span-5">
                  <CardHead title="Upcoming schedule" sub="Next confirmed shoots" action={<LinkAction onClick={() => go('calendar')}>Calendar</LinkAction>} />
                  <ol className="relative mx-5 mb-5 mt-4 space-y-1 border-l border-dashed border-[#0f0e0c]/15 sm:mx-6">
                    {upcoming.slice(0, 5).map((b) => (
                      <li key={b.id} className="relative pl-5">
                        <span className="absolute -left-[5px] top-4 h-2.5 w-2.5 rounded-full border-2 border-white bg-[#c08a4a] shadow" aria-hidden />
                        <button onClick={() => jumpTo(b.date)} className="flex w-full items-center gap-3 rounded-xl px-2 py-2.5 text-left transition hover:bg-[#f7f5f1]">
                          <span className="w-12 shrink-0 rounded-lg bg-[#f5f3ef] py-1.5 text-center">
                            <span className="block text-lg font-semibold leading-none">{fromISO(b.date).getDate()}</span>
                            <span className="text-[10px] uppercase text-[#6b665e]">{fromISO(b.date).toLocaleString('en-IN', { month: 'short' })}</span>
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-sm font-semibold">{b.clientName}</span>
                            <span className="flex items-center gap-1 text-xs text-[#6b665e]">
                              {b.service}
                              {b.location && (
                                <>
                                  <MapPin className="ml-1 h-3 w-3" /> {b.location}
                                </>
                              )}
                            </span>
                          </span>
                        </button>
                      </li>
                    ))}
                  </ol>
                </Card>
              </div>

              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                <Card className="lg:col-span-5">
                  <CardHead title="Enquiry pipeline" sub={`${conversion}% of enquiries became bookings`} />
                  <div className="space-y-4 p-5 sm:p-6">
                    {pipeline.map(({ s, n }) => (
                      <div key={s}>
                        <div className="mb-1.5 flex items-center justify-between text-sm">
                          <span className="capitalize text-[#3b3631]">{s}</span>
                          <span className="font-semibold tabular-nums">{n}</span>
                        </div>
                        <div className="h-2 overflow-hidden rounded-full bg-[#0f0e0c]/[0.06]">
                          <div className="h-full rounded-full bg-[#257de0] transition-all duration-700" style={{ width: `${enquiries.length ? (n / enquiries.length) * 100 : 0}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
                <Card className="p-5 sm:p-6 lg:col-span-7">
                  <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h2 className="text-[15px] font-semibold">Availability</h2>
                      <p className="mt-0.5 text-xs text-[#6b665e]">Click a date to add, edit or block it</p>
                    </div>
                    <CalendarLegend />
                  </div>
                  <Calendar admin year={view.year} month={view.month} onMonthChange={(y, m) => setView({ year: y, month: m })} byDate={byDate} selected={null} onSelect={jumpTo} />
                </Card>
              </div>
            </>
          )}

          {/* ───────────── BOOKINGS ───────────── */}
          {tab === 'calendar' && (
            <>
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                <Card className="p-5 sm:p-7 lg:col-span-7">
                  <Calendar admin year={view.year} month={view.month} onMonthChange={(y, m) => setView({ year: y, month: m })} byDate={byDate} selected={selected} onSelect={setSelected} />
                  <div className="mt-6 border-t border-[#0f0e0c]/[0.06] pt-5">
                    <CalendarLegend />
                  </div>
                </Card>
                <Card className="p-5 sm:p-7 lg:col-span-5">
                  {selected < today && !byDate.get(selected) ? (
                    <p className="text-sm text-[#6b665e]">{formatShort(selected)} is in the past — choose a future date to add a booking.</p>
                  ) : (
                    <BookingEditor date={selected} record={byDate.get(selected)} onDone={(m) => setToast(m)} />
                  )}
                </Card>
              </div>
              <BookingsTable bookings={bookings.filter((b) => b.date >= today)} selected={selected} onEdit={jumpTo} onPay={setPayFor} />
            </>
          )}

          {/* ───────────── ENQUIRIES ───────────── */}
          {tab === 'enquiries' && (
            <Card>
              <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                <div className="flex flex-wrap gap-1 rounded-xl bg-[#f5f3ef] p-1">
                  {(['all', 'new', 'contacted', 'converted', 'closed'] as const).map((s) => (
                    <button
                      key={s}
                      onClick={() => setFilter(s)}
                      aria-pressed={filter === s}
                      className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold capitalize transition ${filter === s ? 'bg-white text-[#0f0e0c] shadow-sm' : 'text-[#6b665e] hover:text-[#0f0e0c]'}`}
                    >
                      {s} <span className="ml-0.5 opacity-50">{s === 'all' ? enquiries.length : enquiries.filter((e) => e.status === s).length}</span>
                    </button>
                  ))}
                </div>
                <label className="flex items-center gap-2 rounded-xl border border-[#0f0e0c]/10 px-3 py-2 text-sm">
                  <Search className="h-4 w-4 text-[#6b665e]" />
                  <span className="sr-only">Search enquiries</span>
                  <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search name, email, event…" className="w-full border-0 bg-transparent p-0 text-sm outline-none focus:ring-0 sm:w-56" />
                  {q && (
                    <button onClick={() => setQ('')} aria-label="Clear search">
                      <X className="h-3.5 w-3.5 text-[#6b665e]" />
                    </button>
                  )}
                </label>
              </div>
              <div className="hidden grid-cols-[auto_1.6fr_1fr_1fr_1fr_auto] gap-4 border-y border-[#0f0e0c]/[0.06] bg-[#faf9f7] px-6 py-2.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#6b665e] md:grid">
                <span className="w-9" />
                <span>Client</span>
                <span>Event</span>
                <span>Preferred date</span>
                <span>Received</span>
                <span>Status</span>
              </div>
              {filteredEnquiries.length === 0 ? (
                <p className="p-6 text-sm text-[#6b665e]">
                  No enquiries match. Submit one from the{' '}
                  <Link to="/#availability" className="font-semibold text-[#8f6f3e] underline">
                    booking form
                  </Link>
                  .
                </p>
              ) : (
                <ul className="divide-y divide-[#0f0e0c]/[0.06]">
                  {filteredEnquiries.map((e) => (
                    <EnquiryRow key={e.id} e={e} />
                  ))}
                </ul>
              )}
            </Card>
          )}

          {/* ───────────── PAYMENTS ───────────── */}
          {tab === 'payments' && (
            <>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <Kpi label="Total billed" value={inr(payTotals.billed)} icon={IndianRupee} tone="bg-sky-100 text-sky-800" hint={`${payRows.length} booked shoots`} />
                <Kpi
                  label="Received"
                  value={inr(payTotals.received)}
                  icon={Wallet}
                  tone="bg-emerald-100 text-emerald-800"
                  hint={
                    <div>
                      <div className="mb-1.5 h-1.5 overflow-hidden rounded-full bg-[#0f0e0c]/[0.06]">
                        <span className="block h-full rounded-full bg-[#3f7d58]" style={{ width: `${payTotals.billed ? (payTotals.received / payTotals.billed) * 100 : 0}%` }} />
                      </div>
                      {payTotals.billed ? Math.round((payTotals.received / payTotals.billed) * 100) : 0}% collected · {inr(payTotals.thisMonth)} this month
                    </div>
                  }
                />
                <Kpi label="Outstanding" value={inr(payTotals.outstanding)} icon={TrendingUp} tone="bg-amber-100 text-amber-800" hint="Still to be paid, all bookings" />
                <Kpi label="Overdue" value={inr(payTotals.overdueAmt)} icon={ShieldAlert} tone="bg-rose-100 text-rose-800" hint={`${payTotals.overdue} shoots done but not fully paid`} />
              </div>

              <div className="grid grid-cols-1 gap-6 2xl:grid-cols-12">
                <Card className="2xl:col-span-8">
                  <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                    <div className="flex flex-wrap gap-1 rounded-xl bg-[#f5f3ef] p-1">
                      {(['all', 'overdue', 'unpaid', 'partial', 'paid'] as const).map((s) => (
                        <button
                          key={s}
                          onClick={() => setPayFilter(s)}
                          aria-pressed={payFilter === s}
                          className={`rounded-lg px-3 py-1.5 text-xs font-semibold capitalize transition ${payFilter === s ? 'bg-white text-[#0f0e0c] shadow-sm' : 'text-[#6b665e] hover:text-[#0f0e0c]'}`}
                        >
                          {s === 'partial' ? 'Advance paid' : s} <span className="ml-0.5 opacity-50">{s === 'all' ? payRows.length : payRows.filter((r) => r.m.status === s).length}</span>
                        </button>
                      ))}
                    </div>
                    <label className="flex items-center gap-2 rounded-xl border border-[#0f0e0c]/10 px-3 py-2 text-sm">
                      <Search className="h-4 w-4 text-[#6b665e]" />
                      <span className="sr-only">Search payments</span>
                      <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search client, phone…" className="w-full border-0 bg-transparent p-0 text-sm outline-none focus:ring-0 sm:w-44" />
                    </label>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[720px] text-left text-sm">
                      <thead className="border-y border-[#0f0e0c]/[0.06] bg-[#faf9f7] text-[11px] uppercase tracking-[0.1em] text-[#6b665e]">
                        <tr>
                          <th className="px-6 py-2.5 font-semibold">Client</th>
                          <th className="px-4 py-2.5 font-semibold">Shoot</th>
                          <th className="px-4 py-2.5 text-right font-semibold">Package</th>
                          <th className="px-4 py-2.5 font-semibold">Paid</th>
                          <th className="px-4 py-2.5 text-right font-semibold">Balance</th>
                          <th className="px-4 py-2.5 font-semibold">Status</th>
                          <th className="px-6 py-2.5"><span className="sr-only">Actions</span></th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#0f0e0c]/[0.06]">
                        {payShown.slice(0, payLimit).map(({ b, m }) => (
                          <tr key={b.id} className="cursor-pointer transition hover:bg-[#faf9f7]" onClick={() => setPayFor(b.id)}>
                            <td className="px-6 py-3">
                              <span className="flex items-center gap-3">
                                <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-[11px] font-bold ${toneFor(b.clientName ?? '')}`}>{initials(b.clientName ?? '?')}</span>
                                <span className="min-w-0">
                                  <span className="block truncate font-semibold">{b.clientName}</span>
                                  <span className="block text-xs text-[#6b665e]">{b.phone ?? 'No phone'}</span>
                                </span>
                              </span>
                            </td>
                            <td className="px-4 py-3">
                              <span className="block">{formatShort(b.date)}</span>
                              <span className="block text-xs text-[#6b665e]">{b.service}</span>
                            </td>
                            <td className="px-4 py-3 text-right tabular-nums">{inr(m.total)}</td>
                            <td className="px-4 py-3">
                              <span className="block tabular-nums">{inr(m.paid)}</span>
                              <span className="mt-1 block h-1 w-20 overflow-hidden rounded-full bg-[#0f0e0c]/[0.06]">
                                <span className="block h-full rounded-full bg-[#3f7d58]" style={{ width: `${m.total ? (m.paid / m.total) * 100 : 0}%` }} />
                              </span>
                            </td>
                            <td className={`px-4 py-3 text-right font-semibold tabular-nums ${m.status === 'overdue' ? 'text-[#b3473e]' : ''}`}>{m.balance ? inr(m.balance) : '—'}</td>
                            <td className="px-4 py-3"><PayStatusPill status={m.status} /></td>
                            <td className="px-6 py-3 text-right">
                              <button onClick={(e) => { e.stopPropagation(); setPayFor(b.id); }} className="rounded-lg px-2.5 py-1.5 text-xs font-semibold text-[#8f6f3e] transition hover:bg-[#b8935a]/10">
                                Manage
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  {payShown.length === 0 && <p className="p-6 text-sm text-[#6b665e]">No bookings match.</p>}
                  {payShown.length > payLimit && (
                    <div className="border-t border-[#0f0e0c]/[0.06] p-4 text-center">
                      <button onClick={() => setPayLimit((n) => n + 25)} className="rounded-xl border border-[#0f0e0c]/15 px-4 py-2 text-xs font-semibold hover:bg-[#f5f3ef]">
                        Show more ({payShown.length - payLimit})
                      </button>
                    </div>
                  )}
                </Card>

                <div className="grid gap-6 lg:grid-cols-2 2xl:col-span-4 2xl:grid-cols-1 2xl:content-start">
                  <Card>
                    <CardHead title="Recent payments" sub="Latest money received" />
                    <ul className="mt-3 divide-y divide-[#0f0e0c]/[0.06] pb-2">
                      {payTotals.recent.map(({ p, b }) => (
                        <li key={p.id}>
                          <button onClick={() => setPayFor(b.id)} className="flex w-full items-center gap-3 px-5 py-3 text-left transition hover:bg-[#f7f5f1] sm:px-6">
                            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-emerald-50 text-emerald-700">
                              <IndianRupee className="h-4 w-4" />
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="block truncate text-sm font-semibold">{b.clientName}</span>
                              <span className="block text-xs text-[#6b665e]">{formatShort(p.date)} · {p.method} · {p.receiptNo}</span>
                            </span>
                            <span className="text-sm font-semibold tabular-nums text-emerald-700">+{inr(p.amount)}</span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </Card>
                  <Card className="p-5 sm:p-6">
                    <h2 className="text-[15px] font-semibold">How payments work</h2>
                    <ol className="mt-3 list-decimal space-y-2 pl-4 text-sm text-[#3b3631]">
                      <li><b>Request</b> — open a booking and send the advance or balance on WhatsApp (your PhonePe number, UPI ID and a tap-to-pay link).</li>
                      <li>The client pays on <b>PhonePe / any UPI app</b>.</li>
                      <li><b>Record</b> the payment with its UPI reference — a receipt number is created.</li>
                      <li><b>Share the slip</b> on WhatsApp, or print / save it as PDF.</li>
                    </ol>
                  </Card>
                </div>
              </div>
            </>
          )}

          {/* ───────────── REPORTS ───────────── */}
          {tab === 'reports' && (
            <>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <Kpi label="Booked days, next 6 months" value={monthly.reduce((s, m) => s + m.booked, 0)} icon={CalendarCheck} tone="bg-sky-100 text-sky-800" hint="Confirmed shoots" />
                <Kpi label="Average occupancy" value={`${Math.round(monthly.reduce((s, m) => s + m.occupancy, 0) / monthly.length)}%`} icon={TrendingUp} tone="bg-emerald-100 text-emerald-800" hint="Booked days ÷ days in month" />
                <Kpi label="Booked value, 6 months" value={inr(monthly.reduce((s, m) => s + m.revenue, 0))} icon={IndianRupee} tone="bg-violet-100 text-violet-800" hint="Estimate from demo prices" />
                <Kpi label="Enquiry conversion" value={`${conversion}%`} icon={Inbox} tone="bg-amber-100 text-amber-800" hint={`${pipeline[2].n} of ${enquiries.length} enquiries`} />
              </div>
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                <Card>
                  <CardHead title="Estimated booked value" sub="By month, from demo starting prices" />
                  <div className="px-3 pb-4 pt-4 sm:px-5">
                    <BarChart data={monthly.map((m) => ({ label: m.label, sub: m.sub, value: m.revenue }))} color={SERIES.blue} format={inrShort} />
                  </div>
                </Card>
                <Card>
                  <CardHead title="Occupancy" sub="Share of days booked, by month" />
                  <div className="px-3 pb-4 pt-4 sm:px-5">
                    <BarChart data={monthly.map((m) => ({ label: m.label, sub: m.sub, value: m.occupancy }))} color={SERIES.gold} format={(v) => `${v}%`} unit="booked" />
                  </div>
                </Card>
              </div>
              <Card>
                <CardHead title="Monthly summary" sub="The numbers behind the charts" />
                <div className="mt-4 overflow-x-auto">
                  <table className="w-full min-w-[640px] text-left text-sm">
                    <thead className="border-y border-[#0f0e0c]/[0.06] bg-[#faf9f7] text-[11px] uppercase tracking-[0.1em] text-[#6b665e]">
                      <tr>
                        <th className="px-6 py-2.5 font-semibold">Month</th>
                        <th className="px-6 py-2.5 text-right font-semibold">Booked</th>
                        <th className="px-6 py-2.5 text-right font-semibold">Blocked</th>
                        <th className="px-6 py-2.5 text-right font-semibold">Open</th>
                        <th className="px-6 py-2.5 font-semibold">Occupancy</th>
                        <th className="px-6 py-2.5 text-right font-semibold">Est. value</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#0f0e0c]/[0.06]">
                      {monthly.map((m) => (
                        <tr key={m.sub} className="hover:bg-[#faf9f7]">
                          <td className="px-6 py-3 font-medium">{m.sub}</td>
                          <td className="px-6 py-3 text-right tabular-nums">{m.booked}</td>
                          <td className="px-6 py-3 text-right tabular-nums">{m.blocked}</td>
                          <td className="px-6 py-3 text-right tabular-nums">{m.available}</td>
                          <td className="px-6 py-3">
                            <span className="flex items-center gap-3">
                              <span className="h-1.5 w-24 overflow-hidden rounded-full bg-[#0f0e0c]/[0.06]">
                                <span className="block h-full rounded-full bg-[#c08a4a]" style={{ width: `${m.occupancy}%` }} />
                              </span>
                              <span className="tabular-nums">{m.occupancy}%</span>
                            </span>
                          </td>
                          <td className="px-6 py-3 text-right font-semibold tabular-nums">{inr(m.revenue)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="px-6 py-4 text-xs text-[#6b665e]">All figures come from fictional demo data and demo prices.</p>
              </Card>
            </>
          )}
        </main>
      </div>

      {payBooking && <PaymentPanel booking={payBooking} onClose={() => setPayFor(null)} onToast={setToast} />}
      {current && <EnquiryDetail enquiry={current} onClose={() => setOpenEnquiry(null)} onToast={setToast} />}

      {toast && (
        <div role="status" className="fixed bottom-6 left-1/2 z-[60] -translate-x-1/2 animate-fadeUp rounded-xl bg-[#0f0e0c] px-5 py-3 text-sm text-white shadow-2xl">
          {toast}
        </div>
      )}
    </div>
  );
}

function BookingsTable({ bookings, selected, onEdit, onPay }: { bookings: BookingRecord[]; selected: string; onEdit: (iso: string) => void; onPay: (id: string) => void }) {
  return (
    <Card>
      <CardHead title="All upcoming records" sub={`${bookings.length} booked or blocked dates`} />
      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[680px] text-left text-sm">
          <thead className="border-y border-[#0f0e0c]/[0.06] bg-[#faf9f7] text-[11px] uppercase tracking-[0.1em] text-[#6b665e]">
            <tr>
              <th className="px-6 py-2.5 font-semibold">Date</th>
              <th className="px-6 py-2.5 font-semibold">Status</th>
              <th className="px-6 py-2.5 font-semibold">Service</th>
              <th className="px-6 py-2.5 font-semibold">Client</th>
              <th className="px-6 py-2.5 font-semibold">Location</th>
              <th className="px-6 py-2.5 font-semibold">Payment</th>
              <th className="px-6 py-2.5">
                <span className="sr-only">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#0f0e0c]/[0.06]">
            {bookings.map((b) => (
              <tr key={b.id} className={`transition hover:bg-[#faf9f7] ${selected === b.date ? 'bg-[#b8935a]/10' : ''}`}>
                <td className="px-6 py-3 font-medium">{formatShort(b.date)}</td>
                <td className="px-6 py-3">
                  <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${b.status === 'booked' ? 'bg-[#b3473e]/10 text-[#b3473e]' : 'bg-[#0f0e0c]/[0.06] text-[#6b665e]'}`}>
                    <span className={`h-1.5 w-1.5 rounded-full ${b.status === 'booked' ? 'bg-[#b3473e]' : 'bg-[#a8a39b]'}`} />
                    {b.status === 'booked' ? 'Booked' : 'Blocked'}
                  </span>
                </td>
                <td className="px-6 py-3">{b.service}</td>
                <td className="px-6 py-3">{b.clientName ?? '—'}</td>
                <td className="px-6 py-3 text-[#6b665e]">{b.location ?? '—'}</td>
                <td className="px-6 py-3">
                  {b.status === 'booked' ? (
                    <button onClick={() => onPay(b.id)} className="flex items-center gap-2" aria-label={`Payments for ${b.clientName}`}>
                      <PayStatusPill status={money(b).status} />
                      <span className="text-xs tabular-nums text-[#6b665e]">{inr(money(b).total)}</span>
                    </button>
                  ) : (
                    '—'
                  )}
                </td>
                <td className="px-6 py-3 text-right">
                  <button onClick={() => onEdit(b.date)} className="rounded-lg px-2.5 py-1.5 text-xs font-semibold text-[#8f6f3e] transition hover:bg-[#b8935a]/10">
                    Edit
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
