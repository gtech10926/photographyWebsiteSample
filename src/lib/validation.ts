export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());

/** Accepts Indian (10-digit, starts 6–9) or international numbers (+ and 8–15 digits). */
export const isPhone = (v: string) => {
  const raw = v.trim();
  if (!/^[+\d][\d\s()-]*$/.test(raw)) return false;
  const digits = raw.replace(/\D/g, '');
  if (raw.startsWith('+')) return digits.length >= 8 && digits.length <= 15;
  if (digits.length === 10) return /^[6-9]/.test(digits);
  if (digits.length === 11 && digits.startsWith('0')) return /^0[6-9]/.test(digits);
  if (digits.length === 12 && digits.startsWith('91')) return /^91[6-9]/.test(digits);
  return false;
};
