export const STATIONS = [
  {
    id: 'chance_machine',
    icon: '🎲',
    tag: 'Station A · Concrete',
    name: 'Chance Machine',
    desc: 'Predict, run up to 1,000 live trials, and watch relative frequency converge on theory.',
    concept: {
      title: 'Theoretical vs Experimental Probability',
      paragraphs: [
        'Theoretical probability is what should happen. Experimental probability is what actually happens when you run trials.',
        'The more trials you run, the closer the experimental result gets to the theoretical one.',
      ],
      instruction: 'Make a prediction first. Then run the trials and watch the line on the chart.',
      example: {
        problem: 'A spinner has 3 gold sections out of 8 equal sections.',
        steps: [
          'Theoretical P(gold) = 3/8 = 0.375.',
          'In 10 spins you might get 6 golds (0.60) — small runs are streaky.',
          'In 1,000 spins, relative frequency settles near 0.375!',
        ],
      },
    },
  },
  {
    id: 'outcome_mapper',
    icon: '🌳',
    tag: 'Station B · Pictorial',
    name: 'Outcome Mapper',
    desc: 'Build tree diagrams, tap two-dice grids, and sort visitors into Venn diagrams.',
    concept: {
      title: 'Mapping Every Possible Outcome',
      paragraphs: [
        'A sample space is the list of every possible outcome.',
        'Tree diagrams, grids, tables and Venn diagrams help you count outcomes without missing any or counting any twice.',
      ],
      instruction: 'Fill the diagram, select matching outcomes, and check the count.',
      example: {
        problem: 'Toss a coin and roll a 6-sided dice.',
        steps: [
          '2 coin outcomes × 6 dice outcomes = 12 total outcomes.',
          'Only (Heads, 6) gives both: P(Heads and 6) = 1/12.',
        ],
      },
    },
  },
  {
    id: 'rule_forge',
    icon: '⚗️',
    tag: 'Station C · Abstract',
    name: 'Rule Forge',
    desc: 'Pick the right probability rule and forge the exact fraction equation.',
    concept: {
      title: 'Choosing the Right Probability Rule',
      paragraphs: [
        'Every probability problem uses a rule. For not, subtract from one. For or with no overlap, add. For or with an overlap, add then subtract the overlap.',
        'For and with independent events, multiply. Without replacement, change the second fraction.',
      ],
      instruction: 'Choose the matching rule card, then enter the final probability.',
      example: {
        problem: 'P(rain) = 0.35. What is P(no rain)?',
        steps: [
          'Rule: Complement → 1 − P(A).',
          '1 − 0.35 = 0.65 (or 13/20).',
        ],
      },
    },
  },
];

