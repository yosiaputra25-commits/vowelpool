// The eight hand-tuned puzzles of a VOWELPOOL run, easiest first.
//
// Every row is one target word with an emoji clue and a category tag. The
// board builder turns each target into a skeleton: consonants stay visible,
// vowels become slots, and the slots line up in columns by their order in
// the word (first vowel = column 1, second = column 2, third = column 3).
// One vowel chosen for a column fills that column in every row at once, so
// the rows of a puzzle are tuned to share their opening vowels: puzzle 1 is
// all A-words, the last puzzle needs A-A-A down its three columns.
//
// A puzzle is solved when every row spells a real word — the clued word
// scores full points (green), any other real word scores half (amber).

export const PUZZLES = [
  {
    name: 'First dip',
    rows: [
      { word: 'CAT', emoji: '🐱', tag: 'pet' },
      { word: 'BAT', emoji: '🦇', tag: 'animal' },
      { word: 'JAM', emoji: '🍓', tag: 'food' },
    ],
  },
  {
    name: 'Round the pond',
    rows: [
      { word: 'DOG', emoji: '🐶', tag: 'pet' },
      { word: 'FOX', emoji: '🦊', tag: 'animal' },
      { word: 'FROG', emoji: '🐸', tag: 'animal' },
      { word: 'TOP', emoji: '🪀', tag: 'toy' },
    ],
  },
  {
    name: 'Breakfast',
    rows: [
      { word: 'BED', emoji: '🛏️', tag: 'furniture' },
      { word: 'EGG', emoji: '🥚', tag: 'food' },
      { word: 'NET', emoji: '🥅', tag: 'sport' },
      { word: 'BEE', emoji: '🐝', tag: 'insect' },
    ],
  },
  {
    name: 'Party table',
    rows: [
      { word: 'CAKE', emoji: '🎂', tag: 'food' },
      { word: 'TAPE', emoji: '📼', tag: 'object' },
      { word: 'GAME', emoji: '🎮', tag: 'play' },
      { word: 'CAT', emoji: '🐱', tag: 'pet' },
      { word: 'MAP', emoji: '🗺️', tag: 'paper' },
    ],
  },
  {
    name: 'At home',
    rows: [
      { word: 'HOME', emoji: '🏠', tag: 'place' },
      { word: 'BONE', emoji: '🦴', tag: 'body' },
      { word: 'NOSE', emoji: '👃', tag: 'body' },
      { word: 'ROSE', emoji: '🌹', tag: 'flower' },
      { word: 'DOG', emoji: '🐶', tag: 'pet' },
    ],
  },
  {
    name: 'Safari',
    rows: [
      { word: 'LION', emoji: '🦁', tag: 'animal' },
      { word: 'IRON', emoji: '🧲', tag: 'metal' },
      { word: 'DINO', emoji: '🦕', tag: 'animal' },
      { word: 'PIG', emoji: '🐷', tag: 'animal' },
      { word: 'FISH', emoji: '🐟', tag: 'animal' },
    ],
  },
  {
    name: 'In the woods',
    rows: [
      { word: 'BEAR', emoji: '🐻', tag: 'animal' },
      { word: 'LEAF', emoji: '🍃', tag: 'tree' },
      { word: 'FLEA', emoji: '🪲', tag: 'insect' },
      { word: 'ELK', emoji: '🫎', tag: 'animal' },
      { word: 'NEST', emoji: '🪹', tag: 'bird home' },
    ],
  },
  {
    name: 'Tropics',
    rows: [
      { word: 'BANANA', emoji: '🍌', tag: 'fruit' },
      { word: 'PAPAYA', emoji: '🏝️', tag: 'fruit' },
      { word: 'PANDA', emoji: '🐼', tag: 'animal' },
      { word: 'SALSA', emoji: '💃', tag: 'dance' },
      { word: 'CAT', emoji: '🐱', tag: 'pet' },
    ],
  },
];
