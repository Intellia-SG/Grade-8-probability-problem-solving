import { frac, format } from '../utils/fraction.js';
import { NAMES, CITIES, SURVEY_THEMES } from '../data/contexts.js';
import { buildDistractors } from '../utils/distractors.js';

export function twoWayTable({ rng, difficulty, world = 0 }) {
  const name = rng.pick(NAMES);
  const city = CITIES[world % CITIES.length] || rng.pick(CITIES);
  const theme = rng.pick(SURVEY_THEMES);

  const maxCell = difficulty === 1 ? 12 : difficulty === 2 ? 20 : 35;
  const cells = [
    [rng.int(4, maxCell), rng.int(4, maxCell)],
    [rng.int(4, maxCell), rng.int(4, maxCell)],
  ];
  const rowTotals = [cells[0][0] + cells[0][1], cells[1][0] + cells[1][1]];
  const colTotals = [cells[0][0] + cells[1][0], cells[0][1] + cells[1][1]];
  const grandTotal = rowTotals[0] + rowTotals[1];

  const rIdx = rng.int(0, 1);
  const cIdx = rng.int(0, 1);
  const variant = difficulty === 1 ? 'cell' : rng.pick(['cell', 'row_total', 'col_total']);

  let fav = cells[rIdx][cIdx];
  let askPhrase = `chose ${theme.rowLabels[rIdx]} and ${theme.colLabels[cIdx]}`;
  let highlight = [rIdx, cIdx];

  if (variant === 'row_total') {
    fav = rowTotals[rIdx];
    askPhrase = `are in the ${theme.rowLabels[rIdx]} group`;
    highlight = null;
  } else if (variant === 'col_total') {
    fav = colTotals[cIdx];
    askPhrase = `are in the ${theme.colLabels[cIdx]} group`;
    highlight = null;
  }

  const correct = frac(fav, grandTotal);

  return {
    type: 'two_way_table',
    difficulty,
    answerKind: 'probability',
    format: rng.pick(['mcq', 'fraction_pad']),
    questionText: `${name} surveyed ${grandTotal} ${theme.unit} in ${city}. A ${theme.unit.slice(0, -1)} is chosen at random. What is the probability they ${askPhrase}?`,
    visual: {
      kind: 'table',
      rowLabels: theme.rowLabels,
      colLabels: theme.colLabels,
      cells,
      highlight,
    },
    correct,
    options: buildDistractors({
      rng,
      correct,
      misconceptions: [
        { id: 'wrong_total', value: () => frac(cells[rIdx][cIdx], rowTotals[rIdx]) },
        { id: 'complement_error', value: () => frac(grandTotal - fav, grandTotal) },
      ],
    }),
    hint1: 'Find the grand total of all entries in the table for your denominator.',
    hint2: `Favourable count = ${fav}, Grand total = ${grandTotal}.`,
    explanation: `From the two-way table, ${fav} out of ${grandTotal} ${theme.unit} match. So P = ${fav}/${grandTotal} = ${format(correct)}.`,
    characterName: name,
    city,
    signature: `twt|${theme.id}|${variant}|${cells.flat().join('-')}`,
  };
}

