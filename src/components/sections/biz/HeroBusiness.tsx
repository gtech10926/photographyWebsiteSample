import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, CalendarCheck, Sparkles, Star } from 'lucide-react';
import { portfolio } from '@/data/portfolio';
import { testimonials } from '@/data/content';
import { img } from '@/lib/images';
import { dayState, indexByDate, useBookings } from '@/lib/store';
import { toISO, todayISO } from '@/lib/date';
import { LinkButton } from '@/components/ui/Button';

const slides = ['p1', 'p2', 'p13', 'p6', 'p18', 'p25', 'p7', 'p10', 'p20', 'p14'].map((id) => portfolio.find((p) => p.id === id)!);
const label = (c: string) => c.replace('-', ' ');

/** Open dates in the next 60 days, read from the same demo store the calendar uses. */
function useOpenDates() {
  const bookings = useBookings();
  return useMemo(() => {
    const byDate = indexByDate(bookings);
    const today = todayISO();
    const d = new Date();
    let open = 0;
    let next: string | null = null;
    for (let i = 1; i <= 60; i++) {
      d.setDate(d.getDate() + 1);
      const iso = toISO(d);
      if (dayState(iso, byDate, today) === 'available') {
        open++;
        next ??= iso;
      }
    }
    return { open, next: next ? new Date(next + 'T00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }) : '—' };
  }, [bookings]);
}

/**
 * A true 3D ring of photos. It spins on its own, can be dragged, and tilts toward the mouse.
 * A mirror reflection and a glowing orbit sit underneath.
 */
function Ring3D() {
  const n = slides.length;
  const scene = useRef<HTMLDivElement>(null);
  const [front, setFront] = useState(0);

  useEffect(() => {
    const el = scene.current;
    if (!el) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let angle = 0;
    let speed = still ? 0 : 9; // degrees per second
    let tiltX = 0;
    let tiltY = 0;
    let dragging = false;
    let lastX = 0;
    let last = performance.now();
    let frame = 0;
    let lastFront = -1;

    const loop = (t: number) => {
      const dt = Math.min(0.05, (t - last) / 1000);
      last = t;
      if (!dragging) angle -= speed * dt;
      el.style.transform = `rotateX(${-6 + tiltY}deg) rotateY(${angle + tiltX}deg)`;
      const f = ((Math.round(-angle / (360 / n)) % n) + n) % n;
      if (f !== lastFront) {
        lastFront = f;
        setFront(f);
      }
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);

    const onMove = (e: PointerEvent) => {
      if (dragging) {
        angle += (e.clientX - lastX) * 0.35;
        lastX = e.clientX;
        return;
      }
      tiltX = ((e.clientX / window.innerWidth) * 2 - 1) * 8;
      tiltY = ((e.clientY / window.innerHeight) * 2 - 1) * -6;
    };
    const stage = el.parentElement!;
    const onDown = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      stage.setPointerCapture(e.pointerId);
    };
    const onUp = () => {
      dragging = false;
    };
    const onEnter = () => (speed = still ? 0 : 3);
    const onLeave = () => (speed = still ? 0 : 9);
    window.addEventListener('pointermove', onMove);
    stage.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);
    stage.addEventListener('pointerenter', onEnter);
    stage.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', onMove);
      stage.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      stage.removeEventListener('pointerenter', onEnter);
      stage.removeEventListener('pointerleave', onLeave);
    };
  }, [n]);

  const current = slides[front];

  return (
    <div className="relative h-[440px] select-none sm:h-[560px]">
      {/* orbit pedestal */}
      <div className="pointer-events-none absolute left-1/2 top-[72%] h-[200px] w-[520px] -translate-x-1/2 -translate-y-1/2 [perspective:800px] sm:w-[680px]" aria-hidden>
        <div className="h-full w-full [transform:rotateX(72deg)]">
          <div className="h-full w-full animate-spinSlow rounded-full border border-gold/40 shadow-[0_0_60px_rgb(var(--gold)/0.35),inset_0_0_60px_rgb(var(--gold)/0.25)]">
            <span className="absolute -top-1.5 left-1/2 h-3 w-3 rounded-full bg-gold-light shadow-[0_0_20px_6px_rgb(var(--gold))]" />
          </div>
        </div>
      </div>

      <div
        className="absolute inset-0 cursor-grab touch-pan-y [perspective:1400px] active:cursor-grabbing"
        role="region"
        aria-roledescription="3D carousel"
        aria-label="Featured photographs — drag to spin"
      >
        <div ref={scene} className="absolute left-1/2 top-[44%] h-0 w-0 [transform-style:preserve-3d]">
          {slides.map((s, i) => (
            <figure
              key={s.id}
              className="absolute -left-[70px] -top-[95px] h-[190px] w-[140px] overflow-hidden rounded-2xl border border-white/15 bg-ink-soft shadow-[0_30px_60px_-15px_rgba(0,0,0,0.9)] [-webkit-box-reflect:below_8px_linear-gradient(transparent_55%,rgba(255,255,255,0.22))] [backface-visibility:hidden] sm:-left-[95px] sm:-top-[130px] sm:h-[260px] sm:w-[190px]"
              style={{ transform: `rotateY(${(360 / n) * i}deg) translateZ(var(--ring-r))` }}
            >
              <img src={img(s.image, 500)} alt={s.title} draggable={false} className="h-full w-full object-cover" />
              <span className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            </figure>
          ))}
        </div>
      </div>

      {/* caption of the photo facing you */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 text-center" aria-live="polite">
        <p key={current.id} className="animate-fadeUp">
          <span className="block text-[9px] font-bold uppercase tracking-[0.3em] text-gold-light">{label(current.category)}</span>
          <span className="mt-1 block font-serif text-2xl text-ivory">{current.title}</span>
        </p>
        <p className="mt-2 text-[10px] uppercase tracking-[0.25em] text-ivory/35">Drag to spin</p>
      </div>
    </div>
  );
}

export function HeroBusiness() {
  const { open, next } = useOpenDates();

  return (
    <section id="home" className="relative flex min-h-[100svh] items-center overflow-hidden bg-[#08080a] text-ivory" aria-label="Introduction">
      {/* Aurora + grid */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute -left-32 -top-32 h-[38rem] w-[38rem] animate-aurora rounded-full bg-gold/30 blur-[140px]" />
        <div className="absolute -right-40 top-1/3 h-[34rem] w-[34rem] animate-aurora rounded-full bg-[#1e4d4a]/50 blur-[140px] [animation-delay:-6s]" />
        <div className="absolute bottom-[-12rem] left-1/3 h-[30rem] w-[30rem] animate-aurora rounded-full bg-[#4a2a5e]/40 blur-[140px] [animation-delay:-12s]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      </div>

      <div className="container-x relative grid w-full grid-cols-1 items-center gap-14 pb-20 pt-32 lg:grid-cols-12 lg:gap-6 lg:pt-28">
        <div className="relative z-10 lg:col-span-6">
          <p className="inline-flex animate-fadeUp items-center gap-2.5 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.22em] text-ivory/80 backdrop-blur [animation-delay:100ms]">
            <span className="relative flex h-2 w-2" aria-hidden>
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Live calendar · Now booking 2027
          </p>
          <h1 className="mt-8 animate-fadeUp font-serif text-[3.3rem] font-light leading-[0.95] tracking-tight [animation-delay:250ms] sm:text-7xl xl:text-[6.5rem]">
            Luxury <em className="text-shimmer animate-shimmer">wedding</em>
            <br />
            stories, <span className="text-ivory/50">crafted</span>
            <br />
            to last forever.
          </h1>
          <p className="mt-8 max-w-lg animate-fadeUp text-base leading-relaxed text-ivory/65 [animation-delay:450ms] sm:text-lg">
            Premium photography and films for weddings, celebrations and brands — with instant online availability and booking.
          </p>
          <div className="mt-10 flex animate-fadeUp flex-wrap gap-4 [animation-delay:600ms]">
            <LinkButton href="#availability" variant="gold" size="lg" className="rounded-full shadow-[0_10px_40px_-10px_rgb(var(--gold))]">
              <CalendarCheck className="h-4 w-4" /> Check Live Availability
            </LinkButton>
            <LinkButton href="#portfolio" variant="outline-light" size="lg" className="rounded-full backdrop-blur">
              View Portfolio <ArrowRight className="h-4 w-4" />
            </LinkButton>
          </div>
          <div className="mt-12 flex animate-fadeUp items-center gap-4 [animation-delay:750ms]">
            <div className="flex -space-x-3">
              {testimonials.map((t) => (
                <img key={t.id} src={img(t.image, 120)} alt="" className="h-10 w-10 rounded-full border-2 border-[#08080a] object-cover" />
              ))}
            </div>
            <div>
              <p className="flex items-center gap-0.5 text-gold" aria-label="5 star rating">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-current" />
                ))}
              </p>
              <p className="mt-1 text-xs text-ivory/55">250+ happy couples · demo figures</p>
            </div>
          </div>
        </div>

        <div className="relative [--ring-r:230px] sm:[--ring-r:310px] lg:col-span-6">
          <div className="animate-fadeIn [animation-delay:300ms]">
            <Ring3D />
          </div>

          {/* Floating glass cards */}
          <div className="absolute -left-2 top-4 z-30 hidden animate-float rounded-2xl border border-white/10 bg-white/[0.07] p-4 shadow-2xl backdrop-blur-xl sm:block lg:-left-6">
            <p className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.22em] text-ivory/50">
              <CalendarCheck className="h-3.5 w-3.5 text-emerald-400" /> Next 60 days
            </p>
            <p className="mt-2 font-serif text-3xl">
              {open} <span className="text-base text-ivory/60">dates open</span>
            </p>
            <p className="mt-1 text-xs text-ivory/50">Next free: {next}</p>
          </div>
          <div className="absolute -right-1 bottom-16 z-30 hidden animate-float rounded-2xl border border-white/10 bg-white/[0.07] p-4 shadow-2xl backdrop-blur-xl [animation-delay:-3s] sm:block">
            <p className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.22em] text-ivory/50">
              <Sparkles className="h-3.5 w-3.5 text-gold" /> Delivered
            </p>
            <p className="mt-2 font-serif text-3xl">
              300<span className="text-gold">+</span> <span className="text-base text-ivory/60">events</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
