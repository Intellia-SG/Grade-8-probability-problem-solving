import { frac, eq, gcd } from './fraction.js';

const gcdIs1 = (a, b) => gcd(a, b) === 1;

export function parseAnswer(raw) {
  if (raw == null) return null;
  const s = String(raw).trim().replace(/\s+/g, '');
  if (!s) return null;
  let m;
  if ((m = s.match(/^(\d+)\/(\d+)$/))) {
    const num = +m[1];
    const den = +m[2];
    if (den === 0) return null;
    if (num > den) return { kind: 'over_one', value: num / den };
    return { kind: 'fraction', value: frac(num, den), simplified: gcdIs1(num, den) };
  }
  if ((m = s.match(/^(\d*\.?\d+)%$/))) {
    const val = parseFloat(m[1]) / 100;
    if (val > 1) return { kind: 'over_one', value: val };
    return { kind: 'percent', num: val, simplified: true };
  }
  if ((m = s.match(/^(\d*\.?\d+)$/))) {
    const val = parseFloat(m[1]);
    return { kind: 'decimal', num: val, simplified: true };
  }
  return null;
}

export function isCorrectProbability(parsed, correct) {
  if (!parsed || parsed.kind === 'over_one') return false;
  if (parsed.kind === 'fraction') return eq(parsed.value, correct);
  const exact = correct.n / correct.d;
  const tol = 0.001; // handles 3 d.p. decimals & 1 d.p. percents
  return Math.abs(parsed.num - exact) <= tol;
}

export function isOverOne(parsed) {
  return Boolean(
    parsed &&
      (parsed.kind === 'over_one' || (parsed.kind === 'decimal' && parsed.num > 1))
  );
}

