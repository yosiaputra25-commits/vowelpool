// Board building and grading for VOWELPOOL.
//
// A board turns each target word into a row of cells: consonants are fixed
// letters, vowels become slots numbered by their order in the word — the
// first vowel of every row is column 1, the second is column 2, the third
// is column 3. A "pick" is the vowel chosen for one column; it fills that
// column in every row at once.
//
// Grading, per row, the moment all of the row's own slots are filled:
//   green — the row spells exactly its clued word
//   amber — the row spells a different real word (it still counts as solved)
//   red   — the row spells no word in the dictionary
// A row with an unfilled slot is 'open' and carries no colour.

import { isWord } from './words.js';

const VOWELS = 'AEIOU';

export function buildBoard(puzzle) {
  const rows = puzzle.rows.map((row) => {
    let nextColumn = 0;
    const cells = [...row.word].map((ch) =>
      VOWELS.includes(ch) ? { slot: nextColumn++ } : { ch },
    );
    return { word: row.word, emoji: row.emoji, tag: row.tag, cells, slotCount: nextColumn };
  });
  const columns = Math.max(...rows.map((row) => row.slotCount));
  return { name: puzzle.name, rows, columns };
}

export function fillRow(row, picks) {
  return row.cells
    .map((cell) => (cell.slot === undefined ? cell.ch : picks[cell.slot] ?? ''))
    .join('');
}

export function gradeRow(row, picks) {
  const hasOpenSlot = row.cells.some(
    (cell) => cell.slot !== undefined && !picks[cell.slot],
  );
  if (hasOpenSlot) return 'open';
  const text = fillRow(row, picks);
  if (text === row.word) return 'green';
  return isWord(text) ? 'amber' : 'red';
}

export function gradeBoard(board, picks) {
  const grades = board.rows.map((row) => gradeRow(row, picks));
  const allColumnsSet = picks.length === board.columns && picks.every((pick) => pick);
  const solved = grades.every((grade) => grade === 'green' || grade === 'amber');
  return { grades, allColumnsSet, solved };
}

export function rowPoints(grade) {
  if (grade === 'green') return 100;
  if (grade === 'amber') return 50;
  return 0;
}
