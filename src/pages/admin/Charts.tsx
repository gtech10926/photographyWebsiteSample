import { useState } from 'react';

/**
 * Small dependency-free SVG charts for the demo admin.
 * Colours come from a palette validated for colour-blind separation (see SERIES).
 */
export const SERIES = {
  gold: '#c08a4a',
  blue: '#257de0',
  aqua: '#00a888',
  violet: '#6a4ce2',
  other: '#a8a39b',
};

/* ── Vertical bar chart with hover tooltip ─────────────────────────── */
export function BarChart({
  data,
  color = SERIES.gold,
  format = (v: number) => String(v),
  height = 220,
  unit,
}: {
  data: { label: string; value: number; sub?: string }[];
  color?: string;
  format?: (v: number) => string;
  height?: number;
  unit?: string;
}) {
  const [hover, setHover] = useState<number | null>(null);
  const max = Math.max(1, ...data.map((d) => d.value));
  const step = Math.ceil(max / 4);
  const top = step * 4;
  const W = 600;
  const H = height;
  const padL = 32;
  const padB = 26;
  const plotW = W - padL;
  const plotH = H - padB - 8;
  const slot = plotW / data.length;
  const barW = Math.min(44, slot * 0.56);

  return (
    <div className="relative">
      <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label={`Bar chart${unit ? ` of ${unit}` : ''}`}>
        {[0, 1, 2, 3, 4].map((g) => {
          const y = 8 + plotH - (g / 4) * plotH;
          return (
            <g key={g}>
              <line x1={padL} x2={W} y1={y} y2={y} stroke="#0f0e0c" strokeOpacity={g === 0 ? 0.18 : 0.06} />
              <text x={padL - 8} y={y + 3.5} textAnchor="end" className="fill-[#6b665e] text-[10px]">
                {format(step * g)}
              </text>
            </g>
          );
        })}
        {data.map((d, i) => {
          const h = (d.value / top) * plotH;
          const x = padL + i * slot + (slot - barW) / 2;
          const y = 8 + plotH - h;
          const r = Math.min(4, h / 2);
          return (
            <g key={d.label} onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)}>
              {/* hit target larger than the bar */}
              <rect x={padL + i * slot} y={8} width={slot} height={plotH} fill="transparent" />
              {h > 0 && (
                <path
                  d={`M${x},${y + h} V${y + r} Q${x},${y} ${x + r},${y} H${x + barW - r} Q${x + barW},${y} ${x + barW},${y + r} V${y + h} Z`}
                  fill={color}
                  opacity={hover === null || hover === i ? 1 : 0.45}
                  className="transition-opacity"
                />
              )}
              <text x={x + barW / 2} y={H - 8} textAnchor="middle" className={`text-[10.5px] ${hover === i ? 'fill-[#0f0e0c] font-semibold' : 'fill-[#6b665e]'}`}>
                {d.label}
              </text>
            </g>
          );
        })}
      </svg>
      {hover !== null && (
        <div
          className="pointer-events-none absolute -translate-x-1/2 -translate-y-full rounded-lg bg-[#0f0e0c] px-3 py-2 text-xs text-white shadow-xl"
          style={{ left: `${((padL + hover * slot + slot / 2) / W) * 100}%`, top: `${((8 + plotH - (data[hover].value / top) * plotH) / H) * 100}%` }}
        >
          <p className="font-semibold">{data[hover].sub ?? data[hover].label}</p>
          <p className="mt-0.5 text-white/75">
            {format(data[hover].value)} {unit}
          </p>
        </div>
      )}
    </div>
  );
}

/* ── Donut with legend ─────────────────────────────────────────────── */
export function Donut({ data, centerLabel }: { data: { label: string; value: number; color: string }[]; centerLabel: string }) {
  const [hover, setHover] = useState<number | null>(null);
  const total = data.reduce((s, d) => s + d.value, 0) || 1;
  const R = 70;
  const r = 48;
  let a0 = -Math.PI / 2;
  const arcs = data.map((d) => {
    const a1 = a0 + (d.value / total) * Math.PI * 2;
    const large = a1 - a0 > Math.PI ? 1 : 0;
    const p = (rad: number, a: number) => `${90 + rad * Math.cos(a)},${90 + rad * Math.sin(a)}`;
    const path = `M${p(R, a0)} A${R},${R} 0 ${large} 1 ${p(R, a1)} L${p(r, a1)} A${r},${r} 0 ${large} 0 ${p(r, a0)} Z`;
    a0 = a1;
    return path;
  });
  const shown = hover === null ? null : data[hover];

  return (
    <div className="flex flex-col items-center gap-6 sm:flex-row lg:flex-col">
      <svg viewBox="0 0 180 180" className="h-44 w-44 shrink-0" role="img" aria-label="Bookings by service">
        {arcs.map((d, i) => (
          <path
            key={data[i].label}
            d={d}
            fill={data[i].color}
            stroke="#fff"
            strokeWidth={2}
            opacity={hover === null || hover === i ? 1 : 0.4}
            onMouseEnter={() => setHover(i)}
            onMouseLeave={() => setHover(null)}
            className="cursor-default transition-opacity"
          />
        ))}
        <text x="90" y="86" textAnchor="middle" className="fill-[#0f0e0c] text-[26px] font-semibold">
          {shown ? shown.value : total}
        </text>
        <text x="90" y="104" textAnchor="middle" className="fill-[#6b665e] text-[9px] uppercase tracking-[0.15em]">
          {shown ? shown.label : centerLabel}
        </text>
      </svg>
      <ul className="w-full space-y-2.5 text-sm">
        {data.map((d, i) => (
          <li key={d.label} className="flex items-center gap-3" onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)}>
            <span className="h-2.5 w-2.5 shrink-0 rounded-sm" style={{ background: d.color }} aria-hidden />
            <span className="flex-1 text-[#3b3631]">{d.label}</span>
            <span className="font-semibold tabular-nums">{d.value}</span>
            <span className="w-10 text-right text-xs tabular-nums text-[#6b665e]">{Math.round((d.value / total) * 100)}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ── Sparkline ─────────────────────────────────────────────────────── */
export function Sparkline({ values, color = SERIES.blue }: { values: number[]; color?: string }) {
  const W = 120;
  const H = 36;
  const max = Math.max(1, ...values);
  const pts = values.map((v, i) => [(i / Math.max(1, values.length - 1)) * W, H - 3 - (v / max) * (H - 8)]);
  const line = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
  const id = `spark-${color.slice(1)}`;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-9 w-28" aria-hidden>
      <defs>
        <linearGradient id={id} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={color} stopOpacity="0.25" />
          <stop offset="1" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={`${line} L${W},${H} L0,${H} Z`} fill={`url(#${id})`} />
      <path d={line} fill="none" stroke={color} strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
}
