import { createRng, deriveSeed } from './rng.js';
import { GENERATORS } from '../generators/index.js';
import { WORLDS } from '../data/worlds.js';
import { isProbability } from './fraction.js';

const MAX_RETRIES = 25;

export function buildWorld(sessionSeed, worldIndex, attempt = 0) {
  const rng = createRng(deriveSeed(sessionSeed, worldIndex, attempt));
  const { plan, diff } = WORLDS[worldIndex];

  const diffSlots = rng.shuffle([
    ...Array(diff[0]).fill(1),
    ...Array(diff[1]).fill(2),
    ...Array(diff[2]).fill(3),
  ]);

  const typeSlots = rng.shuffle(
    Object.entries(plan).flatMap(([type, count]) => Array(count).fill(type))
  );

  const seen = new Set();
  return typeSlots.map((type, i) => {
    for (let tries = 0; tries < MAX_RETRIES; tries++) {
      const q = GENERATORS[type]({ rng, difficulty: diffSlots[i], world: worldIndex });
      if (validateQuestion(q) && !seen.has(q.signature)) {
        seen.add(q.signature);
        return { ...q, id: `W${worldIndex}_A${attempt}_${i}` };
      }
    }
    // Fallback without uniqueness check if retries exhausted
    const q = GENERATORS[type]({ rng, difficulty: diffSlots[i], world: worldIndex });
    return { ...q, id: `W${worldIndex}_A${attempt}_${i}` };
  });
}

export function buildBonusCase(sessionSeed, worldIndex, attempt = 0) {
  const rng = createRng(deriveSeed(sessionSeed, 100 + worldIndex, attempt));
  const types = Object.keys(WORLDS[worldIndex].plan);
  return Array.from({ length: 3 }, (_, i) => {
    const type = types[i % types.length];
    const q = GENERATORS[type]({ rng, difficulty: 3, world: worldIndex });
    return { ...q, id: `BONUS_W${worldIndex}_A${attempt}_${i}` };
  });
}

export function validateQuestion(q) {
  if (!q || !q.questionText || q.questionText.includes('undefined') || q.questionText.includes('NaN')) {
    return false;
  }
  if (q.answerKind === 'probability') {
    if (!isProbability(q.correct)) return false;
    if (Array.isArray(q.options)) {
      const keys = q.options.map((o) => `${o.n}/${o.d}`);
      if (new Set(keys).size !== keys.length) return false;
      if (q.options.filter((o) => o.isCorrect).length !== 1) return false;
    }
  }
  return true;
}

