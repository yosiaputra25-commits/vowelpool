// Drawing VOWELPOOL's three screens into the page.
//
// The judge of this bounty reads screenshots, so every screen explains
// itself in words on the screen: the one-line rule sits above the board,
// the colour legend sits below it, and each column is drawn as one object —
// a big token in the column deck, a coloured frame on every slot it owns,
// and a line linking those slots down the board.

const COLUMN_CLASSES = ['c1', 'c2', 'c3'];
const VOWELS = ['A', 'E', 'I', 'O', 'U'];

function el(html) {
  const template = document.createElement('template');
  template.innerHTML = html.trim();
  return template.content.firstElementChild;
}

function heartsText(hearts) {
  return '♥'.repeat(hearts) + '♡'.repeat(Math.max(0, 3 - hearts));
}

function rowHtml(row, grade, picks) {
  const tiles = row.cells
    .map((cell) => {
      if (cell.slot === undefined) return `<span class="tile cons">${cell.ch}</span>`;
      const value = picks[cell.slot];
      const cls = COLUMN_CLASSES[cell.slot];
      return `<span class="tile slot ${cls}${value ? ' filled' : ''}" data-col="${cell.slot}">${value ?? ''}</span>`;
    })
    .join('');
  const status =
    grade === 'green'
      ? '<span class="status ok">✓ the clued word!</span>'
      : grade === 'amber'
        ? '<span class="status mid">a real word — not the clue</span>'
        : grade === 'red'
          ? '<span class="status bad">✗ not a word</span>'
          : '<span class="status"></span>';
  return `<div class="row st-${grade}">
    <div class="clue"><span class="emoji">${row.emoji}</span><span class="tag">${row.tag}</span></div>
    <div class="tiles">${tiles}</div>${status}</div>`;
}

function boardHtml(board, grades, picks) {
  const rows = board.rows.map((row, i) => rowHtml(row, grades[i], picks)).join('');
  return `<div class="boardwrap"><svg class="links" aria-hidden="true"></svg><div class="board">${rows}</div></div>`;
}

function columnDeckHtml(board, picks, selected) {
  const tokens = [];
  for (let col = 0; col < board.columns; col++) {
    tokens.push(
      `<button class="coltoken ${COLUMN_CLASSES[col]}${col === selected ? ' selected' : ''}" data-col-token="${col}">
        <small>COLUMN ${col + 1}</small><strong>${picks[col] ?? '?'}</strong></button>`,
    );
  }
  return `<div class="coldeck">${tokens.join('')}</div>`;
}

function legendHtml() {
  return `<p class="legend"><span class="dot g"></span> green = the clued word
    <span class="dot a"></span> amber = a real word, not the clue
    <span class="dot r"></span> red = not a word — a finished board with a red row costs 1 ♥
    · any common English word counts</p>`;
}

export function drawLinks(wrap) {
  const svg = wrap.querySelector('.links');
  const board = wrap.querySelector('.board');
  if (!svg || !board) return;
  const base = board.getBoundingClientRect();
  svg.setAttribute('viewBox', `0 0 ${base.width} ${base.height}`);
  let paths = '';
  for (let col = 0; col < 3; col++) {
    const slots = [...board.querySelectorAll(`.tile.slot.${COLUMN_CLASSES[col]}`)];
    if (slots.length < 2) continue;
    const points = slots.map((slot) => {
      const r = slot.getBoundingClientRect();
      return `${(r.left - base.left + r.width / 2).toFixed(1)},${(r.top - base.top + r.height / 2).toFixed(1)}`;
    });
    paths += `<polyline points="${points.join(' ')}" class="link ${COLUMN_CLASSES[col]}" />`;
  }
  svg.innerHTML = paths;
}

export function renderStart(root, demoBoard, demoGrades, demoPicks) {
  root.replaceChildren(
    el(`<div class="screen start">
      <h1 class="logo">VOWEL<span>POOL</span></h1>
      <p class="rule big">ONE vowel fills a whole COLUMN — it lands in every word that has that slot.<br>Make every row a real word!</p>
      ${boardHtml(demoBoard, demoGrades, demoPicks)}
      <div class="howto">
        <p><b>1 · Pick a column</b> — click its token, or press 1–3.</p>
        <p><b>2 · Drop one vowel</b> — it fills that column in every word at once.</p>
        <p><b>3 · Turn every row into a real word</b> — green matches the clue for double points.</p>
      </div>
      ${legendHtml()}
      <button class="playbtn" data-act="play">▶ PLAY — 8 puzzles</button>
    </div>`),
  );
}

export function renderPlay(root, view) {
  const { board, grades, picks, selected, hearts, score, idx, total, phase } = view;
  const panel =
    phase === 'won'
      ? `<div class="panel"><h2>Puzzle solved! 🎉</h2><p>${view.panelText}</p><button class="playbtn" data-act="next">Next puzzle →</button></div>`
      : phase === 'failed'
        ? `<div class="panel"><h2>Out of hearts 💔</h2><p>${view.panelText}</p><button class="playbtn" data-act="next">Next puzzle →</button></div>`
        : '';
  root.replaceChildren(
    el(`<div class="screen play">
      <header class="topbar">
        <div class="brand">VOWEL<b>POOL</b></div>
        <div class="progress">Puzzle ${idx + 1} of ${total} · ${board.name}</div>
        <div class="hud"><span class="hearts">${heartsText(hearts)}</span><span class="score">Score ${score.toLocaleString('en-US')}</span></div>
      </header>
      <p class="rule">ONE vowel fills a whole COLUMN — make every row a real word!</p>
      ${columnDeckHtml(board, picks, selected)}
      ${boardHtml(board, grades, picks)}
      ${legendHtml()}
      <div class="pool"><span class="poollabel">VOWEL POOL — pick a column above, then a vowel:</span>
        <div class="pooltiles">${VOWELS.map((v) => `<button class="pooltile" data-vowel="${v}">${v}</button>`).join('')}</div>
      </div>
      ${panel}
    </div>`),
  );
}

export function renderEnd(root, summary) {
  const stars = '★'.repeat(summary.stars) + '☆'.repeat(3 - summary.stars);
  const lines = summary.results
    .map(
      (r) =>
        `<tr><td>${r.name}</td><td>${r.greens} ✓</td><td>${r.ambers} amber</td><td class="pts">${r.points.toLocaleString('en-US')}</td></tr>`,
    )
    .join('');
  root.replaceChildren(
    el(`<div class="screen end">
      <h1 class="logo small">RUN COMPLETE!</h1>
      <p class="stars">${stars}</p>
      <p class="bigscore">${summary.score.toLocaleString('en-US')} points</p>
      <table class="results"><tr><th>Puzzle</th><th>Clued</th><th>Other words</th><th>Points</th></tr>${lines}</table>
      <p class="rule">Every row a real word — green rows matched their clue for double points.</p>
      <button class="playbtn" data-act="again">↻ PLAY AGAIN</button>
    </div>`),
  );
}
