/** Builds an optimised Unsplash CDN URL (auto WebP/AVIF, resized, compressed). */
export function img(idOrUrl: string, width = 1200, opts: { h?: number; q?: number } = {}) {
  if (/^https?:\/\//.test(idOrUrl) || idOrUrl.startsWith('/')) return idOrUrl;
  const params = new URLSearchParams({
    auto: 'format',
    fit: 'crop',
    w: String(width),
    q: String(opts.q ?? 72),
  });
  if (opts.h) params.set('h', String(opts.h));
  return `https://images.unsplash.com/photo-${idOrUrl}?${params.toString()}`;
}

/** Responsive srcset for an Unsplash image. */
export function srcSet(idOrUrl: string, widths = [480, 800, 1200, 1600]) {
  if (/^https?:\/\//.test(idOrUrl) || idOrUrl.startsWith('/')) return undefined;
  return widths.map((w) => `${img(idOrUrl, w)} ${w}w`).join(', ');
}
