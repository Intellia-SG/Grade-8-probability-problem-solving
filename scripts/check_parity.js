import assert from 'node:assert/strict';
import {
  introNarration,
  wonderNarration,
  getStoryNarration,
  stationConceptNarration,
  correctNarration,
  incorrectNarration,
  reflectNarration,
} from '../src/utils/narration.js';
import { STORY_PANELS } from '../src/data/storyContent.js';
import { STATIONS } from '../src/data/stationContent.js';
import { PHRASES } from './generate_audio.js';

const phraseSet = new Set(PHRASES.map((p) => p.text));

const allSegments = [
  ...introNarration(),
  ...wonderNarration(),
  ...STORY_PANELS.flatMap((_, i) => getStoryNarration(i)),
  ...STATIONS.flatMap((_, i) => stationConceptNarration(i)),
  ...correctNarration(),
  ...incorrectNarration(),
  ...reflectNarration(),
];

for (const seg of allSegments) {
  assert.ok(phraseSet.has(seg.text), `Narration string missing from PHRASES: "${seg.text}"`);
}

console.log(`Parity check passed: ${allSegments.length} narration segments match PHRASES 1:1.`);

