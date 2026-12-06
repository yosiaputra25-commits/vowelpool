// VOWELPOOL — the run: eight puzzles, three hearts each, one shared pool
// of vowels. This module owns the game state and the flow between the
// start, play and end screens; board.js grades, render.js draws, input.js
// listens.
//
// Shot states for the maker's screenshots (real renders of this same code):
//   ?shot=start · ?shot=play · ?shot=end

import { PUZZLES } from './puzzles.js';
import { buildBoard, gradeBoard, fillRow, rowPoints } from './board.js';
import { renderStart, renderPlay, renderEnd, drawLinks } from './render.js';
import { attachInput } from './input.js';

const root = document.getElementById('app');
const status = document.getElementById('status');

const state = {
  screen: 'start',
  idx: 0,
  board: null,
  picks: [],
  selected: 0,
  hearts: 3,
  score: 0,
  results: [],
  phase: 'playing', // 'playing' | 'won' | 'failed'
  panelText: '',
};

function announce(text) {
  if (status) status.textContent = text;
}

function currentGrades() {
  return gradeBoard(state.board, state.picks);
}

function draw() {
  if (state.screen === 'start') {
    const demo = buildBoard(PUZZLES[0]);
    renderStart(root, demo, gradeBoard(demo, ['A']).grades, ['A']);
  } else if (state.screen === 'play') {
    renderPlay(root, {
      board: state.board,
      grades: currentGrades().grades,
      picks: state.picks,
      selected: state.selected,
      hearts: state.hearts,
      score: state.score,
      idx: state.idx,
      total: PUZZLES.length,
      phase: state.phase,
      panelText: state.panelText,
    });
  } else {
    renderEnd(root, {
      score: state.score,
      stars: starCount(state.score),
      results: state.results,
    });
  }
  requestAnimationFrame(() => {
    const wrap = root.querySelector('.boardwrap');
    if (wrap) drawLinks(wrap);
  });
}

function starCount(score) {
  const max = PUZZLES.reduce((sum, p) => sum + p.rows.length * 100 + 150, 0);
  if (score >= max * 0.8) return 3;
  if (score >= max * 0.5) return 2;
  return score > 0 ? 1 : 0;
}

function startPuzzle(idx) {
  state.idx = idx;
  state.board = buildBoard(PUZZLES[idx]);
  state.picks = new Array(state.board.columns).fill(null);
  state.selected = 0;
  state.hearts = 3;
  state.phase = 'playing';
  state.panelText = '';
  state.screen = 'play';
  draw();
  announce(`Puzzle ${idx + 1} of ${PUZZLES.length}: ${state.board.name}`);
}

function finishPuzzle() {
  const { grades } = currentGrades();
  const greens = grades.filter((g) => g === 'green').length;
  const ambers = grades.filter((g) => g === 'amber').length;
  const rowScore = grades.reduce((sum, g) => sum + rowPoints(g), 0);
  const heartBonus = state.phase === 'won' ? state.hearts * 50 : 0;
  const points = rowScore + heartBonus;
  state.score += points;
  state.results.push({ name: state.board.name, greens, ambers, points });
  const words = state.board.rows.map((row) => fillRow(row, state.picks) || row.word).join(' · ');
  state.panelText =
    state.phase === 'won'
      ? `${words} — ${greens} clued ×100 + ${ambers} other words ×50 + ${state.hearts} hearts ×50 = ${points} points.`
      : `The clued words were ${state.board.rows.map((r) => r.word).join(' · ')}. Your rows still earned ${points} points.`;
  draw();
  announce(state.panelText);
}

function evaluate() {
  if (state.phase !== 'playing') return;
  const { grades, allColumnsSet, solved } = currentGrades();
  if (solved) {
    state.phase = 'won';
    finishPuzzle();
    return;
  }
  if (allColumnsSet && grades.includes('red')) {
    state.hearts -= 1;
    if (state.hearts <= 0) {
      state.hearts = 0;
      state.phase = 'failed';
      finishPuzzle();
      return;
    }
    draw();
    announce(`Not a word somewhere — ${state.hearts} hearts left. Change a column!`);
  }
}

function setVowel(vowel) {
  if (state.screen !== 'play' || state.phase !== 'playing') return;
  if (state.picks[state.selected] === vowel) return;
  state.picks[state.selected] = vowel;
  // Move the selection on to the next unfilled column, if any.
  const next = state.picks.findIndex((pick) => !pick);
  if (next !== -1) state.selected = next;
  draw();
  evaluate();
}

function clearColumn() {
  if (state.screen !== 'play' || state.phase !== 'playing') return;
  state.picks[state.selected] = null;
  draw();
}

attachInput(root, {
  onColumn(col) {
    if (state.screen !== 'play' || col >= state.board.columns) return;
    state.selected = col;
    if (state.phase === 'playing') draw();
  },
  onVowel: setVowel,
  onClear: clearColumn,
  onAction(act) {
    if (act === 'play') startPuzzle(0);
    else if (act === 'again') {
      state.score = 0;
      state.results = [];
      startPuzzle(0);
    } else if (act === 'next') {
      if (state.idx + 1 < PUZZLES.length) startPuzzle(state.idx + 1);
      else {
        state.screen = 'end';
        draw();
      }
    }
  },
});

// Screenshot states: deterministic renders of the real screens.
const shot = new URLSearchParams(location.search).get('shot');
if (shot === 'play') {
  state.score = 1150;
  startPuzzle(6);
  state.picks = ['E', 'E'];
  state.hearts = 2;
  state.selected = 1;
  draw();
  announce('Screenshot state: puzzle 7 mid-play');
} else if (shot === 'end') {
  state.results = [
    { name: 'First dip', greens: 3, ambers: 0, points: 450 },
    { name: 'Round the pond', greens: 4, ambers: 0, points: 550 },
    { name: 'Breakfast', greens: 3, ambers: 1, points: 500 },
    { name: 'Party table', greens: 5, ambers: 0, points: 600 },
    { name: 'At home', greens: 4, ambers: 1, points: 550 },
    { name: 'Safari', greens: 5, ambers: 0, points: 650 },
    { name: 'In the woods', greens: 3, ambers: 2, points: 500 },
    { name: 'Tropics', greens: 5, ambers: 0, points: 650 },
  ];
  state.score = state.results.reduce((sum, r) => sum + r.points, 0);
  state.screen = 'end';
  draw();
} else {
  draw();
}
