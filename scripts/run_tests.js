import assert from 'node:assert/strict';
import { frac, add, sub, mul, eq, complement, isProbability } from '../src/utils/fraction.js';
import { pOrExclusive, pOrGeneral, pAndIndependent, pAtLeastOne, pExactlyOne, drawTwo } from '../src/utils/probabilityMath.js';
import { toSpokenText } from '../src/utils/spokenText.js';
import { parseAnswer, isCorrectProbability, isOverOne } from '../src/utils/answerCheck.js';
import { buildWorld, validateQuestion } from '../src/utils/sessionBuilder.js';
import { createRng } from '../src/utils/rng.js';
import { GENERATORS } from '../src/generators/index.js';

console.log('Running Grade 8 Probability unit & property tests...');

// 1. Fraction arithmetic
assert.deepEqual(frac(6, 16), { n: 3, d: 8 });
assert.deepEqual(add(frac(1, 2), frac(1, 3)), { n: 5, d: 6 });
assert.deepEqual(sub(frac(5, 6), frac(1, 3)), { n: 1, d: 2 });
assert.deepEqual(mul(frac(3, 4), frac(2, 5)), { n: 3, d: 10 });
assert.ok(eq(frac(2, 4), frac(1, 2)));
assert.deepEqual(complement(frac(3, 8)), { n: 5, d: 8 });
assert.throws(() => frac(1, 0));

// 2. Probability helpers
assert.deepEqual(pOrExclusive(frac(1, 4), frac(1, 4)), { n: 1, d: 2 });
assert.deepEqual(pOrGeneral(frac(1, 2), frac(1, 5), frac(1, 10)), { n: 3, d: 5 });
assert.deepEqual(pAndIndependent(frac(1, 2), frac(1, 6)), { n: 1, d: 12 });
assert.deepEqual(pAtLeastOne(frac(1, 2), frac(1, 2)), { n: 3, d: 4 });
assert.deepEqual(pExactlyOne(frac(1, 2), frac(1, 2)), { n: 1, d: 2 });
const dt = drawTwo(5, 3);
assert.deepEqual(dt.bothA, frac(5, 14));
assert.deepEqual(dt.oneEach, frac(15, 28));

// 3. Spoken-form conversion
assert.equal(toSpokenText('P(gold) = 3/8'), 'the probability of gold equals three eighths');
assert.equal(toSpokenText('1/12 × 37.5%'), 'one twelfth times 37.5 percent');
for (let d = 2; d <= 200; d++) {
  const out = toSpokenText(`1/${d}`);
  assert.ok(!out.includes('/'), `Slash remained for 1/${d}: ${out}`);
}

// 4. Answer checking
const p1 = parseAnswer('6/16');
assert.ok(isCorrectProbability(p1, frac(3, 8)));
assert.equal(p1.simplified, false);
assert.ok(isCorrectProbability(parseAnswer('0.375'), frac(3, 8)));
assert.ok(isCorrectProbability(parseAnswer('37.5%'), frac(3, 8)));
assert.ok(isOverOne(parseAnswer('9/7')));
assert.ok(isOverOne(parseAnswer('1.2')));

// 5. Generator property tests (10 generators x 3 difficulties x 500 = 15,000 questions)
const rng = createRng(123456);
for (const [type, gen] of Object.entries(GENERATORS)) {
  for (const difficulty of [1, 2, 3]) {
    for (let i = 0; i < 500; i++) {
      const q = gen({ rng, difficulty, world: i % 10 });
      assert.ok(validateQuestion(q), `Validation failed for ${type} d=${difficulty}`);
      if (q.answerKind === 'probability') {
        assert.ok(isProbability(q.correct), `Invalid probability in ${type}`);
      }
    }
  }
}

// 6. World builder determinism & uniqueness
const wA = buildWorld(99999, 0, 0);
const wB = buildWorld(99999, 0, 0);
const wC = buildWorld(99999, 0, 1);
assert.equal(wA.length, 10);
assert.deepEqual(wA.map((q) => q.signature), wB.map((q) => q.signature));
assert.notDeepEqual(wA.map((q) => q.signature), wC.map((q) => q.signature));

// 7. 10,000 worlds stress test
const seenWorlds = new Set();
for (let s = 1; s <= 1000; s++) {
  for (let w = 0; w < 10; w++) {
    const qs = buildWorld(s * 7919, w, 0);
    assert.equal(qs.length, 10);
    const key = qs.map((q) => q.signature).join('|');
    seenWorlds.add(key);
  }
}
assert.ok(seenWorlds.size > 9900, `Expected high uniqueness across 10,000 worlds, got ${seenWorlds.size}`);

console.log('All unit & 15,000+ generator property tests PASSED!');

