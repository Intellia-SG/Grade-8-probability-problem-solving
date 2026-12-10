import { frac, add, format } from '../utils/fraction.js';
import { pAndIndependent, pAtLeastOne, pExactlyOne } from '../utils/probabilityMath.js';
import { NAMES, EVENT_PAIRS } from '../data/contexts.js';
import { buildDistractors } from '../utils/distractors.js';

const NICE = [
  frac(1, 2), frac(1, 3), frac(2, 3), frac(1, 4), frac(3, 4),
  frac(2, 5), frac(3, 5), frac(4, 5), frac(1, 6), frac(5, 6),
  frac(7, 10), frac(9, 10),
];

const capAtOne = (p) => (p.n > p.d ? frac(1, 1) : p);

export function treeIndependent({ rng, difficulty }) {
  const name = rng.pick(NAMES);
  const pair = rng.pick(EVENT_PAIRS);
  const pA = rng.pick(NICE);
  const pB = rng.pick(NICE);

  const variant =
    difficulty === 1
      ? 'both'
      : difficulty === 2
      ? rng.pick(['both', 'neither'])
      : rng.pick(['exactly_one', 'at_least_one']);

  const correct = {
    both: pAndIndependent(pA, pB),
    neither: pAndIndependent(frac(pA.d - pA.n, pA.d), frac(pB.d - pB.n, pB.d)),
    exactly_one: pExactlyOne(pA, pB),
    at_least_one: pAtLeastOne(pA, pB),
  }[variant];

  const wording = {
    both: 'both happen',
    neither: 'neither happens',
    exactly_one: 'exactly one of them happens',
    at_least_one: 'at least one of them happens',
  }[variant];

  const questionText =
    `In ${pair.city}, the probability that ${name}'s ${pair.a} is ${format(pA)}. ` +
    `The probability that ${pair.b} is ${format(pB)}. The events are independent. ` +
    `What is the probability that ${wording}?`;

  return {
    type: 'tree_independent',
    difficulty,
    answerKind: 'probability',
    format: rng.pick(['mcq', 'fraction_pad']),
    questionText,
    visual: {
      kind: 'tree',
      stages: [
        { label: pair.a, p: pA },
        { label: pair.b, p: pB },
      ],
      highlight: variant,
    },
    correct,
    options: buildDistractors({
      rng,
      correct,
      misconceptions: [
        { id: 'added_not_multiplied', value: () => capAtOne(add(pA, pB)) },
        { id: 'forgot_complement', value: () => pAndIndependent(pA, pB) },
        { id: 'one_branch_only', value: () => pA },
      ],
    }),
    hint1: 'Independent events: multiply along each matching branch of the tree.',
    hint2: 'Highlight the branches that match the event, multiply along each, then add the matching branches.',
    explanation: `Multiply probabilities along each matching branch. For "${wording}", the result is ${format(correct)}.`,
    characterName: name,
    city: pair.city,
    signature: `tree|${variant}|${pA.n}/${pA.d}|${pB.n}/${pB.d}|${pair.id}`,
  };
}

