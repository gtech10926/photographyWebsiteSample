import { Lock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { plans } from '@/config/plans';
import type { PlanId } from '@/config/plans';
import { usePlan } from '@/hooks/PlanContext';
import { Button, buttonClass } from '@/components/ui/Button';

/** Shown when a page/feature isn't part of the currently selected package. */
export function PlanLocked({ feature, requires }: { feature: string; requires: PlanId }) {
  const { setPlan } = usePlan();
  const need = plans.find((p) => p.id === requires)!;
  return (
    <section className="flex min-h-screen items-center bg-ink text-ivory">
      <div className="container-x max-w-2xl py-20 text-center">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-full border border-gold/50 text-gold">
          <Lock className="h-6 w-6" />
        </span>
        <p className="eyebrow mt-8 text-gold-light">Not included in this package</p>
        <h1 className="mt-4 font-serif text-4xl font-light leading-tight sm:text-5xl">{feature}</h1>
        <p className="mt-4 text-[15px] text-ivory/60">
          This feature is part of{' '}
          <strong className="text-ivory">
            {need.code} · {need.name}
          </strong>
          .
        </p>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <Button variant="gold" size="lg" onClick={() => setPlan(requires)}>
            Preview in {need.short}
          </Button>
          <Link to="/packages" className={buttonClass('outline-light', 'lg')}>
            Compare packages
          </Link>
        </div>
        <Link to="/" className="mt-6 inline-block text-xs text-ivory/50 hover:text-ivory">
          ← Back to website
        </Link>
      </div>
    </section>
  );
}
