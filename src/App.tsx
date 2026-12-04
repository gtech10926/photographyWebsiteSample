import { lazy, Suspense, useEffect, useRef } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Home from '@/pages/Home';
import { PlanProvider, usePlan } from '@/hooks/PlanContext';
import { PlanLocked } from '@/components/plan/PlanLocked';

// The demo admin is split into its own chunk — visitors never download it.
const DemoAdmin = lazy(() => import('@/pages/admin/DemoAdmin'));
const PackagesPage = lazy(() => import('@/pages/PackagesPage'));
const Receipt = lazy(() => import('@/pages/admin/Receipt'));

/** The admin is a Business Pro feature; other packages see an upgrade screen. */
function AdminRoute() {
  const { has } = usePlan();
  return has('admin') ? <DemoAdmin /> : <PlanLocked feature="Admin dashboard, bookings & enquiries" requires="business" />;
}

function ReceiptRoute() {
  const { has } = usePlan();
  return has('admin') ? <Receipt /> : <PlanLocked feature="Payments & receipts" requires="business" />;
}

/** Removes any #section from the address bar without reloading or adding history. */
const clearHash = () => {
  if (window.location.hash) window.history.replaceState(window.history.state, '', window.location.pathname + window.location.search);
};

function ScrollManager() {
  const { pathname, hash } = useLocation();
  const firstLoad = useRef(true);

  // Every fresh visit or reload starts at the top: stop the browser restoring an
  // old scroll position, and ignore a stale #section saved in the phone's history.
  useEffect(() => {
    if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual';
  }, []);

  useEffect(() => {
    if (firstLoad.current) {
      firstLoad.current = false;
      clearHash();
      window.scrollTo(0, 0);
      return;
    }
    // Read the live address bar (the router's copy may still hold a hash we already cleared).
    const id = window.location.hash.slice(1);
    if (!id) {
      window.scrollTo(0, 0);
      return;
    }
    // In-app link to a section on another page (e.g. admin → /#availability):
    // wait for the page to render, scroll there, then tidy the URL.
    const t = setTimeout(() => {
      document.getElementById(id)?.scrollIntoView();
      clearHash();
    }, 60);
    return () => clearTimeout(t);
  }, [pathname, hash]);

  // Menu and button links (href="#about" etc.) scroll smoothly but never write the
  // section into the URL, so a saved or shared link always opens on Home.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.('a[href^="#"]');
      const id = a?.getAttribute('href')?.slice(1);
      if (!id) return;
      const target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      // Let the mobile menu close (and unlock scrolling) before moving.
      setTimeout(() => {
        if (id === 'home') window.scrollTo({ top: 0, behavior: 'smooth' });
        else target.scrollIntoView({ behavior: 'smooth' });
      }, 30);
      clearHash();
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  return null;
}

export default function App() {
  return (
    <PlanProvider>
      <ScrollManager />
      <Suspense fallback={<div className="grid min-h-screen place-items-center bg-ivory font-serif text-2xl italic text-ink-muted">Loading…</div>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/demo-admin" element={<AdminRoute />} />
          <Route path="/demo-admin/receipt/:bookingId/:paymentId" element={<ReceiptRoute />} />
          <Route path="/packages" element={<PackagesPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </PlanProvider>
  );
}
