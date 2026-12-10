import { frac, format } from '../utils/fraction.js';
import { NAMES, CITIES } from '../data/contexts.js';

export function expectedFrequency({ rng, difficulty, world = 0 }) {
  const name = rng.pick(NAMES);
  const city = CITIES[world % CITIES.length] || rng.pick(CITIES);

  if (difficulty === 3 && rng.chance(0.4)) {
    // Fairness check (MCQ)
    const total = rng.pick([8, 10, 12]);
    const winSectors = rng.int(2, total - 2);
    const isFair = winSectors * 2 === total;
    const questionText = `At ${name}'s ${city} stall, a spinner has ${total} equal sections (${winSectors} gold, ${total - winSectors} indigo). Player A wins a point on gold; Player B wins a point on indigo. Is this game fair?`;

    return {
      type: 'expected_frequency',
      difficulty,
      answerKind: 'choice',
      format: 'mcq',
      questionText,
      visual: {
        kind: 'spinner',
        sectors: Array.from({ length: total }, (_, i) =>
          i < winSectors ? { colour: '#fbbf24', label: 'gold' } : { colour: '#6366f1', label: 'indigo' }
        ),
      },
      correct: isFair ? 'Yes, both players have equal probability (1/2)' : 'No, one colour has more sections than the other',
      options: rng.shuffle([
        'Yes, both players have equal probability (1/2)',
        'No, one colour has more sections than the other',
        'Yes, because spinners are always fair',
        'Impossible to tell without 1,000 spins',
      ]),
      hint1: 'A two-player game is fair when both players have the exact same probability of winning.',
      hint2: `Compare ${winSectors}/${total} for gold with ${total - winSectors}/${total} for indigo.`,
      explanation: isFair
        ? `Yes! Both gold and indigo have ${winSectors}/${total} = 1/2 probability.`
        : `No! Gold has ${winSectors}/${total} while indigo has ${total - winSectors}/${total}, so they are not equally likely.`,
      characterName: name,
      city,
      signature: `exp_fair|${total}|${winSectors}`,
    };
  }

  const pChoices = [
    frac(1, 2), frac(1, 4), frac(3, 4), frac(1, 5), frac(2, 5),
    frac(3, 5), frac(1, 6), frac(1, 8), frac(3, 8), frac(1, 10),
  ];
  const p = rng.pick(pChoices);
  const mult = rng.int(4, difficulty === 1 ? 15 : 40);
  const trials = p.d * mult;
  const expected = p.n * mult;

  const opts = rng.shuffle([
    String(expected),
    String(Math.max(1, expected + p.n * 2)),
    String(Math.max(1, expected - p.n)),
    String(Math.max(1, Math.round(trials / 2) === expected ? expected + 5 : Math.round(trials / 2))),
  ]);

  return {
    type: 'expected_frequency',
    difficulty,
    answerKind: 'count',
    format: rng.pick(['mcq', 'number_pad']),
    questionText: `In ${city}, the probability that ${name} wins a star token on each spin is ${format(p)}. If ${name} spins ${trials} times, how many star tokens are expected?`,
    visual: { kind: 'scale', value: p },
    correct: String(expected),
    options: opts,
    hint1: 'Expected frequency = number of trials × probability of the event.',
    hint2: `Multiply ${trials} × ${format(p)}.`,
    explanation: `Expected frequency = ${trials} × ${format(p)} = ${expected} star tokens.`,
    characterName: name,
    city,
    signature: `exp_cnt|${p.n}/${p.d}|${trials}`,
  };
}

