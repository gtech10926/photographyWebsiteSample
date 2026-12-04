import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Download, Printer, Share2 } from 'lucide-react';
import { useBookings } from '@/lib/store';
import { downloadSlip, shareSlip, slipBlob } from './paySlip';

/** Full-page payment slip: print / save as PDF, download, or share on WhatsApp. */
export default function Receipt() {
  const { bookingId, paymentId } = useParams();
  const bookings = useBookings();
  const b = bookings.find((x) => x.id === bookingId);
  const p = b?.payments?.find((x) => x.id === paymentId);
  const [src, setSrc] = useState<string | null>(null);
  const [note, setNote] = useState<string | null>(null);

  useEffect(() => {
    if (!b || !p) return;
    let url = '';
    slipBlob(b, p).then((blob) => {
      url = URL.createObjectURL(blob);
      setSrc(url);
    });
    document.title = `Receipt ${p.receiptNo}`;
    return () => {
      if (url) URL.revokeObjectURL(url);
    };
  }, [b, p]);

  if (!b || !p) {
    return (
      <div className="grid min-h-screen place-items-center bg-[#f5f3ef] p-6 text-center font-sans">
        <div>
          <p className="text-lg font-semibold">Receipt not found</p>
          <Link to="/demo-admin" className="mt-3 inline-block text-sm font-semibold text-[#8f6f3e] underline">Back to dashboard</Link>
        </div>
      </div>
    );
  }

  const btn = 'inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition';
  return (
    <div className="min-h-screen bg-[#e9e5de] font-sans text-[#0f0e0c] print:bg-white">
      <div className="sticky top-0 z-10 border-b border-black/5 bg-white/90 backdrop-blur print:hidden">
        <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-3 px-5 py-3">
          <Link to="/demo-admin" className="inline-flex items-center gap-2 text-sm font-semibold text-[#6b665e] hover:text-[#0f0e0c]">
            <ArrowLeft className="h-4 w-4" /> Dashboard
          </Link>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={async () => {
                const how = await shareSlip(b, p);
                if (how === 'fallback') setNote('Slip downloaded — attach it in the WhatsApp chat that just opened.');
              }}
              className={`${btn} bg-[#1f7a4d] text-white hover:bg-[#186640]`}
            >
              <Share2 className="h-4 w-4" /> Share on WhatsApp
            </button>
            <button onClick={() => downloadSlip(b, p)} className={`${btn} border border-black/10 bg-white hover:bg-[#f5f3ef]`}>
              <Download className="h-4 w-4" /> Image
            </button>
            <button onClick={() => window.print()} className={`${btn} bg-[#0f0e0c] text-white hover:bg-[#2a2622]`}>
              <Printer className="h-4 w-4" /> Print / PDF
            </button>
          </div>
        </div>
        {note && <p className="bg-emerald-50 px-5 py-2 text-center text-xs text-emerald-800">{note}</p>}
      </div>
      <div className="mx-auto max-w-3xl p-5 sm:p-10 print:max-w-none print:p-0">
        {src ? (
          <img src={src} alt={`Payment receipt ${p.receiptNo}`} className="mx-auto w-full max-w-[640px] rounded-2xl shadow-2xl print:max-w-full print:rounded-none print:shadow-none" />
        ) : (
          <p className="py-20 text-center text-sm text-[#6b665e]">Preparing receipt…</p>
        )}
      </div>
    </div>
  );
}
