# Technical Requirements Document (TRD)
## Probability Problem Solving — Chance, Sample Spaces & Compound Events | Grade 8 Math
### Intellia SG | Global Grade 8 Mathematics Curriculum

---

## 1. Technical Overview

This document specifies the architecture, component design, state management, data models, procedural question generation, simulation logic, gamification, audio pipeline and quality standards for **"ChanceQuest — The Golden Spinner Mystery"**, the Grade 8 Probability Problem Solving lesson module.

The module is a **React 18 application (Vite + JSX + Tailwind CSS)**, structured **file-for-file** like the reference repository **https://github.com/p1pachare-cloud/Grade5-Time-Intervals** (served from `Intellia-SG/Grade5-Time-Intervals`) and styled to strictly match the live build at **https://grade5-time-intervals.vercel.app/**. It will be uploaded under:

```
https://intelliasg.com/courses/grade-3-math/lessons/probability-problem-solving/
```

Audio narration implements the ElevenLabs pipeline in `audio_generation_pipeline.md` (pre-generation + dynamic fallback + `audioMap.js` + cleanup + sequential `narrate()` queue), with two additions required by this topic: a **shared spoken-form converter** for mathematical notation, and a **server-side proxy** for dynamic audio because every practice question is generated at runtime.

**Key differences from the reference (all deliberate):**

| Area | Reference (Time Intervals) | This module (Probability) |
|---|---|---|
| Question source | Fixed `RAW_QUESTION_BANK` array, shuffled | **Procedural generators** with a seeded PRNG — every question random |
| Math engine | `timeMath.js` (minutes since midnight) | `fraction.js` + `probabilityMath.js` (exact integer fractions) |
| Display toggle | 12H / 24H | Fraction / Decimal / % |
| Dynamic audio | Occasional | Primary path for practice questions (proxy + session cache) |
| Asset paths | `/assets/...` (root) | `BASE_URL`-relative (works under the intelliasg.com sub-path) |

---

## 2. Technology Stack

Kept identical to the reference `package.json` — no new runtime dependencies.

| Layer | Technology | Rationale |
|---|---|---|
| UI framework | React 18.2 (JSX) | Matches reference |
| Build tool | Vite 5 + `@vitejs/plugin-react` | Matches reference |
| Styling | Tailwind CSS 3.4 + `index.css` custom layers | Matches reference theme tokens |
| Icons | `lucide-react` | Matches reference |
| State | `useReducer` in `App.jsx` + hooks | Matches reference |
| Animation | CSS keyframes + Tailwind animations | No extra dependency |
| Diagrams & charts | Inline SVG React components | Spinner, tree, Venn, grid, frequency chart — no chart library |
| Randomness | Seeded PRNG (`mulberry32`) seeded from `crypto.getRandomValues` | Reproducible resume, fresh sessions |
| Math | Integer fraction arithmetic | No floating-point errors in answers |
| Persistence | `localStorage` via `useLocalStorage.js` | 24-hour resume, no backend |
| Audio (narration) | ElevenLabs (`eleven_multilingual_v2`, Alice) | Per pipeline doc |
| Audio (playback) | HTML5 `Audio` | Matches reference `audio.js` |
| Audio (SFX) | Web Audio API `playSFX()` | Matches reference |
| Audio proxy | Vercel serverless function `api/elevenlabs.js` | Keeps API key off the client |

---

## 3. Project Structure (mirrors the reference repo)

### 3.1 File Tree

```
grade8-probability/
├── public/
│   └── assets/
│       ├── audio/                          # Pre-generated ElevenLabs .mp3 (auto)
│       └── images/
│           └── story/
│               ├── panel1.png … panel6.png # Story panel illustrations (16:9)
├── scripts/
│   ├── generate_audio.js                   # Offline ElevenLabs pre-generation
│   ├── clean_audio.js                      # Remove orphaned .mp3
│   └── check_parity.js                     # CI: narration.js ↔ phrases diff
├── api/
│   └── elevenlabs.js                       # Serverless TTS proxy (dynamic fallback)
├── src/
│   ├── main.jsx
│   ├── App.jsx                             # Root, useReducer, phase routing
│   ├── index.css                           # Theme (copied from reference + new keyframes)
│   ├── components/
│   │   ├── IntroScreen.jsx                 # Same layout as reference
│   │   ├── ProgressMap.jsx                 # Sticky top bar, 6-step tracker
│   │   ├── BottomNavBar.jsx                # XP · Streak · Stars/30 · Badges/8 · Format toggle
│   │   ├── phases/
│   │   │   ├── WonderPhase.jsx             # Golden Spinner hook + pre-vote
│   │   │   ├── StoryPhase.jsx              # 6 panels + key-idea cards
│   │   │   ├── SimulatePhase.jsx           # Station wrapper (concept → try → checkpoint)
│   │   │   ├── PlayPhase.jsx               # IntelliPlay™ world map + question loop
│   │   │   └── ReflectPhase.jsx            # Exit ticket + journal + summary
│   │   ├── simulations/
│   │   │   ├── ChanceMachineStation.jsx    # Station A (Concrete)
│   │   │   ├── OutcomeMapperStation.jsx    # Station B (Pictorial)
│   │   │   ├── RuleForgeStation.jsx        # Station C (Abstract)
│   │   │   └── ConceptCard.jsx             # Learn-first card used by all stations
│   │   ├── quiz/
│   │   │   ├── QuestionRenderer.jsx        # Dispatch by question.type & format
│   │   │   ├── SingleEventQ.jsx            # Q1
│   │   │   ├── ComplementQ.jsx             # Q2
│   │   │   ├── SampleSpaceGridQ.jsx        # Q3
│   │   │   ├── TreeDiagramQ.jsx            # Q4
│   │   │   ├── OrRuleQ.jsx                 # Q5
│   │   │   ├── TwoWayTableQ.jsx            # Q6
│   │   │   ├── VennQ.jsx                   # Q7
│   │   │   ├── RelativeFrequencyQ.jsx      # Q8
│   │   │   ├── ExpectedFrequencyQ.jsx      # Q9
│   │   │   ├── WithoutReplacementQ.jsx     # Q10
│   │   │   ├── TrueFalseMisconceptionQ.jsx # Shared T/F format
│   │   │   └── HintOverlay.jsx             # Hint 1 / Hint 2 / worked solution
│   │   ├── gamification/
│   │   │   ├── BadgePanel.jsx
│   │   │   ├── StarRating.jsx
│   │   │   └── WorldMap.jsx
│   │   └── shared/
│   │       ├── Mascot.jsx                  # "Dicey" with 6 moods
│   │       ├── FeedbackOverlay.jsx
│   │       ├── FloatingNumbersBackground.jsx  # Probability symbol set
│   │       ├── StoryIllustration.jsx
│   │       ├── Spinner.jsx
│   │       ├── Dice.jsx
│   │       ├── Coin.jsx
│   │       ├── MarbleBag.jsx
│   │       ├── FrequencyChart.jsx
│   │       ├── TreeDiagram.jsx
│   │       ├── SampleSpaceGrid.jsx
│   │       ├── TwoWayTable.jsx
│   │       ├── VennDiagram.jsx
│   │       ├── ProbabilityScale.jsx
│   │       └── FractionPad.jsx
│   ├── data/
│   │   ├── worlds.js                       # 10 worlds + plan (types × difficulty)
│   │   ├── contexts.js                     # Names, cities, objects, colours, events
│   │   ├── storyContent.js                 # 6 panels (text + key idea)
│   │   └── stationContent.js               # Concept cards + round configs
│   ├── generators/
│   │   ├── index.js                        # Registry: type → generator
│   │   ├── singleEvent.js                  # Q1
│   │   ├── complement.js                   # Q2
│   │   ├── sampleSpace.js                  # Q3
│   │   ├── treeIndependent.js              # Q4
│   │   ├── orRule.js                       # Q5
│   │   ├── twoWayTable.js                  # Q6
│   │   ├── venn.js                         # Q7
│   │   ├── relativeFrequency.js            # Q8
│   │   ├── expectedFrequency.js            # Q9
│   │   └── withoutReplacement.js           # Q10
│   ├── hooks/
│   │   ├── useAudio.js
│   │   ├── useLocalStorage.js
│   │   └── useSimulation.js                # Batched trial runner
│   └── utils/
│       ├── audio.js                        # narrate(), helpers, playSFX()
│       ├── audioMap.js                     # AUTO-GENERATED
│       ├── narration.js                    # Phase narration scripts
│       ├── spokenText.js                   # toSpokenText() — shared with scripts
│       ├── fraction.js                     # Exact fraction arithmetic
│       ├── probabilityMath.js              # Rules, sample spaces
│       ├── rng.js                          # Seeded PRNG
│       ├── sessionBuilder.js               # Builds 100-question session
│       ├── distractors.js                  # Misconception-driven MCQ options
│       ├── answerCheck.js                  # Parse & compare fraction/decimal/%
│       ├── scoring.js                      # XP, stars
│       ├── badgeEngine.js
│       └── shuffle.js                      # Fisher–Yates (seeded)
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js                      # Copied from reference
├── vite.config.js
└── .gitignore
```

### 3.2 Hosting Under a Sub-Path

The reference writes audio paths as `/assets/audio/...` (root-relative). That breaks when the app is served from `/courses/grade-3-math/lessons/probability-problem-solving/`. This module uses Vite's `base`:

```javascript
// vite.config.js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: process.env.VITE_BASE_PATH || '/',
});
```

```javascript
// Anywhere an asset URL is built
export const assetUrl = (p) => `${import.meta.env.BASE_URL}${p.replace(/^\//, '')}`;
// audioMap stores 'assets/audio/x.mp3'; engine plays assetUrl(audioMap[text])
```

Build for Intellia: `VITE_BASE_PATH=/courses/grade-3-math/lessons/probability-problem-solving/ npm run build`.

---

## 4. Application State Architecture

### 4.1 Global State (`App.jsx` — `useReducer`)

```javascript
const LOCAL_STORAGE_KEY = 'intellia_probability_session_v1';

const initialState = {
  // Navigation
  phase: 'intro',               // 'intro'|'wonder'|'story'|'simulate'|'play'|'reflect'
  wonderVote: null,             // 'true'|'false'|'unsure'
  storyPanel: 0,                // 0–5

  // Simulation
  simStationsComplete: [false, false, false],
  bigRunDone: false,            // 1,000-trial run in Station A (badge)

  // Practice
  sessionSeed: null,            // uint32, set on first Practice entry
  worldAttempts: Array(10).fill(0),   // retry counter → new questions per retry
  worldQuestions: Array(10).fill(null), // generated Question[] cached per world
  currentWorld: 0,
  currentQuestionIndex: 0,      // 0–9 within world
  worldScores: Array(10).fill(null),
  typeCorrect: {},              // { tree_independent: 3, venn: 2, ... }

  // Gamification
  xp: 0,
  totalStars: 0,
  streak: 0,
  maxStreak: 0,
  badges: [],
  unlockedBadgeToast: null,

  // Meta
  phaseComplete: {
    intro: true, wonder: false, story: false,
    simulate: false, play: false, reflect: false,
  },

  // Settings
  audioEnabled: true,
  numberFormat: 'fraction',     // 'fraction'|'decimal'|'percent'
};
```

### 4.2 Reducer Action Types

```javascript
export const ACTIONS = {
  SET_PHASE: 'SET_PHASE',
  SET_WONDER_VOTE: 'SET_WONDER_VOTE',
  NEXT_STORY_PANEL: 'NEXT_STORY_PANEL',
  UPDATE_SIM_STATIONS: 'UPDATE_SIM_STATIONS',
  BIG_RUN_DONE: 'BIG_RUN_DONE',
  START_PRACTICE: 'START_PRACTICE',     // creates sessionSeed if absent
  SET_WORLD: 'SET_WORLD',               // generates world questions if not cached
  RETRY_WORLD: 'RETRY_WORLD',           // attempts++ → regenerate
  ANSWER_QUESTION: 'ANSWER_QUESTION',
  NEXT_QUESTION: 'NEXT_QUESTION',
  UNLOCK_BADGE: 'UNLOCK_BADGE',
  CLEAR_BADGE_TOAST: 'CLEAR_BADGE_TOAST',
  TOGGLE_AUDIO: 'TOGGLE_AUDIO',
  CYCLE_NUMBER_FORMAT: 'CYCLE_NUMBER_FORMAT',
  RESTORE_SESSION: 'RESTORE_SESSION',
  RESET_SESSION: 'RESET_SESSION',
};
```

### 4.3 Key Reducer Logic

```javascript
case ACTIONS.START_PRACTICE: {
  if (!state.phaseComplete.simulate) return state;          // learn-first gate
  const seed = state.sessionSeed ?? crypto.getRandomValues(new Uint32Array(1))[0];
  return { ...state, phase: 'play', sessionSeed: seed };
}

case ACTIONS.SET_WORLD: {
  const w = action.payload;
  const worldQuestions = [...state.worldQuestions];
  if (!worldQuestions[w]) {
    worldQuestions[w] = buildWorld(state.sessionSeed, w, state.worldAttempts[w]);
  }
  return { ...state, currentWorld: w, currentQuestionIndex: 0, worldQuestions };
}

case ACTIONS.RETRY_WORLD: {
  const w = action.payload;
  const worldAttempts = [...state.worldAttempts];
  worldAttempts[w] += 1;
  const worldQuestions = [...state.worldQuestions];
  worldQuestions[w] = buildWorld(state.sessionSeed, w, worldAttempts[w]); // brand-new set
  const worldScores = [...state.worldScores];
  worldScores[w] = null;
  return { ...state, worldAttempts, worldQuestions, worldScores,
           currentWorld: w, currentQuestionIndex: 0,
           totalStars: calcTotalStars(worldScores) };
}

case ACTIONS.ANSWER_QUESTION: {
  const { question, isCorrect, attempt, usedHint, simplified } = action.payload;
  if (!isCorrect) return { ...state, streak: 0 };

  const xpEarned = calcXP(attempt, usedHint, state.streak, simplified);
  const newStreak = state.streak + 1;
  const worldScores = [...state.worldScores];
  worldScores[state.currentWorld] = (worldScores[state.currentWorld] || 0) + 1;
  const typeCorrect = { ...state.typeCorrect,
    [question.type]: (state.typeCorrect[question.type] || 0) + 1 };

  const next = {
    ...state,
    xp: state.xp + xpEarned,
    streak: newStreak,
    maxStreak: Math.max(state.maxStreak, newStreak),
    worldScores,
    typeCorrect,
    totalStars: calcTotalStars(worldScores),
  };
  const newBadges = checkNewBadges(next);
  if (newBadges.length) {
    next.badges = [...next.badges, ...newBadges];
    next.unlockedBadgeToast = newBadges[0];
  }
  return next;
}
```

Note: a question answered correctly on any attempt counts once toward `worldScores`; the 3rd-attempt reveal does **not** add a point.

---

## 5. Math Engine

### 5.1 Exact Fractions (`utils/fraction.js`)

All probabilities are stored as reduced integer fractions `{ n, d }`. Decimals and percentages are derived only for display.

```javascript
export const gcd = (a, b) => (b === 0 ? Math.abs(a) : gcd(b, a % b));

export function frac(n, d = 1) {
  if (d === 0) throw new Error('Zero denominator');
  if (d < 0) { n = -n; d = -d; }
  const g = gcd(n, d) || 1;
  return { n: n / g, d: d / g };
}

export const add = (a, b) => frac(a.n * b.d + b.n * a.d, a.d * b.d);
export const sub = (a, b) => frac(a.n * b.d - b.n * a.d, a.d * b.d);
export const mul = (a, b) => frac(a.n * b.n, a.d * b.d);
export const eq  = (a, b) => a.n * b.d === b.n * a.d;
export const ONE = frac(1, 1);
export const complement = (p) => sub(ONE, p);
export const isProbability = (p) => p.n >= 0 && p.n <= p.d;

export const toDecimal = (p) => p.n / p.d;
export const toPercent = (p) => (p.n / p.d) * 100;

export function format(p, mode = 'fraction') {
  if (mode === 'decimal') return String(+toDecimal(p).toFixed(3));
  if (mode === 'percent') return `${+toPercent(p).toFixed(1)}%`;
  return p.d === 1 ? String(p.n) : `${p.n}/${p.d}`;
}
```

### 5.2 Probability Helpers (`utils/probabilityMath.js`)

```javascript
import { frac, add, sub, mul, complement } from './fraction.js';

export const pEvent = (favourable, total) => frac(favourable, total);
export const pOrExclusive = (a, b) => add(a, b);
export const pOrGeneral = (a, b, both) => sub(add(a, b), both);
export const pAndIndependent = (a, b) => mul(a, b);
export const pAtLeastOne = (a, b) => complement(mul(complement(a), complement(b)));
export const pExactlyOne = (a, b) =>
  add(mul(a, complement(b)), mul(complement(a), b));

// Two dice sample space (generalised m×n)
export function grid(m = 6, n = 6) {
  const cells = [];
  for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) cells.push([i, j]);
  return cells;
}
export const countWhere = (cells, pred) => cells.filter(pred).length;

// Without replacement, two draws from a bag { a: colour1 count, b: colour2 count }
export function drawTwo(a, b) {
  const t = a + b;
  return {
    bothA: frac(a * (a - 1), t * (t - 1)),
    bothB: frac(b * (b - 1), t * (t - 1)),
    oneEach: frac(2 * a * b, t * (t - 1)),
  };
}
```

---

## 6. Randomization Engine

### 6.1 Seeded PRNG (`utils/rng.js`)

```javascript
// mulberry32 — fast, good-quality 32-bit PRNG
function mulberry32(seed) {
  return function () {
    seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Derive independent streams: session × world × attempt
export function deriveSeed(sessionSeed, world, attempt) {
  let h = sessionSeed ^ 0x9E3779B9;
  for (const v of [world, attempt]) {
    h = Math.imul(h ^ v, 0x85EBCA6B);
    h ^= h >>> 13;
  }
  return h >>> 0;
}

export function createRng(seed) {
  const next = mulberry32(seed);
  const api = {
    next,
    int: (min, max) => min + Math.floor(next() * (max - min + 1)),
    pick: (arr) => arr[Math.floor(next() * arr.length)],
    chance: (p) => next() < p,
    shuffle: (arr) => {
      const a = [...arr];
      for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(next() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
      }
      return a;
    },
  };
  return api;
}
```

Simulation stations (Station A trials, round configs) use an **unseeded** RNG (`Math.random`-backed `createRng(Date.now())`) since they are not resumed.

### 6.2 World Plan (`data/worlds.js`)

```javascript
export const WORLDS = [
  { id: 0, name: 'London Marble Market',          flag: '🇬🇧', themeColor: '#3b82f6',
    plan: { single_event: 6, complement: 4 },                         diff: [7, 3, 0] },
  { id: 1, name: 'New York Spinner Square',       flag: '🇺🇸', themeColor: '#06b6d4',
    plan: { single_event: 3, complement: 3, sample_space: 4 },        diff: [6, 4, 0] },
  { id: 2, name: 'Paris Dice Café',               flag: '🇫🇷', themeColor: '#14b8a6',
    plan: { sample_space: 6, single_event: 2, complement: 2 },        diff: [4, 5, 1] },
  { id: 3, name: 'Tokyo Shinkansen Forecast',     flag: '🇯🇵', themeColor: '#a855f7',
    plan: { tree_independent: 6, complement: 2, sample_space: 2 },    diff: [3, 5, 2] },
  { id: 4, name: 'Sydney Harbour Cards',          flag: '🇦🇺', themeColor: '#f59e0b',
    plan: { or_rule: 6, tree_independent: 2, single_event: 2 },       diff: [3, 5, 2] },
  { id: 5, name: 'Cairo Survey Bazaar',           flag: '🇪🇬', themeColor: '#eab308',
    plan: { two_way_table: 6, or_rule: 2, complement: 2 },            diff: [2, 5, 3] },
  { id: 6, name: 'Rio Carnival Venn Parade',      flag: '🇧🇷', themeColor: '#10b981',
    plan: { venn: 6, two_way_table: 2, or_rule: 2 },                  diff: [2, 5, 3] },
  { id: 7, name: 'Cape Town Trial Lab',           flag: '🇿🇦', themeColor: '#ec4899',
    plan: { relative_frequency: 6, tree_independent: 2, venn: 2 },    diff: [2, 4, 4] },
  { id: 8, name: 'Mumbai Cricket Predictor',      flag: '🇮🇳', themeColor: '#6366f1',
    plan: { expected_frequency: 6, relative_frequency: 2, two_way_table: 2 }, diff: [1, 4, 5] },
  { id: 9, name: 'Reykjavik Northern Lights Draw', flag: '🇮🇸', themeColor: '#38bdf8',
    plan: { without_replacement: 5, tree_independent: 1, or_rule: 1, venn: 1,
            relative_frequency: 1, expected_frequency: 1 },           diff: [0, 3, 7] },
];
```

### 6.3 Session/World Builder (`utils/sessionBuilder.js`)

```javascript
import { createRng, deriveSeed } from './rng.js';
import { GENERATORS } from '../generators/index.js';
import { WORLDS } from '../data/worlds.js';

const MAX_RETRIES = 25;

export function buildWorld(sessionSeed, worldIndex, attempt = 0) {
  const rng = createRng(deriveSeed(sessionSeed, worldIndex, attempt));
  const { plan, diff } = WORLDS[worldIndex];

  // Difficulty slots, e.g. [1,1,1,2,2,2,2,3,3,3], shuffled, then paired with types
  const diffSlots = rng.shuffle([
    ...Array(diff[0]).fill(1), ...Array(diff[1]).fill(2), ...Array(diff[2]).fill(3),
  ]);
  const typeSlots = rng.shuffle(
    Object.entries(plan).flatMap(([type, count]) => Array(count).fill(type))
  );

  const seen = new Set();
  const questions = typeSlots.map((type, i) => {
    for (let tries = 0; tries < MAX_RETRIES; tries++) {
      const q = GENERATORS[type]({ rng, difficulty: diffSlots[i], world: worldIndex });
      if (validate(q) && !seen.has(q.signature)) {
        seen.add(q.signature);
        return { ...q, id: `W${worldIndex}_A${attempt}_${i}` };
      }
    }
    throw new Error(`Generator ${type} failed validation`); // caught by tests, never ships
  });

  return questions;
}

function validate(q) {
  const { n, d } = q.correct;
  if (!(d > 0 && n >= 0 && n <= d) && q.answerKind === 'probability') return false;
  if (q.options) {
    const keys = q.options.map((o) => `${o.n}/${o.d}`);
    if (new Set(keys).size !== keys.length) return false;
  }
  return true;
}
```

### 6.4 Generator Contract & Example Generators

Every generator: `({ rng, difficulty, world }) => Question`. Each has **≥ 8 wording templates**.

```javascript
// generators/treeIndependent.js — Q4
import { frac, add, format } from '../utils/fraction.js';
const capAtOne = (p) => (p.n > p.d ? frac(1, 1) : p);  // keeps distractor a valid probability
import { pAndIndependent, pAtLeastOne, pExactlyOne } from '../utils/probabilityMath.js';
import { NAMES, PRONOUNS, EVENT_PAIRS } from '../data/contexts.js';
import { buildDistractors } from '../utils/distractors.js';

const NICE = [frac(1,2), frac(1,3), frac(2,3), frac(1,4), frac(3,4),
              frac(2,5), frac(3,5), frac(4,5), frac(1,6), frac(5,6), frac(7,10), frac(9,10)];

export function treeIndependent({ rng, difficulty }) {
  const name = rng.pick(NAMES);
  const pair = rng.pick(EVENT_PAIRS);           // e.g. { a: "train is on time", b: "it is sunny", city: "Tokyo" }
  const pA = rng.pick(NICE);
  const pB = rng.pick(NICE);

  const variant = difficulty === 1 ? 'both'
                : difficulty === 2 ? rng.pick(['both', 'neither'])
                : rng.pick(['exactly_one', 'at_least_one']);

  const correct = {
    both: pAndIndependent(pA, pB),
    neither: pAndIndependent(frac(pA.d - pA.n, pA.d), frac(pB.d - pB.n, pB.d)),
    exactly_one: pExactlyOne(pA, pB),
    at_least_one: pAtLeastOne(pA, pB),
  }[variant];

  const wording = {
    both: 'both happen', neither: 'neither happens',
    exactly_one: 'exactly one of them happens', at_least_one: 'at least one of them happens',
  }[variant];

  const questionText =
    `In ${pair.city}, the probability that ${name}'s ${pair.a} is ${format(pA)}. ` +
    `The probability that ${pair.b} is ${format(pB)}. The events are independent. ` +
    `What is the probability that ${wording}?`;

  return {
    type: 'tree_independent',
    difficulty,
    answerKind: 'probability',
    format: difficulty === 1 ? 'tree_fill' : rng.pick(['mcq', 'fraction_pad', 'tree_fill']),
    questionText,
    visual: { kind: 'tree', stages: [
      { label: pair.a, p: pA }, { label: pair.b, p: pB } ] , highlight: variant },
    correct,
    options: buildDistractors({ rng, correct, misconceptions: [
      { id: 'added_not_multiplied', value: () => capAtOne(add(pA, pB)) },
      { id: 'forgot_complement',    value: () => pAndIndependent(pA, pB) },
      { id: 'one_branch_only',      value: () => pA },
    ]}),
    hint1: 'Independent events: multiply along each branch of the tree.',
    hint2: 'Highlight the branches that match the event, multiply along each, then add the matching branches.',
    explanation: explainTree(pA, pB, variant, correct),
    characterName: name,
    signature: `tree|${variant}|${pA.n}/${pA.d}|${pB.n}/${pB.d}|${pair.id}`,
  };
}
```

```javascript
// generators/withoutReplacement.js — Q10
import { frac, format } from '../utils/fraction.js';
import { drawTwo } from '../utils/probabilityMath.js';

export function withoutReplacement({ rng, difficulty }) {
  const [c1, c2] = rng.shuffle(['red', 'blue', 'green', 'yellow', 'purple', 'orange']).slice(0, 2);
  const object = rng.pick(['tokens', 'marbles', 'pens', 'tickets', 'counters']);
  const a = rng.int(3, difficulty === 3 ? 9 : 6);
  const b = rng.int(2, difficulty === 3 ? 8 : 5);
  const t = a + b;
  const r = drawTwo(a, b);
  const variant = difficulty === 3 ? rng.pick(['oneEach', 'atLeastOneB']) : rng.pick(['bothA', 'bothB']);

  const correct = variant === 'atLeastOneB' ? frac(t*(t-1) - a*(a-1), t*(t-1)) : r[variant];

  return {
    type: 'without_replacement',
    difficulty,
    answerKind: 'probability',
    format: rng.pick(['fraction_pad', 'mcq', 'tree_fill']),
    questionText: `A box has ${a} ${c1} and ${b} ${c2} ${object}. ` +
      `${rng.pick(NAMES)} takes two ${object}, one after the other, without replacement. ` +
      `What is the probability that ${phrase(variant, c1, c2)}?`,
    visual: { kind: 'tree', withoutReplacement: true, counts: { [c1]: a, [c2]: b } },
    correct,
    options: buildDistractors({ rng, correct, misconceptions: [
      { id: 'with_replacement',  value: () => frac(a * a, t * t) },        // didn't reduce total
      { id: 'reduced_numerator_only', value: () => frac(a * (a - 1), t * t) },
      { id: 'only_one_order',    value: () => frac(a * b, t * (t - 1)) }, // one-of-each, one branch
    ]}),
    hint1: 'After the first draw, there is one fewer object in the box.',
    hint2: `The second fraction has ${t - 1} as its denominator.`,
    explanation: explainDrawTwo(a, b, c1, c2, variant, correct),
    signature: `wr|${variant}|${a}|${b}`,
  };
}
```

All ten generators follow this pattern. Required parameter ranges per difficulty are those in PRD §8.3.

### 6.5 Misconception-Driven Distractors (`utils/distractors.js`)

```javascript
import { frac, eq, isProbability } from './fraction.js';

export function buildDistractors({ rng, correct, misconceptions, count = 3 }) {
  const opts = [];
  for (const m of rng.shuffle(misconceptions)) {
    const v = m.value();
    if (isProbability(v) && !eq(v, correct) && !opts.some((o) => eq(o, v))) {
      opts.push({ ...v, misconception: m.id });
    }
    if (opts.length === count) break;
  }
  // Pad with near-miss fractions (same denominator ±1/±2 numerator) if needed
  let k = 1;
  while (opts.length < count) {
    const v = frac(Math.max(0, correct.n + (k % 2 ? k : -k)), correct.d);
    if (isProbability(v) && !eq(v, correct) && !opts.some((o) => eq(o, v))) opts.push(v);
    k++;
  }
  return rng.shuffle([{ ...correct, isCorrect: true }, ...opts]);
}
```

When a student's wrong answer equals a distractor carrying a `misconception` id, `HintOverlay` shows the **targeted** Hint 1 from `MISCONCEPTION_HINTS[id]` instead of the generic one.

### 6.6 Answer Checking (`utils/answerCheck.js`)

```javascript
import { frac, eq, gcd } from './fraction.js';

const gcdIs1 = (a, b) => gcd(a, b) === 1;

export function parseAnswer(raw) {
  const s = raw.trim().replace(/\s+/g, '');
  let m;
  if ((m = s.match(/^(\d+)\/(\d+)$/))) return { kind: 'fraction', value: frac(+m[1], +m[2]), simplified: gcdIs1(+m[1], +m[2]) };
  if ((m = s.match(/^(\d*\.?\d+)%$/)))  return { kind: 'percent', num: parseFloat(m[1]) / 100 };
  if ((m = s.match(/^(\d*\.?\d+)$/)))   return { kind: 'decimal', num: parseFloat(m[1]) };
  return null;
}

export function isCorrect(parsed, correct) {
  if (!parsed) return false;
  if (parsed.kind === 'fraction') return eq(parsed.value, correct);
  const exact = correct.n / correct.d;
  const tol = parsed.kind === 'percent' ? 0.0005 : 0.0005; // 3 d.p. decimals / 1 d.p. percents
  return Math.abs(parsed.num - exact) <= tol;
}
```

- Equivalent fractions (e.g. `6/16` for `3/8`) are **correct**; `simplified === false` triggers the "Can you simplify?" nudge and withholds the +2 simplify bonus.
- Any parsed value > 1 triggers the instant message "A probability can't be more than 1!" (doesn't consume an attempt).

### 6.7 Station A Trial Runner (`hooks/useSimulation.js`)

```javascript
export function useSimulation(device) {
  const [state, setState] = useState({ trials: 0, hits: 0, history: [] });

  const run = useCallback((count) => {
    // ×1 and ×10 animate each trial; ×100/×1,000 run in rAF batches of 50
    const batch = count <= 10 ? 1 : 50;
    let done = 0;
    const step = () => {
      setState((s) => {
        let { trials, hits } = s;
        const history = [...s.history];
        for (let i = 0; i < batch && done < count; i++, done++) {
          trials++;
          if (device.trial()) hits++;
          if (shouldSample(trials)) history.push({ x: trials, y: hits / trials });
        }
        return { trials, hits, history };
      });
      if (done < count) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [device]);

  return { ...state, run, reset: () => setState({ trials: 0, hits: 0, history: [] }) };
}

// Sample densely early, sparsely later → chart stays ≤ ~200 points
const shouldSample = (t) => t <= 20 || (t <= 200 && t % 5 === 0) || t % 25 === 0;
```

The biased spinner (Round 4) uses hidden weights; `device.theoretical` is hidden until the student answers "fair or biased?".

### 6.8 Session Persistence (24-hour resume)

```javascript
// Persist (debounced 300 ms)
useEffect(() => {
  localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify({
    ...pick(state, ['phase','wonderVote','storyPanel','simStationsComplete','bigRunDone',
      'sessionSeed','worldAttempts','worldQuestions','currentWorld','currentQuestionIndex',
      'worldScores','typeCorrect','xp','streak','maxStreak','badges','phaseComplete',
      'audioEnabled','numberFormat']),
    timestamp: Date.now(),
  }));
}, [state]);

// Restore on mount if < 24 h old; otherwise start fresh (new seed on Practice entry)
```

`worldQuestions` is persisted so a resumed world shows the *same* in-progress questions. **New session → new seed → all-new questions.**

---

## 7. Question Data Model

### 7.1 Question Schema

```typescript
interface Fraction { n: number; d: number; }

interface Question {
  id: string;                       // "W3_A0_7"
  type: QuestionType;
  difficulty: 1 | 2 | 3;
  answerKind: 'probability' | 'count' | 'choice' | 'boolean';
  format: 'mcq' | 'fraction_pad' | 'number_pad' | 'true_false'
        | 'grid_tap' | 'tree_fill' | 'venn_tap' | 'table_tap';

  questionText: string;             // Narrated verbatim (display form)
  visual: VisualSpec;               // See 7.2

  correct: Fraction | number | string | boolean;
  options?: (Fraction & { isCorrect?: boolean; misconception?: string })[] | string[];

  hint1: string;
  hint2: string;                    // Also triggers diagram highlight
  explanation: string;              // Worked solution (narrated after 3rd attempt)

  characterName?: string;
  city?: string;
  signature: string;                // Uniqueness key within a session
}

type QuestionType =
  | 'single_event'        // Q1
  | 'complement'          // Q2
  | 'sample_space'        // Q3
  | 'tree_independent'    // Q4
  | 'or_rule'             // Q5
  | 'two_way_table'       // Q6
  | 'venn'                // Q7
  | 'relative_frequency'  // Q8
  | 'expected_frequency'  // Q9
  | 'without_replacement';// Q10
```

### 7.2 Visual Specs

```typescript
type VisualSpec =
  | { kind: 'bag'; counts: Record<string, number> }
  | { kind: 'spinner'; sectors: { colour: string; label: string }[] }
  | { kind: 'dice'; faces: number; highlight?: number[] }
  | { kind: 'grid'; rows: number; cols: number; rule: string; target?: [number, number][] }
  | { kind: 'tree'; stages: { label: string; p: Fraction }[]; withoutReplacement?: boolean;
      counts?: Record<string, number>; highlight?: string }
  | { kind: 'table'; rowLabels: string[]; colLabels: string[]; cells: number[][]; highlight?: [number, number] }
  | { kind: 'venn'; labels: [string, string]; onlyA: number; onlyB: number; both: number;
      neither: number; highlight?: 'A'|'B'|'both'|'union'|'neither'|'onlyA'|'onlyB' }
  | { kind: 'tally'; trials: number; outcomes: Record<string, number> }
  | { kind: 'scale'; value: Fraction };
```

### 7.3 Sample Generated Question (Q7 — Venn, Medium)

```javascript
{
  id: 'W6_A0_3',
  type: 'venn',
  difficulty: 2,
  answerKind: 'probability',
  format: 'fraction_pad',
  questionText: 'Out of 50 students at the Rio festival, 28 played Chess Arena, 19 played Robot Rally and 8 played both. A student is chosen at random. What is the probability they played neither game?',
  visual: { kind: 'venn', labels: ['Chess Arena', 'Robot Rally'],
            onlyA: 20, onlyB: 11, both: 8, neither: 11, highlight: 'neither' },
  correct: { n: 11, d: 50 },
  options: null,
  hint1: 'First find how many played at least one game. Don’t count the 8 twice!',
  hint2: '20 + 8 + 11 = 39 played at least one game. How many are left out of 50?',
  explanation: 'Only Chess = 28 − 8 = 20. Only Robot = 19 − 8 = 11. At least one = 20 + 8 + 11 = 39. Neither = 50 − 39 = 11. P(neither) = 11/50.',
  characterName: 'Diego',
  city: 'Rio de Janeiro',
  signature: 'venn|neither|50|28|19|8',
}
```

---

## 8. Shared SVG Components

### 8.1 `Spinner.jsx`

- Props: `{ sectors, size = 260, result?, spinning, onSpinEnd }`
- Sectors drawn with arc paths; each sector has a colour **and** a text/pattern label (colour-blind safe)
- Spin: CSS `transform: rotate()` transition, `cubic-bezier(0.17, 0.67, 0.21, 1)`, 2.2 s; final angle = `360 × 5 + sectorCentre(result)`
- `prefers-reduced-motion` → 300 ms fade to result

### 8.2 `TreeDiagram.jsx`

- Props: `{ stages, mode: 'display'|'fill', highlight, onFill, numberFormat }`
- Layout computed from stage count (≤3) × branches (≤3); horizontal on desktop, vertical on < 640 px
- Branch label shows outcome + probability (formatted via `numberFormat`)
- Leaf shows product; `highlight` makes matching paths glow amber with stroke-dash animation
- `fill` mode: empty branch slots accept drag or tap-tap of outcome chips / FractionPad values

### 8.3 `SampleSpaceGrid.jsx`

- Props: `{ rows = 6, cols = 6, cellLabel = (i,j) => i+j, selectable, selected, onToggle, reveal }`
- Keyboard: arrow keys move focus, Space toggles
- After submit: correct cells emerald, wrong rose, missed cells pulse amber

### 8.4 `VennDiagram.jsx`

- Props: `{ labels, onlyA, onlyB, both, neither, highlight, mode: 'display'|'sort'|'tap' }`
- Two overlapping circles inside a rounded universal rectangle; counts centred in regions
- `sort` mode (Station B Round 4): visitor cards drop into regions; region counts update live

### 8.5 `FrequencyChart.jsx`

- Props: `{ history, theoretical, maxTrials }`
- Amber polyline for experimental; dashed cyan line at `theoretical`; x-axis ticks 1, 10, 100, 1000 (log scale); y 0–1
- Re-renders throttled to one frame via the hook's batching

### 8.6 `FractionPad.jsx`

- Tabs: **Fraction** (numerator/denominator fields + keypad), **Decimal**, **%**
- Keys ≥ 48 px; Enter submits; Backspace supported; inline "> 1" guard

---

## 9. Simulation Station Component Specs

### 9.1 `ChanceMachineStation.jsx` — Station A (Concrete)

| State | Description |
|---|---|
| `round` | 0–3 |
| `device` | `{ kind, trial(), theoretical, label }` from `stationContent.js` + RNG |
| `prediction` | number entered before running |
| `sim` | from `useSimulation(device)` |
| `checkpointDone` | boolean |

Flow: ConceptCard → predict → run (×1/×10/×100/×1,000) → compare → next round → checkpoint (random Q9-style or Q8-style question) → `onComplete()`. Dispatches `BIG_RUN_DONE` the first time 1,000 trials are run in a single round.

### 9.2 `OutcomeMapperStation.jsx` — Station B (Pictorial)

Rounds: (1) two-coin tree fill, (2) coin + random device tree fill + tap leaves, (3) 6×6 grid with a random event rule from `GRID_RULES` (`sum = k`, `double`, `product even`, `at least one 6`, `difference = k`), (4) Venn or two-way sorter (random choice) with 12–20 generated visitor cards. Checkpoint: random `sample_space` question (difficulty 2).

### 9.3 `RuleForgeStation.jsx` — Station C (Abstract)

Rounds rotate through `['complement','or_exclusive','or_overlap','and_independent','without_replacement']` in shuffled order (first 4 shown; 5th as checkpoint). Step 1 rule-card choice → Step 2 FractionPad entries. Each rule card has a `whyNot` message used as feedback when chosen wrongly.

### 9.4 `ConceptCard.jsx`

- Props: `{ title, paragraphs, example: { problem, steps }, visual, onContinue }`
- Narrates `paragraphs` and `example` (title never narrated)
- "Continue" enabled after narration ends **or** after 4 s (so audio-off users aren't blocked)

---

## 10. Audio Pipeline (ElevenLabs — matching `audio_generation_pipeline.md`)

### 10.1 Voice Configuration

```javascript
export const VOICE_ID = 'Xb7hH8MSUJpSbSDYk0k2';   // Alice
export const MODEL_ID = 'eleven_multilingual_v2';
```

### 10.2 Speech Style Settings

```javascript
export const VOICE_SETTINGS = {
  celebration:   { stability: 0.12, similarity_boost: 0.45, style: 0.75, use_speaker_boost: true },
  encouragement: { stability: 0.16, similarity_boost: 0.50, style: 0.65, use_speaker_boost: true },
  question:      { stability: 0.20, similarity_boost: 0.55, style: 0.55, use_speaker_boost: true },
  emphasis:      { stability: 0.16, similarity_boost: 0.50, style: 0.60, use_speaker_boost: true },
  thinking:      { stability: 0.24, similarity_boost: 0.60, style: 0.35, use_speaker_boost: true },
  statement:     { stability: 0.20, similarity_boost: 0.55, style: 0.50, use_speaker_boost: true },
  instruction:   { stability: 0.20, similarity_boost: 0.55, style: 0.50, use_speaker_boost: true },
};
```

### 10.3 Spoken-Form Converter (`utils/spokenText.js`) — shared by app and scripts

```javascript
const ONES = ['zero','one','two','three','four','five','six','seven','eight','nine','ten',
  'eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'];
const TENS = ['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'];

export function words(n) {
  if (n < 20) return ONES[n];
  if (n < 100) return TENS[Math.floor(n / 10)] + (n % 10 ? '-' + ONES[n % 10] : '');
  if (n < 1000) return ONES[Math.floor(n / 100)] + ' hundred' + (n % 100 ? ' and ' + words(n % 100) : '');
  return String(n);
}

const IRREG = { one: 'first', two: 'second', three: 'third', five: 'fifth',
                eight: 'eighth', nine: 'ninth', twelve: 'twelfth' };

function ordinal(n) {
  const w = words(n);
  const parts = w.split(/([ -])/);
  let last = parts.pop();
  last = IRREG[last] || (last.endsWith('y') ? last.slice(0, -1) + 'ieth' : last + 'th');
  return parts.join('') + last;
}

export function spokenFraction(n, d) {
  if (d === 2) return n === 1 ? 'one half' : `${words(n)} halves`;
  if (d === 4) return n === 1 ? 'one quarter' : `${words(n)} quarters`;
  const den = ordinal(d);
  return `${words(n)} ${n === 1 ? den : den + 's'}`;
}

export function toSpokenText(text) {
  return text
    .replace(/P\(not ([^)]+)\)/g, 'the probability of not $1')
    .replace(/P\(([^)]+)\)/g, 'the probability of $1')
    .replace(/(\d+)\/(\d+)/g, (_, n, d) => spokenFraction(+n, +d))
    .replace(/(\d+(?:\.\d+)?)%/g, '$1 percent')
    .replace(/×/g, ' times ').replace(/−/g, ' minus ').replace(/=/g, ' equals ')
    .replace(/′/g, ' complement')
    .replace(/\s{2,}/g, ' ');
}
```

Examples: `3/8` → "three eighths"; `1/12` → "one twelfth"; `27/50` → "twenty-seven fiftieths"; `P(gold) = 3/8` → "the probability of gold equals three eighths".

Unit tests cover denominators 2–200 (PRD §8.3 range).

### 10.4 Offline Pre-generation (`scripts/generate_audio.js`)

Same behaviour as the pipeline doc — `phrases` array → ElevenLabs → `public/assets/audio/` → auto-writes `src/utils/audioMap.js`, 500 ms rate limit — plus the spoken-form step:

```javascript
import fs from 'node:fs';
import path from 'node:path';
import 'dotenv/config';
import { toSpokenText } from '../src/utils/spokenText.js';
import { VOICE_ID, MODEL_ID, VOICE_SETTINGS } from '../src/utils/voiceConfig.js';

const API_KEY = process.env.ELEVENLABS_API_KEY || process.env.VITE_ELEVENLABS_API_KEY;
const OUT_DIR = 'public/assets/audio';

const phrases = [
  // Wonder
  { text: "At the World Youth Games Festival, a stall sign says: 'Spin the Golden Spinner — win 1 in every 2 spins!'", style: 'thinking' },
  { text: 'The spinner has 8 equal sections. Only 3 of them are gold. Is the sign telling the truth?', style: 'question' },
  // Story panels, concept cards, station instructions, feedback lines, reflect …
];

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '_').slice(0, 60).replace(/_+$/, '');

const map = {};
for (const [i, { text, style }] of phrases.entries()) {
  const file = `audio_${slug(text)}_${i}.mp3`;
  const out = path.join(OUT_DIR, file);
  if (!fs.existsSync(out)) {
    const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`, {
      method: 'POST',
      headers: { 'xi-api-key': API_KEY, 'Content-Type': 'application/json', Accept: 'audio/mpeg' },
      body: JSON.stringify({ text: toSpokenText(text), model_id: MODEL_ID,
                             voice_settings: VOICE_SETTINGS[style] }),
    });
    if (!res.ok) throw new Error(`ElevenLabs ${res.status} for: ${text}`);
    fs.writeFileSync(out, Buffer.from(await res.arrayBuffer()));
    await new Promise((r) => setTimeout(r, 500));
  }
  map[text] = `assets/audio/${file}`;   // BASE_URL-relative (see §3.2)
}

fs.writeFileSync('src/utils/audioMap.js',
  `// AUTO-GENERATED by scripts/generate_audio.js — do not edit\nexport const audioMap = ${JSON.stringify(map, null, 2)};\n`);
```

Skipping already-existing files avoids re-billing unchanged phrases.

### 10.5 Frontend Audio Engine (`utils/audio.js`)

Same public API as the reference: `say / ask / cheer / emphasize / think / celebrate / instruct`, `narrate(segments, enabled)`, `stopNarration()`, `playSFX(type)`. `getAudioUrl` extended with a session cache and the proxy:

```javascript
import { audioMap } from './audioMap.js';
import { toSpokenText } from './spokenText.js';

const sessionCache = new Map();   // key: `${style}|${text}` → blob URL
const inflight = new Map();       // de-duplicate concurrent requests

export async function getAudioUrl(text, style = 'statement') {
  if (audioMap[text]) return assetUrl(audioMap[text]);          // 1. static, zero latency
  const key = `${style}|${text}`;
  if (sessionCache.has(key)) return sessionCache.get(key);       // 2. already fetched
  if (inflight.has(key)) return inflight.get(key);

  const p = fetch(`${import.meta.env.BASE_URL}api/elevenlabs`, { // 3. dynamic via proxy
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text: toSpokenText(text), style }),
  })
    .then((r) => (r.ok ? r.blob() : Promise.reject(r.status)))
    .then((blob) => {
      const url = URL.createObjectURL(blob);
      sessionCache.set(key, url);
      return url;
    })
    .catch(() => null)                                            // silent fail → text still on screen
    .finally(() => inflight.delete(key));

  inflight.set(key, p);
  return p;
}
```

Preloading: while segment `i` plays, `getAudioUrl(segments[i+1])` is called (unchanged). In Practice, the **next question's** text is also prefetched while the current one is being answered, so dynamic audio is usually ready before the student clicks Next.

New SFX types added to `playSFX`: `'spin'` (rising sweep), `'dice'` (3 short clicks), `'coin'` (ping), plus reference `'click' | 'correct' | 'wrong'`.

### 10.6 Dynamic Audio Proxy (`api/elevenlabs.js`)

```javascript
// Vercel serverless function — key never shipped to the browser
import { VOICE_ID, MODEL_ID, VOICE_SETTINGS } from '../src/utils/voiceConfig.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  const { text, style } = req.body || {};
  if (typeof text !== 'string' || text.length > 600 || !VOICE_SETTINGS[style]) {
    return res.status(400).json({ error: 'Bad request' });
  }
  const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`, {
    method: 'POST',
    headers: { 'xi-api-key': process.env.ELEVENLABS_API_KEY,
               'Content-Type': 'application/json', Accept: 'audio/mpeg' },
    body: JSON.stringify({ text, model_id: MODEL_ID, voice_settings: VOICE_SETTINGS[style] }),
  });
  if (!r.ok) return res.status(502).end();
  res.setHeader('Content-Type', 'audio/mpeg');
  res.setHeader('Cache-Control', 'public, max-age=86400');
  res.send(Buffer.from(await r.arrayBuffer()));
}
```

> **Security note:** the pipeline doc's `VITE_ELEVENLABS_API_KEY` is fine for the **offline script**, but any `VITE_`-prefixed variable used in browser code is bundled into the public JavaScript. For production, the browser must only call the proxy; the key lives in the server env var `ELEVENLABS_API_KEY`. Add per-IP rate limiting at the proxy (e.g. 60 requests / 10 min) to cap cost, since every practice question triggers a dynamic request.

If intelliasg.com hosting cannot run serverless functions, set `VITE_TTS_PROXY_URL` to a separately hosted proxy; the engine reads it in place of `BASE_URL + 'api/elevenlabs'`.

### 10.7 Audio Cleanup (`scripts/clean_audio.js`)

Unchanged from the pipeline doc: import `audioMap.js`, delete any `.mp3` in `public/assets/audio/` not referenced.

### 10.8 Narration Scripts & 1:1 Parity (`utils/narration.js`)

```javascript
import { say, ask, think, instruct, emphasize } from './audio.js';
import { STORY_PANELS } from '../data/storyContent.js';

export const wonderNarration = () => [
  think("At the World Youth Games Festival, a stall sign says: 'Spin the Golden Spinner — win 1 in every 2 spins!'"),
  ask('The spinner has 8 equal sections. Only 3 of them are gold. Is the sign telling the truth?'),
];

export const getStoryNarration = (i) => STORY_PANELS[i].paragraphs.map(say);

export const stationAConceptNarration = () => [
  say('Theoretical probability is what should happen. Experimental probability is what actually happens when you run trials.'),
  emphasize('The more trials you run, the closer the experimental result gets to the theoretical one.'),
];

export const questionNarration = (q) => [ask(q.questionText)];   // dynamic path
```

Rules:
- UI components render text **from the same data objects** (`storyContent.js`, `stationContent.js`) that `narration.js` reads → parity by construction
- `scripts/check_parity.js` asserts every static string passed to a helper in `narration.js` exists in `phrases` (CI fails otherwise)
- Titles/headings are never passed to helpers

Component wiring (unchanged pattern):

```javascript
useEffect(() => {
  if (audioEnabled) narrate(wonderNarration(), true);
  return () => stopNarration();
}, [audioEnabled]);
```

---

## 11. Gamification Implementation

### 11.1 XP (`utils/scoring.js`)

```javascript
export function calcXP(attempt, usedHint, streak, simplified = true) {
  const base = attempt === 1 ? 10 : usedHint ? 5 : 7;
  const streakBonus = streak >= 5 ? 5 : 0;
  const simplifyBonus = simplified ? 2 : 0;
  return base + streakBonus + simplifyBonus;
}
```

### 11.2 Stars & Unlocks

```javascript
export function calcStars(correct) {
  if (correct >= 9) return 3;
  if (correct >= 7) return 2;
  if (correct >= 6) return 1;   // unlock gate
  return 0;
}
export const canUnlockWorld = (score) => score !== null && score >= 6;
export const calcTotalStars = (scores) =>
  scores.reduce((sum, s) => sum + (s !== null ? calcStars(s) : 0), 0);
export const hasBonusCase = (score) => calcStars(score ?? 0) === 3;
```

> The reference's code gates at ≥5 while its PRD says ≥6. This module uses **≥6 in both** documents and code.

Bonus Case: 3 extra Hard questions generated with `deriveSeed(sessionSeed, 100 + world, attempt)`; correct answers give XP but don't change `worldScores`.

### 11.3 Badge Engine (`utils/badgeEngine.js`)

```javascript
export const BADGES = [
  { id: 'chance_detective', icon: '🕵️', name: 'Chance Detective',
    check: (s) => s.phaseComplete.wonder && s.phaseComplete.story },
  { id: 'lab_scientist', icon: '🧪', name: 'Lab Scientist',
    check: (s) => s.simStationsComplete.every(Boolean) },
  { id: 'large_numbers', icon: '📈', name: 'Law of Large Numbers',
    check: (s) => s.bigRunDone },
  { id: 'tree_climber', icon: '🌳', name: 'Tree Climber',
    check: (s) => (s.typeCorrect.tree_independent || 0) >= 5 },
  { id: 'venn_master', icon: '⭕', name: 'Venn Master',
    check: (s) => (s.typeCorrect.venn || 0) + (s.typeCorrect.two_way_table || 0) >= 5 },
  { id: 'perfect_odds', icon: '💎', name: 'Perfect Odds',
    check: (s) => s.worldScores.some((w) => w === 10) },
  { id: 'streak_star', icon: '🔥', name: 'Streak Star',
    check: (s) => s.maxStreak >= 10 },
  { id: 'global_ranger', icon: '🌍', name: 'Global Ranger',
    check: (s) => Object.values(s.phaseComplete).every(Boolean) },
];

export const checkNewBadges = (s) =>
  BADGES.filter((b) => !s.badges.includes(b.id) && b.check(s)).map((b) => b.id);
```

`checkNewBadges` runs after every state-changing action that can satisfy a condition (`ANSWER_QUESTION`, `UPDATE_SIM_STATIONS`, `BIG_RUN_DONE`, `SET_PHASE`).

---

## 12. CSS & Animation (extends reference `index.css`)

Copy the reference `index.css` (body background, scrollbar, `.glass-panel`, `.glass-card`, `.glow-gold`, `.btn-journey`, etc.) and `tailwind.config.js` unchanged, then add:

```css
@keyframes bounceIn { 0%{transform:scale(.3);opacity:0} 50%{transform:scale(1.05);opacity:1} 70%{transform:scale(.9)} 100%{transform:scale(1)} }
@keyframes shake { 0%,100%{transform:translateX(0)} 20%{transform:translateX(-8px)} 40%{transform:translateX(8px)} 60%{transform:translateX(-6px)} 80%{transform:translateX(6px)} }
@keyframes floatUp { 0%{transform:translateY(0) scale(1);opacity:1} 100%{transform:translateY(-60px) scale(1.5);opacity:0} }
@keyframes slideInUp { from{transform:translateY(30px);opacity:0} to{transform:translateY(0);opacity:1} }

/* New for probability */
@keyframes diceTumble {
  0%   { transform: rotateX(0) rotateY(0); }
  50%  { transform: rotateX(360deg) rotateY(180deg) translateY(-12px); }
  100% { transform: rotateX(720deg) rotateY(360deg); }
}
@keyframes coinFlip { 0%{transform:rotateY(0)} 100%{transform:rotateY(var(--flip-end,1800deg))} }
@keyframes branchGlow { from{stroke-dashoffset:var(--len)} to{stroke-dashoffset:0} }
@keyframes cellPulse { 0%,100%{box-shadow:0 0 0 0 rgba(251,191,36,.5)} 50%{box-shadow:0 0 0 8px rgba(251,191,36,0)} }
@keyframes regionFill { from{fill-opacity:0} to{fill-opacity:.35} }

.spinner-wheel { transition: transform 2.2s cubic-bezier(0.17, 0.67, 0.21, 1); }

@media (prefers-reduced-motion: reduce) {
  .spinner-wheel { transition-duration: .3s; }
  [class*="animate-"], .dice, .coin { animation-duration: .01ms !important; }
}
```

---

## 13. Component Prop Contracts

| Component | Props | Notes |
|---|---|---|
| `ProgressMap` | `{ currentPhase, onSelectPhase, phaseComplete, audioEnabled, onToggleAudio }` | Same as reference; Practice step disabled until `phaseComplete.simulate` |
| `BottomNavBar` | `{ xp, streak, totalStars, unlockedBadges, numberFormat, onCycleNumberFormat, onOpenBadges }` | Format pill shows `½` / `0.5` / `%` |
| `Mascot` | `{ mood, size }` | Moods: idle, curious, happy, thinking, celebrating, encouraging |
| `ConceptCard` | `{ title, paragraphs, example, visual, onContinue }` | |
| `Spinner` | `{ sectors, size?, result?, spinning, onSpinEnd }` | |
| `Dice` | `{ value, rolling, size? }` | |
| `Coin` | `{ face: 'H'\|'T', flipping }` | |
| `MarbleBag` | `{ counts, drawn?, onDraw? }` | |
| `FrequencyChart` | `{ history, theoretical, maxTrials }` | |
| `TreeDiagram` | `{ stages, mode, highlight?, onFill?, numberFormat }` | |
| `SampleSpaceGrid` | `{ rows, cols, cellLabel, selectable, selected, onToggle, reveal? }` | |
| `TwoWayTable` | `{ rowLabels, colLabels, cells, highlight?, mode }` | Totals computed |
| `VennDiagram` | `{ labels, onlyA, onlyB, both, neither, highlight?, mode }` | |
| `ProbabilityScale` | `{ value: Fraction, numberFormat }` | |
| `FractionPad` | `{ onSubmit(raw), allowModes: ['fraction','decimal','percent'] }` | |
| `QuestionRenderer` | `{ question, attempt, onAnswer({ raw, isCorrect, simplified, misconception }), numberFormat }` | |
| `HintOverlay` | `{ question, attempt, misconception? }` | Targeted Hint 1 when misconception matched |
| `FeedbackOverlay` | `{ isCorrect, xpEarned, explanation?, onContinue }` | |
| `WorldMap` | `{ worldScores, currentWorld, onSelectWorld, onRetryWorld }` | Lock icons, stars, Bonus Case flag |
| `BadgePanel` | `{ badges, newBadgeId?, onClose }` | |

---

## 14. Performance Requirements

| Metric | Target |
|---|---|
| Initial load (production build) | < 2 s on 4G / classroom Wi-Fi |
| First meaningful paint | < 1 s |
| Animation frame rate (spinner, dice, chart) | 60 fps |
| 1,000-trial run | Completes in ≤ 1.5 s with no dropped input |
| `buildWorld()` time | < 20 ms per world |
| Memory | < 70 MB |
| JS bundle (gzipped, excl. audio) | < 600 KB |
| Lighthouse Performance / Accessibility | ≥ 90 / ≥ 90 |
| Pre-generated audio latency | ~0 ms (static .mp3) |
| Dynamic audio latency | < 2 s; prefetched one question ahead |
| Story images | WebP/PNG ≤ 250 KB each, lazy-loaded after panel 1 |

---

## 15. Browser & Device Support

| Environment | Support |
|---|---|
| Chrome 110+ (desktop) | Full |
| Edge 110+ | Full |
| Firefox 110+ | Full |
| Safari 15+ (Mac / iPad) | Full (audio unlocked on first user tap) |
| Android Chrome | Full |
| iOS Safari 15+ | Full (audio unlocked on first user tap) |
| IE 11 | Not supported |

Primary test devices: desktop Chrome 1280 px+, iPad 768 px touch, 375 px phone.

---

## 16. Quality & Testing Standards

**Unit tests**
- `fraction.js`: reduction, add/sub/mul, equality, negatives, zero denominator guard
- `probabilityMath.js`: complement, both "or" rules, independent "and", at-least-one, exactly-one, `drawTwo` (checked against brute-force enumeration)
- `spokenText.js`: every denominator 2–200, percentages, `P(...)` patterns
- `answerCheck.js`: equivalent fractions, decimals at 3 d.p., percents at 1 d.p., > 1 guard, garbage input

**Generator property tests (critical)**
- For each of the 10 generators × 3 difficulties: generate 10,000 questions and assert: correct answer is a valid probability (or valid count/choice); answer matches an independent brute-force computation (enumerate the sample space); options contain exactly one correct and are unique; text contains no `undefined`/`NaN`; ranges respect PRD §8.3
- **Randomization integrity:** 10,000 `buildWorld(seed, w, 0)` calls with random seeds → no two identical question sets; same seed → identical set (resume determinism); `attempt` +1 → different set

**Component tests**
- Snapshot tests for Spinner, TreeDiagram, SampleSpaceGrid, VennDiagram, TwoWayTable, FrequencyChart at mobile/desktop sizes
- Learn-first gate: Practice cannot be entered before all 3 stations are complete

**Audio**
- `check_parity.js` in CI (narration ↔ phrases)
- Proxy: rejects non-POST, oversize text, unknown style; never exposes the key
- Manual listening pass on all pre-generated phrases and a sample of 50 generated questions (fractions spoken correctly)

**Accessibility**
- Lighthouse + axe automated pass on all 6 phases
- Manual keyboard-only run through every station and question format
- Colour-blind simulation (protanopia, deuteranopia) on spinners, Venn and grids

**Content review**
- A maths teacher reviews 5 random sessions (500 questions) for wording clarity, cultural appropriateness and the no-gambling guardrail before launch

---

**Document Version:** 1.0 | December 2026
**Product:** Intellia — Grade 8 Math, Probability Problem Solving
**Lesson Title:** ChanceQuest — The Golden Spinner Mystery
**Reference UI:** https://grade5-time-intervals.vercel.app/
**Reference Repo:** https://github.com/p1pachare-cloud/Grade5-Time-Intervals
**Audio Pipeline:** ElevenLabs (Alice, `Xb7hH8MSUJpSbSDYk0k2`, `eleven_multilingual_v2`) — per `audio_generation_pipeline.md`
**Parent Course Page:** https://intelliasg.com/courses/grade-3-math
**Lesson URL:** https://intelliasg.com/courses/grade-3-math/lessons/probability-problem-solving/
