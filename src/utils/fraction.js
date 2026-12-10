/**
 * Exact integer fraction arithmetic for Grade 8 Probability.
 * All probabilities are stored as reduced { n, d } objects with d > 0.
 */

export const gcd = (a, b) => (b === 0 ? Math.abs(a) : gcd(b, a % b));

export function frac(n, d = 1) {
  if (d === 0) throw new Error('Zero denominator');
  if (d < 0) {
    n = -n;
    d = -d;
  }
  const g = gcd(n, d) || 1;
  return { n: n / g, d: d / g };
}

export const add = (a, b) => frac(a.n * b.d + b.n * a.d, a.d * b.d);
export const sub = (a, b) => frac(a.n * b.d - b.n * a.d, a.d * b.d);
export const mul = (a, b) => frac(a.n * b.n, a.d * b.d);
export const eq = (a, b) => a.n * b.d === b.n * a.d;
export const ONE = frac(1, 1);
export const ZERO = frac(0, 1);
export const complement = (p) => sub(ONE, p);
export const isProbability = (p) => p && p.d > 0 && p.n >= 0 && p.n <= p.d;

export const toDecimal = (p) => p.n / p.d;
export const toPercent = (p) => (p.n / p.d) * 100;

export function format(p, mode = 'fraction') {
  if (!p || typeof p.n !== 'number' || typeof p.d !== 'number') return String(p ?? '');
  if (mode === 'decimal') return String(+toDecimal(p).toFixed(3));
  if (mode === 'percent') return `${+toPercent(p).toFixed(1)}%`;
  return p.d === 1 ? String(p.n) : `${p.n}/${p.d}`;
}

