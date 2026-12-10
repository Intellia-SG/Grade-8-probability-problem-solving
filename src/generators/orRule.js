import { frac, add, format } from '../utils/fraction.js';
import { pOrExclusive, pOrGeneral } from '../utils/probabilityMath.js';
import { NAMES, CITIES } from '../data/contexts.js';
import { buildDistractors } from '../utils/distractors.js';

export function orRule({ rng, difficulty, world = 0 }) {
  const name = rng.pick(NAMES);
  const city = CITIES[world % CITIES.length] || rng.pick(CITIES);

  if (difficulty === 1) {
    // Mutually exclusive: numbered cards 1..N
    const n = rng.pick([10, 12, 15, 20]);
    const low = rng.int(2, 4);
    const high = n - rng.int(2, 4);
    const favA = low;
    const favB = n - high;
    const pA = frac(favA, n);
    const pB = frac(favB, n);
    const correct = pOrExclusive(pA, pB);

    return {
      type: 'or_rule',
      difficulty,
      answerKind: 'probability',
      format: rng.pick(['mcq', 'fraction_pad']),
      questionText: `At the ${city} stall, ${name} draws a card numbered 1 to ${n}. What is the probability the number is ${low} or less, OR greater than ${high}?`,
      visual: { kind: 'scale', value: correct },
      correct,
      options: buildDistractors({
        rng,
        correct,
        misconceptions: [
          { id: 'one_branch_only', value: () => pA },
          { id: 'complement_error', value: () => frac(n - (favA + favB), n) },
        ],
      }),
      hint1: `These two events cannot happen at the same time (mutually exclusive). Just add their probabilities!`,
      hint2: `Count numbers ≤ ${low} (${favA}) plus numbers > ${high} (${favB}) out of ${n}.`,
      explanation: `There is no overlap: P = ${favA}/${n} + ${favB}/${n} = ${favA + favB}/${n} = ${format(correct)}.`,
      characterName: name,
      city,
      signature: `or_excl|${n}|${low}|${high}`,
    };
  }

  // Overlapping events: cards 1..N, multiple of d1 OR multiple of d2 (or even)
  const n = difficulty === 2 ? rng.pick([20, 24, 30]) : rng.pick([30, 40, 50, 60]);
  const [d1, d2] = rng.pick([
    [2, 5],
    [3, 5],
    [2, 3],
    [3, 4],
    [4, 5],
  ]);

  let cA = 0;
  let cB = 0;
  let cBoth = 0;
  for (let x = 1; x <= n; x++) {
    const isA = x % d1 === 0;
    const isB = x % d2 === 0;
    if (isA) cA++;
    if (isB) cB++;
    if (isA && isB) cBoth++;
  }

  const pA = frac(cA, n);
  const pB = frac(cB, n);
  const pBoth = frac(cBoth, n);
  const correct = pOrGeneral(pA, pB, pBoth);
  const noSubtract = add(pA, pB);

  return {
    type: 'or_rule',
    difficulty,
    answerKind: 'probability',
    format: rng.pick(['mcq', 'fraction_pad']),
    questionText: `${name} picks a random card numbered 1 to ${n} in ${city}. What is the probability it is a multiple of ${d1} OR a multiple of ${d2}?`,
    visual: {
      kind: 'venn',
      labels: [`Mult. of ${d1}`, `Mult. of ${d2}`],
      onlyA: cA - cBoth,
      onlyB: cB - cBoth,
      both: cBoth,
      neither: n - (cA + cB - cBoth),
      highlight: 'union',
    },
    correct,
    options: buildDistractors({
      rng,
      correct,
      misconceptions: [
        { id: 'forgot_overlap', value: () => (noSubtract.n <= noSubtract.d ? noSubtract : frac(n - 1, n)) },
        { id: 'one_branch_only', value: () => pA },
        { id: 'complement_error', value: () => frac(n - (cA + cB - cBoth), n) },
      ],
    }),
    hint1: `Some numbers are multiples of BOTH ${d1} and ${d2}! Remember to subtract the overlap.`,
    hint2: `P(A or B) = ${cA}/${n} + ${cB}/${n} − ${cBoth}/${n}.`,
    explanation: `Multiples of ${d1}: ${cA}. Multiples of ${d2}: ${cB}. Both (multiples of ${d1 * d2}): ${cBoth}. Total = ${cA} + ${cB} − ${cBoth} = ${cA + cB - cBoth} out of ${n}, so P = ${format(correct)}.`,
    characterName: name,
    city,
    signature: `or_ov|${n}|${d1}|${d2}`,
  };
}

