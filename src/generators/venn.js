import { frac, format } from '../utils/fraction.js';
import { NAMES, CITIES, VENN_THEMES } from '../data/contexts.js';
import { buildDistractors } from '../utils/distractors.js';

export function venn({ rng, difficulty, world = 0 }) {
  const name = rng.pick(NAMES);
  const city = CITIES[world % CITIES.length] || rng.pick(CITIES);
  const theme = rng.pick(VENN_THEMES);

  const onlyA = rng.int(5, difficulty === 3 ? 25 : 18);
  const onlyB = rng.int(5, difficulty === 3 ? 25 : 18);
  const both = rng.int(3, difficulty === 3 ? 15 : 10);
  const neither = rng.int(2, difficulty === 3 ? 18 : 12);

  const totalA = onlyA + both;
  const totalB = onlyB + both;
  const total = onlyA + onlyB + both + neither;

  const variant =
    difficulty === 1
      ? rng.pick(['both', 'onlyA'])
      : rng.pick(['neither', 'union', 'onlyA', 'both']);

  const favMap = {
    both,
    onlyA,
    neither,
    union: onlyA + onlyB + both,
  };
  const phraseMap = {
    both: `joined both ${theme.a} and ${theme.b}`,
    onlyA: `joined ONLY ${theme.a}`,
    neither: `joined neither activity`,
    union: `joined at least one of the two activities`,
  };

  const fav = favMap[variant];
  const correct = frac(fav, total);

  return {
    type: 'venn',
    difficulty,
    answerKind: 'probability',
    format: rng.pick(['mcq', 'fraction_pad']),
    questionText: `Out of ${total} students at the ${city} festival, ${totalA} joined ${theme.a}, ${totalB} joined ${theme.b}, and ${both} joined both. ${name} picks one student at random. What is the probability they ${phraseMap[variant]}?`,
    visual: {
      kind: 'venn',
      labels: [theme.a, theme.b],
      onlyA,
      onlyB,
      both,
      neither,
      highlight: variant,
    },
    correct,
    options: buildDistractors({
      rng,
      correct,
      misconceptions: [
        { id: 'forgot_overlap', value: () => frac(Math.min(total, totalA + totalB), total) },
        { id: 'one_branch_only', value: () => frac(totalA, total) },
        { id: 'complement_error', value: () => frac(total - fav, total) },
      ],
    }),
    hint1: 'Fill the centre (both) first, then subtract it from each circle total to find the "only" parts!',
    hint2: `Only ${theme.a} = ${totalA} − ${both} = ${onlyA}. Only ${theme.b} = ${totalB} − ${both} = ${onlyB}. Neither = ${neither}.`,
    explanation: `Only ${theme.a} = ${onlyA}, Only ${theme.b} = ${onlyB}, Both = ${both}, Neither = ${neither}. Favourable = ${fav} out of ${total}, so P = ${format(correct)}.`,
    characterName: name,
    city,
    signature: `venn|${variant}|${onlyA}|${onlyB}|${both}|${neither}`,
  };
}

