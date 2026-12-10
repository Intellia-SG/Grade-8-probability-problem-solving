export const NAMES = [
  'John', 'Mike', 'Sarah', 'Emma', 'Liam', 'Sofia', 'Noah', 'Aisha', 'Carlos', 'Yuki',
  'Priya', 'Ravi', 'Chloe', 'Diego', 'Fatima', 'Lucas', 'Mei', 'Omar', 'Hannah', 'Kenji',
];

export const CITIES = [
  'London', 'New York', 'Paris', 'Tokyo', 'Sydney',
  'Cairo', 'Rio de Janeiro', 'Cape Town', 'Mumbai', 'Reykjavik',
];

export const BAG_OBJECTS = ['marbles', 'tokens', 'counters', 'pens', 'badges', 'gems'];

export const COLOURS = [
  { name: 'gold', hex: '#fbbf24' },
  { name: 'cyan', hex: '#06b6d4' },
  { name: 'emerald', hex: '#10b981' },
  { name: 'rose', hex: '#f43f5e' },
  { name: 'indigo', hex: '#6366f1' },
  { name: 'amber', hex: '#f59e0b' },
  { name: 'purple', hex: '#a855f7' },
];

export const EVENT_PAIRS = [
  { id: 'tokyo_train', city: 'Tokyo', a: 'Shinkansen train arrives on time', b: 'the sky is sunny' },
  { id: 'london_bus', city: 'London', a: 'red bus arrives early', b: 'the museum stall is open' },
  { id: 'paris_cafe', city: 'Paris', a: 'dice roll is even', b: 'the coin lands on heads' },
  { id: 'sydney_ferry', city: 'Sydney', a: 'harbour ferry is on schedule', b: 'the wind is calm' },
  { id: 'cairo_quiz', city: 'Cairo', a: 'team wins the morning round', b: 'they draw a gold badge' },
  { id: 'rio_parade', city: 'Rio de Janeiro', a: 'percussion team plays first', b: 'the banner is green' },
  { id: 'mumbai_cricket', city: 'Mumbai', a: 'team wins the coin toss', b: 'the pitch is dry' },
  { id: 'reykjavik_aurora', city: 'Reykjavik', a: 'sky is clear tonight', b: 'solar activity is high' },
];

export const COMPLEMENT_EVENTS = [
  { id: 'rain', text: 'it rains tomorrow', notText: 'it does not rain tomorrow' },
  { id: 'win', text: 'the festival team wins the match', notText: 'the team does not win the match' },
  { id: 'train', text: 'the express train arrives on time', notText: 'the train is not on time' },
  { id: 'gold_spin', text: 'the spinner lands on gold', notText: 'the spinner does not land on gold' },
  { id: 'pass_gate', text: 'the robot clears the obstacle', notText: 'the robot does not clear the obstacle' },
  { id: 'bus_seat', text: 'a visitor gets a window seat', notText: 'the visitor does not get a window seat' },
  { id: 'prize_draw', text: 'a ticket wins a star badge', notText: 'the ticket does not win a star badge' },
  { id: 'clear_sky', text: 'the observatory sky is clear', notText: 'the sky is not clear' },
];

export const SURVEY_THEMES = [
  {
    id: 'transport_session',
    rowLabels: ['Bus', 'Train'],
    colLabels: ['Morning', 'Afternoon'],
    unit: 'visitors',
  },
  {
    id: 'club_grade',
    rowLabels: ['Robotics', 'Drama'],
    colLabels: ['Year 8', 'Year 9'],
    unit: 'students',
  },
  {
    id: 'snack_drink',
    rowLabels: ['Juice', 'Water'],
    colLabels: ['Apple', 'Pretzel'],
    unit: 'guests',
  },
  {
    id: 'sport_season',
    rowLabels: ['Cricket', 'Football'],
    colLabels: ['Indoor', 'Outdoor'],
    unit: 'players',
  },
];

export const VENN_THEMES = [
  { a: 'Chess Arena', b: 'Robot Rally' },
  { a: 'Puzzle Dome', b: 'Coding Lab' },
  { a: 'Art Tent', b: 'Music Stage' },
  { a: 'Math Relay', b: 'Science Quiz' },
  { a: 'Archery', b: 'Climbing Wall' },
  { a: 'Photography', b: 'Astronomy' },
];

export const GRID_RULES = [
  { id: 'sum_eq', label: (k) => `the sum is ${k}`, test: (i, j, k) => i + j === k, params: [5, 6, 7, 8, 9, 10] },
  { id: 'double', label: () => 'both dice show the same number (a double)', test: (i, j) => i === j, params: [0] },
  { id: 'sum_gt', label: (k) => `the sum is greater than ${k}`, test: (i, j, k) => i + j > k, params: [8, 9, 10] },
  { id: 'prod_even', label: () => 'the product of the two numbers is even', test: (i, j) => (i * j) % 2 === 0, params: [0] },
  { id: 'at_least_one_6', label: () => 'at least one dice shows a 6', test: (i, j) => i === 6 || j === 6, params: [0] },
  { id: 'diff_eq', label: (k) => `the difference between the numbers is ${k}`, test: (i, j, k) => Math.abs(i - j) === k, params: [1, 2, 3] },
];

