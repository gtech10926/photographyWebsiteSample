import { useMemo } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { BookingRecord, DayState } from '@/types';
import { addMonths, formatLong, MONTHS, monthGrid, todayISO, WEEKDAYS } from '@/lib/date';
import { dayState } from '@/lib/store';

interface Props {
  year: number;
  month: number;
  onMonthChange: (y: number, m: number) => void;
  byDate: Map<string, BookingRecord>;
  selected: string | null;
  onSelect: (iso: string) => void;
  /** Admin mode: every date is clickable and booking details are shown. */
  admin?: boolean;
  /** How many months ahead visitors can browse. */
  monthsAhead?: number;
  dark?: boolean;
}

const stateLabel: Record<DayState, string> = {
  available: 'Available',
  booked: 'Already booked',
  unavailable: 'Unavailable',
  past: 'Past date — unavailable',
};

export const legend = [
  { key: 'available', label: 'Available', swatch: 'bg-cal-available' },
  { key: 'booked', label: 'Already Booked', swatch: 'bg-cal-booked' },
  { key: 'unavailable', label: 'Unavailable / Past', swatch: 'bg-cal-off' },
  { key: 'selected', label: 'Selected Date', swatch: 'bg-gold' },
] as const;

export function CalendarLegend({ dark }: { dark?: boolean }) {
  return (
    <ul className={`flex flex-wrap gap-x-6 gap-y-3 text-xs ${dark ? 'text-ivory/70' : 'text-ink-muted'}`} aria-label="Calendar legend">
      {legend.map((l) => (
        <li key={l.key} className="flex items-center gap-2">
          <span className={`h-3 w-3 rounded-full ${l.swatch}`} aria-hidden />
          {l.label}
        </li>
      ))}
    </ul>
  );
}

export function Calendar({ year, month, onMonthChange, byDate, selected, onSelect, admin, monthsAhead = 18, dark }: Props) {
  const today = todayISO();
  const now = new Date();
  const cells = useMemo(() => monthGrid(year, month), [year, month]);
  const monthIndex = (y: number, m: number) => y * 12 + m;
  const minIdx = admin ? -Infinity : monthIndex(now.getFullYear(), now.getMonth());
  const maxIdx = admin ? Infinity : minIdx + monthsAhead;
  const cur = monthIndex(year, month);

  const monthOptions = useMemo(() => {
    const base = admin ? addMonths(now.getFullYear(), now.getMonth(), -6) : { year: now.getFullYear(), month: now.getMonth() };
    const n = admin ? 25 : monthsAhead + 1;
    return Array.from({ length: n }, (_, i) => addMonths(base.year, base.month, i));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [admin, monthsAhead]);

  const go = (delta: number) => {
    const next = addMonths(year, month, delta);
    onMonthChange(next.year, next.month);
  };

  const summary = useMemo(() => {
    let available = 0;
    let booked = 0;
    cells.forEach((iso) => {
      if (!iso) return;
      const s = dayState(iso, byDate, today);
      if (s === 'available') available++;
      if (s === 'booked') booked++;
    });
    return { available, booked };
  }, [cells, byDate, today]);

  const navBtn = `flex h-11 w-11 items-center justify-center rounded-full border transition-colors disabled:cursor-not-allowed disabled:opacity-30 ${
    dark ? 'border-ivory/20 hover:border-gold hover:text-gold' : 'border-ink/15 hover:border-ink hover:bg-ink hover:text-ivory disabled:hover:bg-transparent disabled:hover:text-current'
  }`;

  return (
    <div>
      <div className="flex items-center justify-between gap-3">
        <button type="button" className={navBtn} onClick={() => go(-1)} disabled={cur <= minIdx} aria-label="Previous month">
          <ChevronLeft className="h-5 w-5" />
        </button>
        <div className="flex min-w-0 flex-col items-center">
          <label className="sr-only" htmlFor={admin ? 'admin-month' : 'cal-month'}>Choose month</label>
          <select
            id={admin ? 'admin-month' : 'cal-month'}
            value={`${year}-${month}`}
            onChange={(e) => {
              const [y, m] = e.target.value.split('-').map(Number);
              onMonthChange(y, m);
            }}
            className="min-w-0 max-w-full cursor-pointer appearance-none border-0 bg-transparent text-center font-serif text-2xl font-light outline-none focus:ring-0 sm:text-3xl"
          >
            {!monthOptions.some((o) => o.year === year && o.month === month) && <option value={`${year}-${month}`}>{MONTHS[month]} {year}</option>}
            {monthOptions.map((o) => (
              <option key={`${o.year}-${o.month}`} value={`${o.year}-${o.month}`} className="text-ink">
                {MONTHS[o.month]} {o.year}
              </option>
            ))}
          </select>
          <p className={`text-[10px] font-semibold uppercase tracking-[0.2em] ${dark ? 'text-ivory/50' : 'text-ink-muted'}`} aria-live="polite">
            {summary.available} available · {summary.booked} booked
          </p>
        </div>
        <button type="button" className={navBtn} onClick={() => go(1)} disabled={cur >= maxIdx} aria-label="Next month">
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      <div className="mt-6 grid grid-cols-7 gap-1 sm:gap-2" role="grid" aria-label={`${MONTHS[month]} ${year}`}>
        {WEEKDAYS.map((d) => (
          <div key={d} role="columnheader" className={`pb-2 text-center text-[10px] font-semibold uppercase tracking-[0.15em] ${dark ? 'text-ivory/50' : 'text-ink-muted'}`}>
            <span className="sm:hidden">{d[0]}</span>
            <span className="hidden sm:inline">{d}</span>
          </div>
        ))}
        {cells.map((iso, i) => {
          if (!iso) return <div key={`pad-${i}`} aria-hidden />;
          const state = dayState(iso, byDate, today);
          const rec = byDate.get(iso);
          const isSel = selected === iso;
          const isToday = iso === today;
          const selectable = admin || state === 'available';
          const day = Number(iso.slice(8));

          const tone = isSel
            ? 'bg-gold text-ink ring-2 ring-gold ring-offset-2 ' + (dark ? 'ring-offset-ink' : 'ring-offset-ivory')
            : state === 'available'
              ? 'bg-cal-available/10 text-cal-available border border-cal-available/40 hover:bg-cal-available hover:text-white'
              : state === 'booked'
                ? 'bg-cal-booked/90 text-white'
                : dark
                  ? 'bg-ivory/5 text-ivory/30'
                  : 'bg-ink/5 text-ink/30';

          const title = `${formatLong(iso)} — ${stateLabel[state]}${admin && rec ? ` · ${rec.service}${rec.clientName ? ` · ${rec.clientName}` : ''}` : rec && state === 'booked' ? ` (${rec.service})` : ''}`;

          return (
            <button
              key={iso}
              type="button"
              role="gridcell"
              aria-selected={isSel}
              aria-disabled={!selectable}
              aria-label={title}
              title={title}
              disabled={!selectable}
              onClick={() => selectable && onSelect(iso)}
              className={`relative flex aspect-square flex-col items-center justify-center rounded-md text-sm font-medium transition-all duration-200 sm:rounded-lg sm:text-base ${tone} ${
                selectable ? 'cursor-pointer' : 'cursor-not-allowed'
              } ${admin && state === 'past' ? 'hover:bg-ink/10' : ''}`}
            >
              <span className={state === 'past' && !admin ? 'line-through decoration-1' : ''}>{day}</span>
              {isToday && <span className={`absolute bottom-1 h-1 w-1 rounded-full ${isSel ? 'bg-ink' : 'bg-gold'}`} aria-hidden />}
              {admin && rec && state !== 'past' && (
                <span className="absolute inset-x-0.5 bottom-0.5 hidden truncate text-[8px] font-semibold uppercase leading-none tracking-wider opacity-80 md:block">{rec.service.split(' ')[0]}</span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
