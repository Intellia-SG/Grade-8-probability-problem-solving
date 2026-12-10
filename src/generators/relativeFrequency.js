import { frac, format } from '../utils/fraction.js';
import { NAMES, CITIES } from '../data/contexts.js';
import { buildDistractors } from '../utils/distractors.js';

export function relativeFrequency({ rng, difficulty, world = 0 }) {
  const name = rng.pick(NAMES);
  const city = CITIES[world % CITIES.length] || rng.pick(CITIES);

  if (difficulty >= 2 && rng.chance(0.4)) {
    // True/False misconception check (Gambler's fallacy / small-sample fallacy)
    const isGamblers = rng.chance(0.5);
    const questionText = isGamblers
      ? `${name} rolls a fair 6-sided dice three times and gets a 6 every time. ${name} says: "A 6 is now LESS likely on the next roll." True or False?`
      : `${name} flips a fair coin 10 times and gets 8 heads. ${name} says: "This proves the coin is definitely biased." True or False?`;

    return {
      type: 'relative_frequency',
      difficulty,
      answerKind: 'boolean',
      format: 'true_false',
      questionText,
      visual: { kind: 'tally', trials: isGamblers ? 3 : 10, outcomes: isGamblers ? { '6s': 3, Other: 0 } : { Heads: 8, Tails: 2 } },
      correct: false,
      options: ['True', 'False'],
      hint1: isGamblers
        ? 'Dice have no memory! Each roll is independent.'
        : '10 trials is a very small sample — streaks happen naturally by chance.',
      hint2: isGamblers
        ? 'On a fair dice, P(6) is always 1/6 on every roll.'
        : 'You need a large number of trials (like 100 or 1,000) before concluding bias.',
      explanation: isGamblers
        ? 'False! Independent trials have no memory. P(6) stays 1/6 on every roll.'
        : 'False! 10 flips is too small a sample to prove bias. Relative frequency only settles down over many trials.',
      characterName: name,
      city,
      signature: `rel_tf|${isGamblers ? 'gambler' : 'small'}`,
    };
  }

  const trials = rng.pick(difficulty === 1 ? [20, 40, 50] : [60, 80, 100, 120, 200]);
  const hits = rng.int(Math.floor(trials * 0.2), Math.floor(trials * 0.75));
  const correct = frac(hits, trials);

  const eventLabel = rng.pick(['Heads', 'Gold', 'Even', 'Green']);

  return {
    type: 'relative_frequency',
    difficulty,
    answerKind: 'probability',
    format: rng.pick(['mcq', 'fraction_pad']),
    questionText: `At the ${city} Trial Lab, ${name} runs ${trials} trials and records "${eventLabel}" ${hits} times. What is the experimental probability (relative frequency) of "${eventLabel}"?`,
    visual: { kind: 'tally', trials, outcomes: { [eventLabel]: hits, Other: trials - hits } },
    correct,
    options: buildDistractors({
      rng,
      correct,
      misconceptions: [
        { id: 'ratio_not_prob', value: () => frac(hits, Math.max(1, trials - hits)) },
        { id: 'complement_error', value: () => frac(trials - hits, trials) },
      ],
    }),
    hint1: 'Experimental probability = number of times the event happened ÷ total number of trials.',
    hint2: `Divide ${hits} by ${trials}, and simplify the fraction.`,
    explanation: `Relative frequency = ${hits}/${trials} = ${format(correct)} (or ${format(correct, 'decimal')}).`,
    characterName: name,
    city,
    signature: `rel_freq|${trials}|${hits}|${eventLabel}`,
  };
}

