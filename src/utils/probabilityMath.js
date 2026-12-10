import { frac, add, sub, mul, complement } from './fraction.js';

export const pEvent = (favourable, total) => frac(favourable, total);
export const pOrExclusive = (a, b) => add(a, b);
export const pOrGeneral = (a, b, both) => sub(add(a, b), both);
export const pAndIndependent = (a, b) => mul(a, b);
export const pAtLeastOne = (a, b) => complement(mul(complement(a), complement(b)));
export const pExactlyOne = (a, b) =>
  add(mul(a, complement(b)), mul(complement(a), b));

// Two dice sample space (generalised m x n)
export function grid(m = 6, n = 6) {
  const cells = [];
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      cells.push([i, j]);
    }
  }
  return cells;
}

export const countWhere = (cells, pred) => cells.filter(pred).length;

// Without replacement, two draws from a bag { a: colour1 count, b: colour2 count }
export function drawTwo(a, b) {
  const t = a + b;
  return {
    bothA: frac(a * (a - 1), t * (t - 1)),
    bothB: frac(b * (b - 1), t * (t - 1)),
    oneEach: frac(2 * a * b, t * (t - 1)),
    atLeastOneB: frac(t * (t - 1) - a * (a - 1), t * (t - 1)),
    atLeastOneA: frac(t * (t - 1) - b * (b - 1), t * (t - 1)),
  };
}

