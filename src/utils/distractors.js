import { frac, eq, isProbability } from './fraction.js';

export const MISCONCEPTION_HINTS = {
  added_not_multiplied: 'Independent events happen together: multiply along the branches instead of adding!',
  forgot_overlap: 'These events can happen together! Did you subtract the overlap?',
  with_replacement: 'Without replacement, the first item is NOT put back, so the total goes down by 1!',
  reduced_numerator_only: 'Remember: both the favourable count and the total count change when drawing without replacement.',
  only_one_order: 'There are two orders that give one of each (AB and BA). Count both branches!',
  ratio_not_prob: 'Careful! Probability compares favourable outcomes to the TOTAL number of outcomes, not the other part.',
  complement_error: 'Check your subtraction from 1 carefully: P(A) + P(not A) must equal 1.',
  equal_sums: 'Not all sums of two dice are equally likely! Some sums can be made in more ways than others.',
  forgot_complement: 'Check the question wording: did it ask for neither, at least one, or both?',
  one_branch_only: 'You need to combine BOTH stages of the experiment, not just the first probability.',
  wrong_total: 'Check the denominator — is it the row total, column total, or grand total?',
};

export function buildDistractors({ rng, correct, misconceptions = [], count = 3 }) {
  const opts = [];
  for (const m of rng.shuffle(misconceptions)) {
    try {
      const v = m.value();
      if (isProbability(v) && !eq(v, correct) && !opts.some((o) => eq(o, v))) {
        opts.push({ ...v, misconception: m.id });
      }
    } catch (e) {}
    if (opts.length === count) break;
  }

  let k = 1;
  let guard = 0;
  while (opts.length < count && guard < 40) {
    guard++;
    const delta = k % 2 ? Math.ceil(k / 2) : -Math.ceil(k / 2);
    const den = Math.max(2, correct.d);
    const num = Math.max(0, Math.min(den, correct.n + delta));
    const v = frac(num, den);
    if (isProbability(v) && !eq(v, correct) && !opts.some((o) => eq(o, v))) {
      opts.push(v);
    }
    k++;
  }

  return rng.shuffle([{ ...correct, isCorrect: true }, ...opts]);
}

