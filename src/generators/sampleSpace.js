import { frac, format } from '../utils/fraction.js';
import { NAMES, CITIES, GRID_RULES } from '../data/contexts.js';
import { grid } from '../utils/probabilityMath.js';
import { buildDistractors } from '../utils/distractors.js';

export function sampleSpace({ rng, difficulty, world = 0 }) {
  const name = rng.pick(NAMES);
  const city = CITIES[world % CITIES.length] || rng.pick(CITIES);

  const ruleObj = rng.pick(GRID_RULES);
  const param = rng.pick(ruleObj.params);
  const cells = grid(6, 6);
  const targetCells = cells.filter(([i, j]) => ruleObj.test(i, j, param));
  const fav = targetCells.length;
  const correct = frac(fav, 36);

  const formatChoice = difficulty === 1 ? rng.pick(['mcq', 'grid_tap']) : rng.pick(['mcq', 'fraction_pad', 'grid_tap']);
  const rulePhrase = ruleObj.label(param);

  const templates = [
    `At the ${city} Dice Café, ${name} rolls two fair 6-sided dice. What is the probability that ${rulePhrase}?`,
    `${name} rolls a red dice and a blue dice together in ${city}. Find the probability that ${rulePhrase}.`,
    `Two fair 6-sided dice are rolled. What is P(${rulePhrase})?`,
  ];

  return {
    type: 'sample_space',
    difficulty,
    answerKind: 'probability',
    format: formatChoice,
    questionText:
      formatChoice === 'grid_tap'
        ? `Tap all outcomes in the 6×6 grid where ${rulePhrase}, then submit!`
        : rng.pick(templates),
    visual: {
      kind: 'grid',
      rows: 6,
      cols: 6,
      rule: rulePhrase,
      target: targetCells,
    },
    correct,
    targetCells,
    options: buildDistractors({
      rng,
      correct,
      misconceptions: [
        { id: 'equal_sums', value: () => frac(1, 11) },
        { id: 'one_branch_only', value: () => frac(fav, 12) },
        { id: 'complement_error', value: () => frac(36 - fav, 36) },
      ],
    }),
    hint1: 'There are 6 × 6 = 36 equally likely pairs in the sample space.',
    hint2: `Count every (row, col) pair where ${rulePhrase}, then divide by 36.`,
    explanation: `Out of 36 equally likely pairs, ${fav} pairs satisfy "${rulePhrase}". So P = ${fav}/36 = ${format(correct)}.`,
    characterName: name,
    city,
    signature: `grid|${ruleObj.id}|${param}|${formatChoice}`,
  };
}

