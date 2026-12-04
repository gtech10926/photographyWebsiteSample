import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Check, Download, FileText, IndianRupee, Phone, Send, Share2, Trash2, X } from 'lucide-react';
import type { BookingRecord, PaymentMethod } from '@/types';
import { site } from '@/config/site';
import { store } from '@/lib/store';
import { formatLong, formatShort, todayISO } from '@/lib/date';
import { inr, money, requestMessage, waLink, waNumber } from '@/lib/payments';
import { downloadSlip, shareSlip } from './paySlip';
import { PayStatusPill } from './PayStatusPill';

const methods: PaymentMethod[] = ['UPI / PhonePe', 'Cash', 'Bank transfer', 'Card', 'Other'];
const input = 'w-full rounded-xl border border-[#0f0e0c]/10 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-[#b8935a] focus:ring-2 focus:ring-[#b8935a]/20';
const label = 'mb-1.5 block text-xs font-semibold text-[#6b665e]';

/** Side panel to manage one booking's money: price, payment requests, recorded payments and slips. */
export function PaymentPanel({ booking: b, onClose, onToast }: { booking: BookingRecord; onClose: () => void; onToast: (m: string) => void }) {
  const m = money(b);
  const [total, setTotal] = useState(String(m.total));
  const [phone, setPhone] = useState(b.phone ?? '');
  const [reqAmt, setReqAmt] = useState(String(m.paid === 0 ? m.advanceDue || m.balance : m.balance));
  const [amt, setAmt] = useState(String(m.balance || ''));
  const [date, setDate] = useState(todayISO());
  const [method, setMethod] = useState<PaymentMethod>('UPI / PhonePe');
  const [ref, setRef] = useState('');
  const [err, setErr] = useState<string | null>(null);
  const [justAdded, setJustAdded] = useState<string | null>(null);
  const [confirmDel, setConfirmDel] = useState<string | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const hasPhone = waNumber(phone).length >= 10;
  const saveDetails = () => {
    const n = Number(total);
    if (!Number.isFinite(n) || n <= 0) return onToast('Enter a valid package price.');
    store.updateBooking(b.id, { amount: Math.round(n), phone: phone.trim() || undefined });
    onToast('Booking details saved.');
  };

  const record = (e: FormEvent) => {
    e.preventDefault();
    const n = Math.round(Number(amt));
    if (!n || n <= 0) return setErr('Enter the amount received.');
    if (method === 'UPI / PhonePe' && ref.trim().length < 6) return setErr('Add the UPI / UTR reference from PhonePe so the payment can be traced.');
    if (phone.trim() !== (b.phone ?? '')) store.updateBooking(b.id, { phone: phone.trim() || undefined });
    const p = store.addPayment(b.id, { amount: n, date, method, reference: ref.trim() || undefined });
    setJustAdded(p.id);
    setRef('');
    setErr(null);
    setAmt(String(Math.max(0, m.balance - n) || ''));
    onToast(`Payment recorded · receipt ${p.receiptNo}`);
  };

  const share = async (pid: string) => {
    const p = (b.payments ?? []).find((x) => x.id === pid);
    if (!p) return;
    const how = await shareSlip({ ...b, phone: phone || b.phone }, p);
    if (how === 'fallback') onToast('Slip downloaded — attach it in the WhatsApp chat that just opened.');
    if (how === 'shared') onToast('Slip shared.');
  };

  const payments = [...(b.payments ?? [])].sort((x, y) => y.createdAt.localeCompare(x.createdAt));
  const pct = m.total ? Math.min(100, (m.paid / m.total) * 100) : 0;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-[2px] animate-fadeIn" role="dialog" aria-modal="true" aria-label={`Payments for ${b.clientName}`} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <aside className="flex h-full w-full max-w-xl flex-col overflow-y-auto bg-[#f5f3ef] font-sans [&_h2]:font-sans [&_h3]:font-sans text-[#0f0e0c] shadow-2xl sm:rounded-l-3xl">
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-[#0f0e0c]/[0.06] bg-white px-6 py-5">
          <div className="min-w-0">
            <PayStatusPill status={m.status} />
            <h2 className="mt-2 truncate text-xl font-semibold">{b.clientName}</h2>
            <p className="text-sm text-[#6b665e]">
              {b.service} · {formatLong(b.date)}
              {b.location ? ` · ${b.location}` : ''}
            </p>
          </div>
          <button onClick={onClose} className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[#0f0e0c]/10 hover:bg-[#0f0e0c] hover:text-white" aria-label="Close">
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-5 p-5 sm:p-6">
          {/* Summary */}
          <section className="rounded-2xl bg-[#0f0e0c] p-5 text-white">
            <div className="grid grid-cols-3 gap-3 text-center">
              {[
                ['Package', inr(m.total)],
                ['Received', inr(m.paid)],
                ['Balance', inr(m.balance)],
              ].map(([k, v], i) => (
                <div key={k}>
                  <p className="text-[11px] uppercase tracking-[0.15em] text-white/50">{k}</p>
                  <p className={`mt-1 text-lg font-semibold tabular-nums sm:text-xl ${i === 2 && m.balance > 0 ? 'text-[#f0b8ae]' : i === 1 ? 'text-[#9ad7b4]' : ''}`}>{v}</p>
                </div>
              ))}
            </div>
            <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10">
              <div className="h-full rounded-full bg-gradient-to-r from-[#8f6f3e] to-[#d4b98a] transition-all duration-700" style={{ width: `${pct}%` }} />
            </div>
            <p className="mt-2 text-xs text-white/50">{Math.round(pct)}% paid{m.status === 'overdue' ? ' · shoot date has passed — balance overdue' : ''}</p>
          </section>

          {/* Price & phone */}
          <section className="rounded-2xl border border-[#0f0e0c]/[0.06] bg-white p-5">
            <h3 className="text-sm font-semibold">Booking details</h3>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label>
                <span className={label}>Package price (₹)</span>
                <input className={input} inputMode="numeric" value={total} onChange={(e) => setTotal(e.target.value.replace(/[^\d]/g, ''))} />
              </label>
              <label>
                <span className={label}>Client WhatsApp number</span>
                <input className={input} type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+91 98765 43210" />
              </label>
            </div>
            <button onClick={saveDetails} className="mt-4 rounded-xl border border-[#0f0e0c]/15 px-4 py-2 text-xs font-semibold transition hover:bg-[#0f0e0c] hover:text-white">
              Save details
            </button>
          </section>

          {/* Request payment */}
          {m.balance > 0 && (
            <section className="rounded-2xl border border-[#0f0e0c]/[0.06] bg-white p-5">
              <h3 className="flex items-center gap-2 text-sm font-semibold">
                <Send className="h-4 w-4 text-[#1f7a4d]" /> Request payment on WhatsApp
              </h3>
              <p className="mt-1 text-xs text-[#6b665e]">
                Sends your PhonePe number ({site.payments.phonePeNumber}), UPI ID ({site.payments.upiId}) and a tap-to-pay link.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {m.paid === 0 && m.advanceDue > 0 && (
                  <button onClick={() => setReqAmt(String(m.advanceDue))} className={`rounded-full border px-3 py-1.5 text-xs font-semibold ${reqAmt === String(m.advanceDue) ? 'border-[#0f0e0c] bg-[#0f0e0c] text-white' : 'border-[#0f0e0c]/15'}`}>
                    Advance {site.payments.advancePercent}% · {inr(m.advanceDue)}
                  </button>
                )}
                <button onClick={() => setReqAmt(String(m.balance))} className={`rounded-full border px-3 py-1.5 text-xs font-semibold ${reqAmt === String(m.balance) ? 'border-[#0f0e0c] bg-[#0f0e0c] text-white' : 'border-[#0f0e0c]/15'}`}>
                  Full balance · {inr(m.balance)}
                </button>
              </div>
              <div className="mt-3 flex gap-2">
                <div className="relative flex-1">
                  <IndianRupee className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6b665e]" />
                  <input className={`${input} pl-9`} inputMode="numeric" value={reqAmt} onChange={(e) => setReqAmt(e.target.value.replace(/[^\d]/g, ''))} aria-label="Amount to request" />
                </div>
                <a
                  href={hasPhone && Number(reqAmt) > 0 ? waLink(phone, requestMessage({ ...b, phone }, Number(reqAmt))) : undefined}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-disabled={!hasPhone}
                  className={`inline-flex items-center gap-2 rounded-xl px-4 text-sm font-semibold text-white ${hasPhone ? 'bg-[#1f7a4d] hover:bg-[#186640]' : 'pointer-events-none bg-[#1f7a4d]/40'}`}
                >
                  <Send className="h-4 w-4" /> Send
                </a>
              </div>
              {!hasPhone && <p className="mt-2 text-xs text-[#b3473e]">Add the client’s WhatsApp number above first.</p>}
            </section>
          )}

          {/* Record payment */}
          <section className="rounded-2xl border border-[#0f0e0c]/[0.06] bg-white p-5">
            <h3 className="flex items-center gap-2 text-sm font-semibold">
              <IndianRupee className="h-4 w-4 text-[#8f6f3e]" /> Record a payment received
            </h3>
            <p className="mt-1 text-xs text-[#6b665e]">After the client pays on PhonePe, check your PhonePe history and enter it here.</p>
            <form onSubmit={record} className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2" noValidate>
              <label>
                <span className={label}>Amount (₹)</span>
                <input className={input} inputMode="numeric" value={amt} onChange={(e) => { setAmt(e.target.value.replace(/[^\d]/g, '')); setErr(null); }} />
              </label>
              <label>
                <span className={label}>Date received</span>
                <input className={input} type="date" value={date} max={todayISO()} onChange={(e) => e.target.value && setDate(e.target.value)} />
              </label>
              <label>
                <span className={label}>Method</span>
                <select className={input} value={method} onChange={(e) => setMethod(e.target.value as PaymentMethod)}>
                  {methods.map((x) => (
                    <option key={x}>{x}</option>
                  ))}
                </select>
              </label>
              <label>
                <span className={label}>UPI / UTR reference {method === 'UPI / PhonePe' ? '*' : '(optional)'}</span>
                <input className={input} value={ref} onChange={(e) => { setRef(e.target.value); setErr(null); }} placeholder="e.g. 412345678901" />
              </label>
              {err && <p className="text-xs text-[#b3473e] sm:col-span-2">{err}</p>}
              <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0f0e0c] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#2a2622] sm:col-span-2">
                <Check className="h-4 w-4" /> Save payment & create receipt
              </button>
            </form>
          </section>

          {/* History */}
          <section className="rounded-2xl border border-[#0f0e0c]/[0.06] bg-white">
            <h3 className="px-5 pt-5 text-sm font-semibold">Payment history</h3>
            {payments.length === 0 ? (
              <p className="px-5 pb-5 pt-2 text-sm text-[#6b665e]">No payments recorded yet.</p>
            ) : (
              <ul className="mt-3 divide-y divide-[#0f0e0c]/[0.06]">
                {payments.map((p) => (
                  <li key={p.id} className={`px-5 py-4 transition-colors ${justAdded === p.id ? 'bg-emerald-50' : ''}`}>
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-base font-semibold tabular-nums">{inr(p.amount)}</p>
                        <p className="text-xs text-[#6b665e]">
                          {formatShort(p.date)} · {p.method}
                          {p.reference ? ` · Ref ${p.reference}` : ''}
                        </p>
                        <p className="mt-0.5 text-[11px] font-semibold text-[#8f6f3e]">{p.receiptNo}</p>
                      </div>
                      {confirmDel === p.id ? (
                        <span className="flex items-center gap-2 text-xs">
                          <button onClick={() => { store.deletePayment(b.id, p.id); setConfirmDel(null); onToast('Payment removed.'); }} className="rounded-lg bg-[#b3473e] px-2.5 py-1.5 font-semibold text-white">Delete</button>
                          <button onClick={() => setConfirmDel(null)} className="px-1.5 py-1.5 text-[#6b665e]">Keep</button>
                        </span>
                      ) : (
                        <button onClick={() => setConfirmDel(p.id)} className="grid h-8 w-8 place-items-center rounded-lg text-[#6b665e] hover:bg-[#b3473e]/10 hover:text-[#b3473e]" aria-label={`Delete payment ${p.receiptNo}`}>
                          <Trash2 className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <button onClick={() => share(p.id)} className="inline-flex items-center gap-1.5 rounded-lg bg-[#1f7a4d] px-3 py-2 text-xs font-semibold text-white hover:bg-[#186640]">
                        <Share2 className="h-3.5 w-3.5" /> Share slip on WhatsApp
                      </button>
                      <button onClick={() => downloadSlip(b, p)} className="inline-flex items-center gap-1.5 rounded-lg border border-[#0f0e0c]/15 px-3 py-2 text-xs font-semibold hover:bg-[#f5f3ef]">
                        <Download className="h-3.5 w-3.5" /> Download
                      </button>
                      <Link to={`/demo-admin/receipt/${b.id}/${p.id}`} target="_blank" className="inline-flex items-center gap-1.5 rounded-lg border border-[#0f0e0c]/15 px-3 py-2 text-xs font-semibold hover:bg-[#f5f3ef]">
                        <FileText className="h-3.5 w-3.5" /> View / print
                      </Link>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>

          {phone && (
            <a href={`tel:${phone.replace(/\s/g, '')}`} className="flex items-center justify-center gap-2 py-2 text-xs font-semibold text-[#6b665e] hover:text-[#0f0e0c]">
              <Phone className="h-3.5 w-3.5" /> Call {phone}
            </a>
          )}
        </div>
      </aside>
    </div>
  );
}
