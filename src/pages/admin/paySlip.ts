import type { BookingRecord, Payment } from '@/types';
import { site } from '@/config/site';
import { formatLong, formatShort } from '@/lib/date';
import { inr, money, receiptMessage, waLink } from '@/lib/payments';

const W = 1080;
const H = 1640;

/** Draws the payment slip as a PNG image (no libraries), so it can be shared on WhatsApp. */
export async function slipBlob(b: BookingRecord, p: Payment): Promise<Blob> {
  await document.fonts?.ready;
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const g = c.getContext('2d')!;
  const serif = '"Cormorant Garamond", Georgia, serif';
  const sans = 'Manrope, system-ui, sans-serif';
  const m = money(b);
  // Amounts after *this* payment (the slip is a snapshot of the receipt).
  const paidUpTo = (b.payments ?? []).filter((x) => x.createdAt <= p.createdAt).reduce((s, x) => s + x.amount, 0);
  const balanceAfter = Math.max(0, m.total - paidUpTo);

  // Background + header band
  g.fillStyle = '#fbf8f3';
  g.fillRect(0, 0, W, H);
  g.fillStyle = '#0f0e0c';
  g.fillRect(0, 0, W, 300);
  const grad = g.createLinearGradient(0, 296, W, 300);
  grad.addColorStop(0, '#8f6f3e');
  grad.addColorStop(0.5, '#d4b98a');
  grad.addColorStop(1, '#8f6f3e');
  g.fillStyle = grad;
  g.fillRect(0, 292, W, 8);

  g.fillStyle = '#f8f4ed';
  g.font = `500 64px ${serif}`;
  g.fillText('Nazir', 80, 140);
  g.fillStyle = '#d4b98a';
  g.fillText('.', 80 + g.measureText('Nazir').width, 140);
  g.fillStyle = 'rgba(248,244,237,0.6)';
  g.font = `600 18px ${sans}`;
  g.fillText('P H O T O G R A P H E R', 82, 178);
  g.font = `500 22px ${sans}`;
  g.fillText(site.contact.address, 82, 232);
  g.fillText(`${site.contact.phoneDisplay}  ·  ${site.contact.email}`, 82, 264);

  g.textAlign = 'right';
  g.fillStyle = '#d4b98a';
  g.font = `600 20px ${sans}`;
  g.fillText('PAYMENT RECEIPT', W - 80, 120);
  g.fillStyle = '#f8f4ed';
  g.font = `500 40px ${serif}`;
  g.fillText(p.receiptNo, W - 80, 170);
  g.fillStyle = 'rgba(248,244,237,0.6)';
  g.font = `500 22px ${sans}`;
  g.fillText(formatLong(p.date), W - 80, 210);
  g.textAlign = 'left';

  // Amount received
  g.fillStyle = '#6b665e';
  g.font = `600 20px ${sans}`;
  g.fillText('AMOUNT RECEIVED', 80, 390);
  g.fillStyle = '#0f0e0c';
  g.font = `500 110px ${serif}`;
  g.fillText(inr(p.amount), 76, 500);

  // PAID stamp
  g.save();
  g.translate(W - 210, 440);
  g.rotate(-0.18);
  g.strokeStyle = '#3f7d58';
  g.lineWidth = 5;
  g.beginPath();
  g.roundRect(-120, -50, 240, 100, 16);
  g.stroke();
  g.fillStyle = '#3f7d58';
  g.font = `800 52px ${sans}`;
  g.textAlign = 'center';
  g.fillText('PAID', 0, 18);
  g.restore();

  // Details table
  const rows: [string, string][] = [
    ['Received from', (b.clientName ?? '—').replace(/\s*\(demo\)/, '')],
    ['Phone', b.phone ?? '—'],
    ['Payment method', p.method],
    ['Reference / UTR', p.reference || '—'],
    ['Booking', `${b.service} · ${formatShort(b.date)}`],
    ['Venue', b.location ?? '—'],
  ];
  let y = 590;
  g.strokeStyle = 'rgba(15,14,12,0.1)';
  g.lineWidth = 2;
  rows.forEach(([k, v]) => {
    g.fillStyle = '#6b665e';
    g.font = `500 26px ${sans}`;
    g.fillText(k, 80, y);
    g.fillStyle = '#0f0e0c';
    g.font = `600 26px ${sans}`;
    g.textAlign = 'right';
    g.fillText(v.length > 38 ? v.slice(0, 37) + '…' : v, W - 80, y);
    g.textAlign = 'left';
    g.beginPath();
    g.moveTo(80, y + 28);
    g.lineTo(W - 80, y + 28);
    g.stroke();
    y += 76;
  });

  // Summary box
  y += 20;
  g.fillStyle = '#f1ebe0';
  g.beginPath();
  g.roundRect(80, y, W - 160, 250, 24);
  g.fill();
  const sum: [string, string, boolean?][] = [
    ['Package total', inr(m.total)],
    ['Total paid to date', inr(paidUpTo)],
    ['Balance due', balanceAfter > 0 ? inr(balanceAfter) : 'Nil — fully paid', true],
  ];
  sum.forEach(([k, v, strong], i) => {
    const yy = y + 70 + i * 70;
    g.fillStyle = strong ? '#0f0e0c' : '#4a4640';
    g.font = `${strong ? 700 : 500} ${strong ? 30 : 26}px ${sans}`;
    g.fillText(k, 120, yy);
    g.textAlign = 'right';
    g.fillStyle = strong ? (balanceAfter > 0 ? '#b3473e' : '#3f7d58') : '#0f0e0c';
    g.fillText(v, W - 120, yy);
    g.textAlign = 'left';
  });

  // Footer
  g.fillStyle = '#0f0e0c';
  g.font = `italic 500 44px ${serif}`;
  g.textAlign = 'center';
  g.fillText('Thank you for trusting us with your story.', W / 2, H - 190);
  g.fillStyle = '#6b665e';
  g.font = `500 21px ${sans}`;
  g.fillText(`Paid to ${site.payments.payeeName} · UPI ${site.payments.upiId} · ${site.payments.gstNote}`, W / 2, H - 130);
  g.fillStyle = '#a8a39b';
  g.font = `500 19px ${sans}`;
  g.fillText('Computer-generated receipt — no signature required. Demo data for the G-TECH website prototype.', W / 2, H - 90);
  g.textAlign = 'left';

  return new Promise((res) => c.toBlob((bl) => res(bl!), 'image/png'));
}

const fileName = (p: Payment) => `Receipt-${p.receiptNo}.png`;

export async function downloadSlip(b: BookingRecord, p: Payment) {
  const blob = await slipBlob(b, p);
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName(p);
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

/**
 * Shares the slip on WhatsApp.
 * Phones: opens the share sheet with the slip image + message (pick WhatsApp → the client).
 * Computers: downloads the slip and opens WhatsApp to the client with the message, ready to attach.
 * Returns which route was taken so the UI can explain it.
 */
export async function shareSlip(b: BookingRecord, p: Payment): Promise<'shared' | 'fallback' | 'cancelled'> {
  const text = receiptMessage(b, p);
  const blob = await slipBlob(b, p);
  const file = new File([blob], fileName(p), { type: 'image/png' });
  if (navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file], text, title: `Receipt ${p.receiptNo}` });
      return 'shared';
    } catch {
      return 'cancelled';
    }
  }
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName(p);
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
  window.open(waLink(b.phone, text), '_blank', 'noopener');
  return 'fallback';
}
