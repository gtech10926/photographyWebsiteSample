import { useMemo, useState } from 'react';
import { Clock, MapPin } from 'lucide-react';
import { eventTypes } from '@/data/form';
import { formatINR, services } from '@/data/services';
import { useBooking } from '@/hooks/BookingContext';
import { indexByDate, useBookings } from '@/lib/store';
import { formatLong, fromISO } from '@/lib/date';
import { Calendar, CalendarLegend } from '@/components/calendar/Calendar';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SelectField } from '@/components/ui/Field';
import { Reveal } from '@/components/ui/Reveal';
import { DemoNote } from '@/components/ui/DemoNote';
import { BookingForm } from './BookingForm';
import type { EventType } from '@/types';
import { usePlan } from '@/hooks/PlanContext';

export function Availability() {
  const { service, setService, selectedDate, setSelectedDate } = useBooking();
  const bookings = useBookings();
  const byDate = useMemo(() => indexByDate(bookings), [bookings]);
  // Open on the month a week from today, so late in a month visitors land on useful dates.
  const [view, setView] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 7);
    return { year: d.getFullYear(), month: d.getMonth() };
  });

  const pkg = services.find((s) => s.eventType === service);
  const live = usePlan().has('booking') === 'full';

  const selectDate = (iso: string | null) => {
    setSelectedDate(iso);
    if (iso) {
      const d = fromISO(iso);
      setView({ year: d.getFullYear(), month: d.getMonth() });
    }
  };

  // Professional package: booking enquiry form only (no live calendar).
  if (!live)
    return (
      <section id="availability" className="section-y relative bg-ivory" aria-labelledby="availability-title">
        <div className="container-x">
          <SectionHeading id="availability-title" eyebrow="Booking Enquiry" title={<>Tell us about your <em className="text-gold-dark">celebration</em>.</>} intro="Share your date, venue and the kind of coverage you’re dreaming of — we’ll reply with availability and a tailored quote." />
          <Reveal delay={120} className="mx-auto mt-14 max-w-4xl lg:mt-20">
            <div className="border border-ink/10 bg-white p-5 sm:p-10 lg:p-12">
              <BookingForm selectedDate={selectedDate} onDateChange={setSelectedDate} eventType={service} onEventTypeChange={setService} />
            </div>
          </Reveal>
          <DemoNote className="mt-8">Front-end demonstration: submitting an enquiry stores it in your browser only and does not contact a real booking service.</DemoNote>
        </div>
      </section>
    );

  return (
    <section id="availability" className="section-y relative bg-ivory" aria-labelledby="availability-title">
      <div className="container-x">
        <SectionHeading id="availability-title" eyebrow="Availability & Booking" title={<>Find your <em className="text-gold-dark">perfect</em> date.</>} intro="Choose your service, browse the calendar and select an available date. We take on a limited number of celebrations each month to give every story our full attention." />

        <div className="mt-14 grid grid-cols-1 gap-10 lg:mt-20 lg:grid-cols-12 lg:gap-12">
          {/* Calendar panel */}
          <Reveal className="lg:col-span-5">
            <div className="bg-white p-5 shadow-[0_30px_80px_-40px_rgba(15,14,12,0.35)] sm:p-8 lg:sticky lg:top-24">
              <SelectField label="1 · Select a photography service" value={service} onChange={(e) => setService(e.target.value as EventType)}>
                {eventTypes.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </SelectField>
              {pkg && (
                <p className="mt-3 text-xs text-ink-muted">
                  {pkg.title} · from <span className="font-semibold text-gold-dark">{formatINR(pkg.priceFrom)}</span> <span className="opacity-70">(demo price)</span>
                </p>
              )}

              <p className="mb-4 mt-8 text-[10px] font-semibold uppercase tracking-[0.22em] text-ink-muted">2 · Choose an available date</p>
              <Calendar year={view.year} month={view.month} onMonthChange={(y, m) => setView({ year: y, month: m })} byDate={byDate} selected={selectedDate} onSelect={selectDate} />

              <div className="mt-6 border-t border-ink/10 pt-5">
                <CalendarLegend />
              </div>

              {selectedDate && (
                <div className="mt-6 animate-fadeIn bg-gold/10 p-4 text-sm">
                  <p className="font-serif text-lg">{formatLong(selectedDate)}</p>
                  <p className="mt-1 text-ink-muted">Available for {service.toLowerCase()} — complete the form to send a demo enquiry.</p>
                </div>
              )}

              <ul className="mt-6 space-y-2 text-xs text-ink-muted">
                <li className="flex items-center gap-2"><Clock className="h-3.5 w-3.5 text-gold-dark" /> One celebration per day, so your story gets our full focus.</li>
                <li className="flex items-center gap-2"><MapPin className="h-3.5 w-3.5 text-gold-dark" /> Based in Chandigarh · available for travel across India.</li>
              </ul>
            </div>
          </Reveal>

          {/* Form */}
          <Reveal delay={120} className="lg:col-span-7">
            <div className="border border-ink/10 p-5 sm:p-10 lg:p-12">
              <p className="eyebrow mb-2 text-gold-dark">3 · Send your enquiry</p>
              <h3 className="mb-10 font-serif text-3xl font-light sm:text-4xl">Tell us about your celebration</h3>
              <BookingForm selectedDate={selectedDate} onDateChange={selectDate} eventType={service} onEventTypeChange={setService} />
            </div>
          </Reveal>
        </div>

        <DemoNote className="mt-8">
          Front-end demonstration: availability is generated from sample data and stored in your browser. Submitting an enquiry does not reserve a date or contact a real booking service.
        </DemoNote>
      </div>
    </section>
  );
}
