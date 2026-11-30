import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { defaultPlan, getPlan, plans } from '@/config/plans';
import type { Plan, PlanFeatures, PlanId } from '@/config/plans';

interface PlanCtx {
  plan: Plan;
  setPlan: (id: PlanId) => void;
  has: <K extends keyof PlanFeatures>(k: K) => PlanFeatures[K];
}

const Ctx = createContext<PlanCtx | null>(null);
const KEY = 'nazir-demo-plan';
const isPlan = (x: unknown): x is PlanId => plans.some((p) => p.id === x);

/** Active package. Set by `?plan=starter|professional|business` on any URL, the top-bar switcher, or /packages. */
export function PlanProvider({ children }: { children: ReactNode }) {
  const { search } = useLocation();
  const [id, setId] = useState<PlanId>(() => {
    const q = new URLSearchParams(window.location.search).get('plan');
    if (isPlan(q)) return q;
    try {
      const s = localStorage.getItem(KEY);
      if (isPlan(s)) return s;
    } catch {
      /* ignore */
    }
    return defaultPlan;
  });

  useEffect(() => {
    const q = new URLSearchParams(search).get('plan');
    if (isPlan(q)) setId(q);
  }, [search]);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, id);
    } catch {
      /* ignore */
    }
  }, [id]);

  const setPlan = useCallback((p: PlanId) => setId(p), []);
  const value = useMemo<PlanCtx>(() => {
    const plan = getPlan(id);
    return { plan, setPlan, has: (k) => plan.flags[k] };
  }, [id, setPlan]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function usePlan() {
  const c = useContext(Ctx);
  if (!c) throw new Error('usePlan must be used inside <PlanProvider>');
  return c;
}
