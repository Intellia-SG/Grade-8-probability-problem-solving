import { frac, complement, format } from '../utils/fraction.js';
import { NAMES, CITIES, COMPLEMENT_EVENTS } from '../data/contexts.js';
import { buildDistractors } from '../utils/distractors.js';

export function complementQ({ rng, difficulty, world = 0 }) {
  const name = rng.pick(NAMES);
  const city = CITIES[world % CITIES.length] || rng.pick(CITIES);
  const ev = rng.pick(COMPLEMENT_EVENTS);

  const den = difficulty === 1 ? rng.pick([4, 5, 8, 10]) : difficulty === 2 ? rng.pick([10, 12, 20, 25]) : rng.pick([20, 40, 50, 100]);
  const num = rng.int(1, den - 1);
  const pA = frac(num, den);
  const correct = complement(pA);

  const useDecimal = difficulty >= 2 && rng.chance(0.45);
  const pShown = useDecimal ? format(pA, 'decimal') : format(pA, 'fraction');

  const templates = [
    `In ${city}, the probability that ${ev.text} is ${pShown}. What is the probability that ${ev.notText}?`,
    `${name} calculates that P(${ev.text}) = ${pShown}. Using the complement rule, what is P(not)?`,
    `At the ${city} festival, the chance that ${ev.text} is ${pShown}. Find the probability that ${ev.notText}.`,
  ];

  // Common complement error: e.g., 1 - 0.62 = 0.48 (off by 0.1)
  const offByTenth = () => {
    const shifted = frac(Math.max(1, correct.n * 10 + (rng.chance(0.5) ? correct.d : -correct.d)), correct.d * 10);
    return shifted.n >= 0 && shifted.n <= shifted.d ? shifted : frac(1, den);
  };

  return {
    type: 'complement',
    difficulty,
    answerKind: 'probability',
    format: rng.pick(['mcq', 'fraction_pad']),
    questionText: rng.pick(templates),
    visual: { kind: 'scale', value: correct },
    correct,
    options: buildDistractors({
      rng,
      correct,
      misconceptions: [
        { id: 'complement_error', value: offByTenth },
        { id: 'forgot_complement', value: () => pA },
        { id: 'one_branch_only', value: () => frac(1, den) },
      ],
    }),
    hint1: 'An event and its complement always add up to 1.',
    hint2: `Subtract ${pShown} from 1: 1 − ${pShown}.`,
    explanation: `By the complement rule, P(not A) = 1 − P(A) = 1 − ${pShown} = ${format(correct)} (or ${format(correct, 'decimal')}).`,
    characterName: name,
    city,
    signature: `comp|${ev.id}|${pA.n}/${pA.d}|${useDecimal}`,
  };
}

