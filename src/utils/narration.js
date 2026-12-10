import { say, ask, think, celebrate, cheer, instruct, emphasize } from './audio.js';
import { STORY_PANELS } from '../data/storyContent.js';
import { STATIONS } from '../data/stationContent.js';

export const introNarration = () => [
  say("Welcome to ChanceQuest! Let's predict, simulate, and prove with probability!"),
];

export const wonderNarration = () => [
  think("At the World Youth Games Festival, a stall sign says: 'Spin the Golden Spinner — win 1 in every 2 spins!'"),
  ask('The spinner has 8 equal sections. Only 3 of them are gold. Is the sign telling the truth?'),
];

export const getStoryNarration = (panelIndex) => {
  const panel = STORY_PANELS[panelIndex];
  if (!panel) return [];
  return panel.paragraphs.map((p) => say(p));
};

export const stationConceptNarration = (stationIndex) => {
  const st = STATIONS[stationIndex];
  if (!st) return [];
  return [
    ...st.concept.paragraphs.map((p, i) => (i === st.concept.paragraphs.length - 1 ? emphasize(p) : say(p))),
    instruct(st.concept.instruction),
  ];
};

export const questionNarration = (q) => (q?.questionText ? [ask(q.questionText)] : []);

export const correctNarration = () => [
  celebrate('Case solved! Your probability is spot on!'),
];

export const incorrectNarration = () => [
  cheer('Not quite, detective. Check your evidence again.'),
];

export const reflectNarration = () => [
  think("Design your own fair festival game. What is the chance of winning, and how do you know it's fair?"),
];

