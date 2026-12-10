export const STORY_PANELS = [
  {
    id: 'panel1',
    title: 'The Global Chance Detectives Unite',
    location: 'World Youth Games Festival 🌍',
    visualType: 'teamUnite',
    image: 'assets/images/story/panel1.jpg',
    paragraphs: [
      "Twelve students from around the world met at the World Youth Games Festival. When they saw the Golden Spinner sign, John said, 'Win one in every two spins? Let's check that.' The Global Chance Detectives were born.",
    ],
    keyIdea: 'Probability measures how likely an event is, from 0 (impossible) to 1 (certain).',
  },
  {
    id: 'panel2',
    title: 'Counting Every Equal Section',
    location: 'London Stall 🇬🇧',
    visualType: 'theoreticalSpinner',
    image: 'assets/images/story/panel2.jpg',
    paragraphs: [
      "Sarah counted the sections. 'There are 8 equal sections and 3 are gold. So the theoretical probability of gold is 3 out of 8.' Emma wrote it down: P(gold) = 3/8, which is 0.375, or 37.5%.",
    ],
    keyIdea: 'Theoretical probability = favourable outcomes ÷ total equally likely outcomes.',
  },
  {
    id: 'panel3',
    title: 'Twenty Spins vs Four Hundred Spins',
    location: 'Cape Town Trial Tent 🇿🇦',
    visualType: 'lawOfLargeNumbers',
    image: 'assets/images/story/panel3.jpg',
    paragraphs: [
      "Mike spun 20 times and got gold 11 times. 'That's 11/20 — more than half! The sign is right!' Yuki shook her head. 'Twenty spins is not enough evidence.' After 400 spins they had 148 golds — about 0.37, very close to 3/8.",
    ],
    keyIdea: 'Experimental probability (relative frequency) = times event happened ÷ number of trials. More trials → closer to theory.',
  },
  {
    id: 'panel4',
    title: 'The Paris Tree Diagram',
    location: 'Paris Dice Café 🇫🇷',
    visualType: 'parisTree',
    image: 'assets/images/story/panel4.jpg',
    paragraphs: [
      "At the Paris stall, Aisha tossed a coin and Carlos rolled a dice. They drew a tree diagram and found 12 equally likely outcomes. Only one of them was heads and a six, so the probability is 1/12.",
    ],
    keyIdea: 'Tree diagrams show every outcome. For independent events, multiply along the branches: 1/2 × 1/6 = 1/12.',
  },
  {
    id: 'panel5',
    title: "Don't Count the Overlap Twice!",
    location: 'Rio Survey Pavilion 🇧🇷',
    visualType: 'rioVenn',
    image: 'assets/images/story/panel5.jpg',
    paragraphs: [
      "Priya surveyed 40 visitors. 22 played Robot Soccer, 15 played Puzzle Dome, and 7 played both. Ravi drew a Venn diagram. 'If we just add 22 and 15, we count those 7 people twice!' So 30 out of 40 visitors played at least one game.",
    ],
    keyIdea: 'Venn diagrams & two-way tables organise data. For "or", subtract the overlap: P(A or B) = P(A) + P(B) − P(A and B).',
  },
  {
    id: 'panel6',
    title: "Liam's Mystery Bag — Case Closed!",
    location: 'Reykjavik Finale 🇮🇸',
    visualType: 'mysteryBag',
    image: 'assets/images/story/panel6.jpg',
    paragraphs: [
      "Liam's final mystery bag held 5 red and 3 blue tokens. He took two tokens without putting the first one back. Sofia said, 'After one red is taken, only 4 reds and 7 tokens are left.' So P(both red) = 5/8 × 4/7 = 5/14. Case closed, detectives!",
    ],
    keyIdea: 'Without replacement, the second probability changes because the total goes down.',
  },
];

