export const BADGES = [
  {
    id: 'chance_detective',
    icon: '🕵️',
    label: '🕵️ Chance Detective',
    name: 'Chance Detective',
    description: 'Complete Wonder and Story phases',
    check: (s) => Boolean(s.phaseComplete?.wonder && s.phaseComplete?.story),
  },
  {
    id: 'lab_scientist',
    icon: '🧪',
    label: '🧪 Lab Scientist',
    name: 'Lab Scientist',
    description: 'Complete all 3 Simulation stations',
    check: (s) => Array.isArray(s.simStationsComplete) && s.simStationsComplete.every(Boolean),
  },
  {
    id: 'large_numbers',
    icon: '📈',
    label: '📈 Law of Large Numbers',
    name: 'Law of Large Numbers',
    description: 'Run a 1,000-trial simulation in Station A',
    check: (s) => Boolean(s.bigRunDone),
  },
  {
    id: 'tree_climber',
    icon: '🌳',
    label: '🌳 Tree Climber',
    name: 'Tree Climber',
    description: 'Solve 5 tree-diagram questions correctly',
    check: (s) => (s.typeCorrect?.tree_independent || 0) >= 5,
  },
  {
    id: 'venn_master',
    icon: '⭕',
    label: '⭕ Venn Master',
    name: 'Venn Master',
    description: 'Solve 5 Venn or two-way table questions correctly',
    check: (s) => (s.typeCorrect?.venn || 0) + (s.typeCorrect?.two_way_table || 0) >= 5,
  },
  {
    id: 'perfect_odds',
    icon: '💎',
    label: '💎 Perfect Odds',
    name: 'Perfect Odds',
    description: 'Score 10/10 in any world',
    check: (s) => Array.isArray(s.worldScores) && s.worldScores.some((w) => w === 10),
  },
  {
    id: 'streak_star',
    icon: '🔥',
    label: '🔥 Streak Star',
    name: 'Streak Star',
    description: 'Reach a streak of 10 correct answers in a row',
    check: (s) => (s.maxStreak || 0) >= 10,
  },
  {
    id: 'global_ranger',
    icon: '🌍',
    label: '🌍 Global Ranger',
    name: 'Global Ranger',
    description: 'Complete all phases of ChanceQuest',
    check: (s) =>
      Boolean(
        s.phaseComplete?.wonder &&
          s.phaseComplete?.story &&
          s.phaseComplete?.simulate &&
          s.phaseComplete?.practice &&
          s.phaseComplete?.reflect
      ),
  },
];

export const checkNewBadges = (s) =>
  BADGES.filter((b) => !(s.badges || []).includes(b.id) && b.check(s)).map((b) => b.id);

