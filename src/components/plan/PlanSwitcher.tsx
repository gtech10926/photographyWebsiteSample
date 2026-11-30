import { Link } from 'react-router-dom';
import { plans } from '@/config/plans';
import type { PlanId } from '@/config/plans';
import { usePlan } from '@/hooks/PlanContext';

/** Thin demo bar above the navbar: shows which G-TECH package is previewed and lets you switch. */
export function PlanBar() {
  const { plan, setPlan } = usePlan();
  return (
    <div className="relative z-[60] bg-ink text-ivory/80">
      <div className="container-x flex h-9 items-center justify-between gap-3 text-[10px] font-medium uppercase tracking-[0.16em]">
        <span className="min-w-0 truncate">
          <span className="mr-2 rounded-sm bg-gold px-1.5 py-0.5 text-[9px] font-bold text-ink">Demo</span>
          <span className="hidden sm:inline">
            Previewing {plan.code}: {plan.name}
          </span>
        </span>
        <div className="flex items-center gap-3">
          <span className="hidden whitespace-nowrap text-ivory/50 xl:inline">Switch package:</span>
          <div role="radiogroup" aria-label="Demo package" className="hidden rounded-sm bg-ivory/10 p-0.5 md:flex">
            {plans.map((p) => (
              <button
                key={p.id}
                type="button"
                role="radio"
                aria-checked={plan.id === p.id}
                onClick={() => setPlan(p.id)}
                title={p.name}
                className={`whitespace-nowrap px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] transition ${
                  plan.id === p.id ? 'bg-gold text-ink' : 'text-ivory/60 hover:text-ivory'
                }`}
              >
                {p.short}
              </button>
            ))}
          </div>
          <label className="md:hidden">
            <span className="sr-only">Demo package</span>
            <select
              value={plan.id}
              onChange={(e) => setPlan(e.target.value as PlanId)}
              className="rounded-sm bg-gold px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.1em] text-ink"
            >
              {plans.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.short}
                </option>
              ))}
            </select>
          </label>
          {plan.flags.admin && (
            <Link to="/demo-admin" className="hidden shrink-0 text-ivory/70 hover:text-ivory lg:inline">
              Admin
            </Link>
          )}
          <Link to="/packages" className="shrink-0 text-gold-light hover:text-ivory">
            Packages →
          </Link>
        </div>
      </div>
    </div>
  );
}
