import { frac, format } from '../utils/fraction.js';
import { NAMES, CITIES, BAG_OBJECTS, COLOURS } from '../data/contexts.js';
import { buildDistractors } from '../utils/distractors.js';

export function singleEvent({ rng, difficulty, world = 0 }) {
  const name = rng.pick(NAMES);
  const city = CITIES[world % CITIES.length] || rng.pick(CITIES);
  const obj = rng.pick(BAG_OBJECTS);
  const pickedCols = rng.shuffle(COLOURS).slice(0, 3);

  const maxCount = difficulty === 1 ? 5 : difficulty === 2 ? 8 : 12;
  const counts = {
    [pickedCols[0].name]: rng.int(1, maxCount),
    [pickedCols[1].name]: rng.int(1, maxCount),
    [pickedCols[2].name]: rng.int(1, maxCount),
  };
  const total = Object.values(counts).reduce((a, b) => a + b, 0);
  const target = pickedCols[0].name;
  const fav = counts[target];
  const correct = frac(fav, total);
  const other = total - fav;

  const isSpinner = difficulty === 1 && rng.chance(0.45);
  if (isSpinner) {
    const sectorsCount = rng.pick([4, 5, 6, 8, 10, 12]);
    const favSec = rng.int(1, sectorsCount - 1);
    const spCorrect = frac(favSec, sectorsCount);
    const c1 = pickedCols[0];
    const c2 = pickedCols[1];
    const sectors = Array.from({ length: sectorsCount }, (_, i) =>
      i < favSec ? { colour: c1.hex, label: c1.name } : { colour: c2.hex, label: c2.name }
    );
    const templates = [
      `At the ${city} festival stall, ${name} spins a fair ${sectorsCount}-section spinner. ${favSec} sections are ${c1.name} and ${sectorsCount - favSec} are ${c2.name}. What is P(${c1.name})?`,
      `${name} tests a ${sectorsCount}-part prize wheel in ${city} with ${favSec} ${c1.name} sections. What is the theoretical probability of landing on ${c1.name}?`,
    ];
    return {
      type: 'single_event',
      difficulty,
      answerKind: 'probability',
      format: rng.pick(['mcq', 'fraction_pad']),
      questionText: rng.pick(templates),
      visual: { kind: 'spinner', sectors },
      correct: spCorrect,
      options: buildDistractors({
        rng,
        correct: spCorrect,
        misconceptions: [
          { id: 'ratio_not_prob', value: () => frac(favSec, Math.max(1, sectorsCount - favSec)) },
          { id: 'complement_error', value: () => frac(sectorsCount - favSec, sectorsCount) },
          { id: 'one_branch_only', value: () => frac(1, sectorsCount) },
        ],
      }),
      hint1: `Count the ${c1.name} sections (${favSec}) and divide by the total sections (${sectorsCount}).`,
      hint2: `P(${c1.name}) = ${favSec}/${sectorsCount}. Remember to simplify if needed.`,
      explanation: `There are ${favSec} ${c1.name} sections out of ${sectorsCount} equal sections, so P(${c1.name}) = ${favSec}/${sectorsCount} = ${format(spCorrect)}.`,
      characterName: name,
      city,
      signature: `single_sp|${sectorsCount}|${favSec}|${c1.name}`,
    };
  }

  const templates = [
    `${name} has a bag with ${counts[pickedCols[0].name]} ${pickedCols[0].name}, ${counts[pickedCols[1].name]} ${pickedCols[1].name}, and ${counts[pickedCols[2].name]} ${pickedCols[2].name} ${obj}. ${name} picks one without looking. What is the probability it is ${target}?`,
    `At the ${city} stall, a jar holds ${counts[pickedCols[0].name]} ${pickedCols[0].name}, ${counts[pickedCols[1].name]} ${pickedCols[1].name}, and ${counts[pickedCols[2].name]} ${pickedCols[2].name} ${obj}. If one is drawn at random, find P(${target}).`,
    `In ${city}, ${name} puts ${counts[pickedCols[0].name]} ${pickedCols[0].name}, ${counts[pickedCols[1].name]} ${pickedCols[1].name}, and ${counts[pickedCols[2].name]} ${pickedCols[2].name} ${obj} into a mystery pouch. What is P(picking ${target})?`,
  ];

  return {
    type: 'single_event',
    difficulty,
    answerKind: 'probability',
    format: difficulty === 1 ? 'mcq' : rng.pick(['mcq', 'fraction_pad']),
    questionText: rng.pick(templates),
    visual: { kind: 'bag', counts },
    correct,
    options: buildDistractors({
      rng,
      correct,
      misconceptions: [
        { id: 'ratio_not_prob', value: () => frac(fav, Math.max(1, other)) },
        { id: 'complement_error', value: () => frac(other, total) },
        { id: 'one_branch_only', value: () => frac(1, fav) },
      ],
    }),
    hint1: `First add all ${obj} together to find the total sample space.`,
    hint2: `Total = ${counts[pickedCols[0].name]} + ${counts[pickedCols[1].name]} + ${counts[pickedCols[2].name]} = ${total}. Favourable (${target}) = ${fav}.`,
    explanation: `Total ${obj} = ${total}. There are ${fav} ${target} ${obj}, so P(${target}) = ${fav}/${total} = ${format(correct)}.`,
    characterName: name,
    city,
    signature: `single_bag|${fav}|${total}|${pickedCols.map((c) => counts[c.name]).join('-')}`,
  };
}

