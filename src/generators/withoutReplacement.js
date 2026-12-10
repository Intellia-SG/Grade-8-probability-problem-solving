import { frac, format } from '../utils/fraction.js';
import { drawTwo } from '../utils/probabilityMath.js';
import { NAMES, CITIES, BAG_OBJECTS, COLOURS } from '../data/contexts.js';
import { buildDistractors } from '../utils/distractors.js';

export function withoutReplacement({ rng, difficulty, world = 9 }) {
  const name = rng.pick(NAMES);
  const city = CITIES[world % CITIES.length] || rng.pick(CITIES);
  const [c1, c2] = rng.shuffle(COLOURS).slice(0, 2);
  const obj = rng.pick(BAG_OBJECTS);
  const a = rng.int(3, difficulty === 3 ? 9 : 6);
  const b = rng.int(2, difficulty === 3 ? 8 : 5);
  const t = a + b;
  const r = drawTwo(a, b);
  const variant =
    difficulty === 3 ? rng.pick(['oneEach', 'atLeastOneB']) : rng.pick(['bothA', 'bothB']);

  const correct = r[variant];

  const phraseMap = {
    bothA: `both ${obj} are ${c1.name}`,
    bothB: `both ${obj} are ${c2.name}`,
    oneEach: `there is one of each colour`,
    atLeastOneB: `at least one is ${c2.name}`,
  };

  return {
    type: 'without_replacement',
    difficulty,
    answerKind: 'probability',
    format: rng.pick(['mcq', 'fraction_pad']),
    questionText: `In ${city}, a box has ${a} ${c1.name} and ${b} ${c2.name} ${obj}. ${name} takes two ${obj}, one after the other, without replacement. What is the probability that ${phraseMap[variant]}?`,
    visual: {
      kind: 'tree',
      withoutReplacement: true,
      counts: { [c1.name]: a, [c2.name]: b },
      stages: [
        { label: c1.name, p: frac(a, t) },
        { label: `2nd ${c1.name}`, p: frac(a - 1, t - 1) },
      ],
    },
    correct,
    options: buildDistractors({
      rng,
      correct,
      misconceptions: [
        { id: 'with_replacement', value: () => frac(a * a, t * t) },
        { id: 'reduced_numerator_only', value: () => frac(a * (a - 1), t * t) },
        { id: 'only_one_order', value: () => frac(a * b, t * (t - 1)) },
      ],
    }),
    hint1: 'Without replacement means the first item is NOT put back, so the total drops by 1.',
    hint2: `First draw is out of ${t}; second draw is out of ${t - 1}.`,
    explanation: `Because there is no replacement, the second draw has ${t - 1} items left. The probability that ${phraseMap[variant]} is ${format(correct)}.`,
    characterName: name,
    city,
    signature: `wr|${variant}|${a}|${b}`,
  };
}

