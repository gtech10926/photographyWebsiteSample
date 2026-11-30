import { useEffect, useMemo, useState } from 'react';
import type { FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { CalendarCheck, CheckCircle2, RotateCcw } from 'lucide-react';
import type { EventType } from '@/types';
import { budgetOptions, eventTypes } from '@/data/form';
import { indexByDate, dayState, store, useBookings } from '@/lib/store';
import { formatLong, todayISO, fromISO, toISO } from '@/lib/date';
import { isEmail, isPhone } from '@/lib/validation';
import { SelectField, TextAreaField, TextField } from '@/components/ui/Field';
import { Button } from '@/components/ui/Button';
import { DemoNote } from '@/components/ui/DemoNote';
import { usePlan } from '@/hooks/PlanContext';

interface Props {
  /** booking = full enquiry with date/location/budget; contact = short general form */
  variant?: 'booking' | 'contact';
  selectedDate?: string | null;
  onDateChange?: (iso: string | null) => void;
  eventType?: EventType;
  onEventTypeChange?: (e: EventType) => void;
  dark?: boolean;
}

type Values = {
  fullName: string;
  phone: string;
  email: string;
  eventType: EventType | '';
  preferredDate: string;
  location: string;
  budget: string;
  message: string;
};

const empty: Values = { fullName: '', phone: '', email: '', eventType: '', preferredDate: '', location: '', budget: '', message: '' };

export function BookingForm({ variant = 'booking', selectedDate, onDateChange, eventType, onEventTypeChange, dark }: Props) {
  const isBooking = variant === 'booking';
  const { has } = usePlan();
  /** Business Pro checks the live calendar; Professional just takes a preferred date. */
  const live = has('booking') === 'full';
  const hasAdmin = has('admin');
  const bookings = useBookings();
  const byDate = useMemo(() => indexByDate(bookings), [bookings]);
  const [values, setValues] = useState<Values>({ ...empty, eventType: eventType ?? '' });
  const [errors, setErrors] = useState<Partial<Record<keyof Values, string>>>({});
  const [submitted, setSubmitted] = useState<Values | null>(null);
  const [submitting, setSubmitting] = useState(false);

  // Keep the form in sync with the calendar and service selection.
  useEffect(() => {
    if (selectedDate !== undefined) setValues((v) => ({ ...v, preferredDate: selectedDate ?? '' }));
  }, [selectedDate]);
  useEffect(() => {
    if (eventType) setValues((v) => ({ ...v, eventType }));
  }, [eventType]);

  const minDate = useMemo(() => {
    const d = fromISO(todayISO());
    d.setDate(d.getDate() + 1);
    return toISO(d);
  }, []);

  const validate = (v: Values) => {
    const e: Partial<Record<keyof Values, string>> = {};
    if (v.fullName.trim().length < 2) e.fullName = 'Please enter your full name.';
    if (!v.phone.trim()) e.phone = 'Please enter your phone number.';
    else if (!isPhone(v.phone)) e.phone = 'Enter a valid phone number, e.g. 98765 43210 or +91 98765 43210.';
    if (!v.email.trim()) e.email = 'Please enter your email address.';
    else if (!isEmail(v.email)) e.email = 'Enter a valid email address, e.g. name@example.com.';
    if (!v.eventType) e.eventType = 'Please choose an event type.';
    if (isBooking) {
      if (!v.preferredDate) e.preferredDate = live ? 'Please choose a preferred date from the calendar.' : 'Please choose a preferred date.';
      else {
        const s = dayState(v.preferredDate, byDate);
        if (s === 'past') e.preferredDate = 'Please choose a future date.';
        // Enquiry-only packages don't check the live calendar.
        else if (live && s === 'booked') e.preferredDate = 'Sorry — this date is already booked. Please choose another.';
        else if (live && s === 'unavailable') e.preferredDate = 'This date is unavailable. Please choose another.';
      }
      if (!v.location.trim()) e.location = 'Please tell us where the event will take place.';
      if (!v.budget) e.budget = 'Please select an estimated budget.';
    } else if (v.message.trim().length < 10) {
      e.message = 'Please write a short message (at least 10 characters).';
    }
    return e;
  };

  const set = <K extends keyof Values>(k: K, val: Values[K]) => {
    setValues((v) => ({ ...v, [k]: val }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
    if (k === 'preferredDate') {
      const iso = val as string;
      // Only mirror valid, available dates back onto the calendar.
      if (!iso) onDateChange?.(null);
      else if (/^\d{4}-\d{2}-\d{2}$/.test(iso) && (!live || dayState(iso, byDate) === 'available')) onDateChange?.(iso);
    }
    if (k === 'eventType' && val) onEventTypeChange?.(val as EventType);
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const errs = validate(values);
    setErrors(errs);
    const first = Object.keys(errs)[0];
    if (first) {
      document.querySelector<HTMLElement>(`[data-field="${variant}-${first}"] input, [data-field="${variant}-${first}"] select, [data-field="${variant}-${first}"] textarea`)?.focus();
      return;
    }
    setSubmitting(true);
    // Simulated latency so the interaction feels real — nothing leaves the browser.
    setTimeout(() => {
      store.addEnquiry({
        fullName: values.fullName.trim(),
        phone: values.phone.trim(),
        email: values.email.trim(),
        eventType: values.eventType as EventType,
        preferredDate: values.preferredDate,
        location: values.location.trim(),
        budget: values.budget,
        message: values.message.trim(),
        source: variant,
      });
      setSubmitted(values);
      setSubmitting(false);
    }, 700);
  };

  const reset = () => {
    setSubmitted(null);
    setValues({ ...empty, eventType: eventType ?? '' });
    setErrors({});
    onDateChange?.(null);
  };

  if (submitted) {
    return (
      <div className="animate-fadeUp py-6 text-center sm:py-10" role="status" aria-live="polite">
        <CheckCircle2 className="mx-auto h-14 w-14 text-gold" strokeWidth={1.2} />
        <h3 className="mt-6 font-serif text-4xl font-light">Thank you, {submitted.fullName.split(' ')[0]}.</h3>
        <p className={`mx-auto mt-4 max-w-md leading-relaxed ${dark ? 'text-ivory/70' : 'text-ink-muted'}`}>
          Your {isBooking ? 'booking enquiry' : 'message'} has been received in this demo{isBooking && submitted.preferredDate ? <> for <strong className={dark ? 'text-ivory' : 'text-ink'}>{formatLong(submitted.preferredDate)}</strong></> : null}.
        </p>
        {isBooking && (
          <dl className={`mx-auto mt-8 grid max-w-md grid-cols-2 gap-4 border-y py-6 text-left text-sm ${dark ? 'border-ivory/10' : 'border-ink/10'}`}>
            <div><dt className="text-[10px] uppercase tracking-[0.2em] opacity-60">Event</dt><dd className="mt-1 font-medium">{submitted.eventType}</dd></div>
            <div><dt className="text-[10px] uppercase tracking-[0.2em] opacity-60">Location</dt><dd className="mt-1 font-medium">{submitted.location}</dd></div>
            <div><dt className="text-[10px] uppercase tracking-[0.2em] opacity-60">Budget</dt><dd className="mt-1 font-medium">{submitted.budget}</dd></div>
            <div><dt className="text-[10px] uppercase tracking-[0.2em] opacity-60">Contact</dt><dd className="mt-1 truncate font-medium">{submitted.email}</dd></div>
          </dl>
        )}
        <DemoNote dark={dark} className="mx-auto mt-6 max-w-md text-left">
          Demo only: the enquiry is saved in this browser’s local storage. No email, WhatsApp message or booking confirmation has been sent, and the date has not been reserved.
        </DemoNote>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button variant={dark ? 'outline-light' : 'outline'} size="sm" onClick={reset}>
            <RotateCcw className="h-3.5 w-3.5" /> New Enquiry
          </Button>
          {hasAdmin && <Link to="/demo-admin" className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.18em] underline-offset-4 hover:underline ${dark ? 'text-gold-light' : 'text-gold-dark'}`}>
            View in Demo Admin
          </Link>}
        </div>
      </div>
    );
  }

  const f = (k: keyof Values) => ({ 'data-field': `${variant}-${k}` });

  return (
    <form onSubmit={onSubmit} noValidate className="grid grid-cols-1 gap-x-8 gap-y-7 sm:grid-cols-2" aria-label={isBooking ? 'Booking enquiry form' : 'Contact form'}>
      {isBooking && live && (
        <div className={`flex items-center gap-4 border px-5 py-4 sm:col-span-2 ${values.preferredDate ? 'border-gold/60 bg-gold/10' : dark ? 'border-ivory/15' : 'border-ink/10'}`} aria-live="polite">
          <CalendarCheck className={`h-6 w-6 shrink-0 ${values.preferredDate ? 'text-gold' : 'opacity-40'}`} strokeWidth={1.4} />
          <div className="min-w-0">
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] opacity-60">Selected date</p>
            <p className="truncate font-serif text-xl">{values.preferredDate ? formatLong(values.preferredDate) : 'Choose an available date on the calendar'}</p>
          </div>
        </div>
      )}
      <div {...f('fullName')}><TextField dark={dark} label="Full Name" required autoComplete="name" value={values.fullName} onChange={(e) => set('fullName', e.target.value)} error={errors.fullName} placeholder="Your name" /></div>
      <div {...f('phone')}><TextField dark={dark} label="Phone Number" required type="tel" inputMode="tel" autoComplete="tel" value={values.phone} onChange={(e) => set('phone', e.target.value)} error={errors.phone} placeholder="+91 98765 43210" /></div>
      <div {...f('email')}><TextField dark={dark} label="Email Address" required type="email" autoComplete="email" value={values.email} onChange={(e) => set('email', e.target.value)} error={errors.email} placeholder="name@example.com" /></div>
      <div {...f('eventType')}>
        <SelectField dark={dark} label="Event Type" required value={values.eventType} onChange={(e) => set('eventType', e.target.value as EventType)} error={errors.eventType}>
          <option value="" disabled>Select event type</option>
          {eventTypes.map((t) => <option key={t} value={t} className="text-ink">{t}</option>)}
        </SelectField>
      </div>
      {isBooking && (
        <>
          <div {...f('preferredDate')}><TextField dark={dark} label="Preferred Date" required type="date" min={minDate} value={values.preferredDate} onChange={(e) => set('preferredDate', e.target.value)} error={errors.preferredDate} hint={live ? 'Select on the calendar or pick here.' : 'We’ll confirm availability when we reply.'} /></div>
          <div {...f('location')}><TextField dark={dark} label="Event Location" required autoComplete="address-level2" value={values.location} onChange={(e) => set('location', e.target.value)} error={errors.location} placeholder="City / venue" /></div>
          <div {...f('budget')} className="sm:col-span-2">
            <SelectField dark={dark} label="Estimated Budget" required value={values.budget} onChange={(e) => set('budget', e.target.value)} error={errors.budget}>
              <option value="" disabled>Select a budget range</option>
              {budgetOptions.map((b) => <option key={b} value={b} className="text-ink">{b}</option>)}
            </SelectField>
          </div>
        </>
      )}
      <div {...f('message')} className="sm:col-span-2">
        <TextAreaField dark={dark} label={isBooking ? 'Additional Message' : 'Your Message'} required={!isBooking} value={values.message} onChange={(e) => set('message', e.target.value)} error={errors.message} placeholder={isBooking ? 'Tell us about your celebration, guest count, ideas…' : 'How can we help?'} />
      </div>
      <div className="flex flex-col gap-5 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <DemoNote dark={dark} className="max-w-sm">Demo form — submissions stay in your browser{hasAdmin ? ' and are visible in the demo admin' : ''}.</DemoNote>
        <Button type="submit" variant={dark ? 'gold' : 'primary'} size="lg" disabled={submitting} className="w-full sm:w-auto">
          {submitting ? 'Submitting…' : isBooking ? 'Submit Enquiry' : 'Send Message'}
        </Button>
      </div>
    </form>
  );
}
