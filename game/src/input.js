// Mouse and keyboard input for VOWELPOOL.
//
// Everything is click-to-place (never drag, so a still screenshot of the
// board still shows exactly how the game is played): click a column token
// or any slot of a column to choose the column, then click a vowel in the
// pool to drop it into the whole column. The keyboard mirrors it: 1–3 pick
// the column, A E I O U drop the vowel, Backspace clears the column.

export function attachInput(root, handlers) {
  root.addEventListener('click', (event) => {
    const target = event.target.closest('[data-col-token],[data-col],[data-vowel],[data-act]');
    if (!target) return;
    if (target.dataset.colToken !== undefined) handlers.onColumn(Number(target.dataset.colToken));
    else if (target.dataset.col !== undefined) handlers.onColumn(Number(target.dataset.col));
    else if (target.dataset.vowel !== undefined) handlers.onVowel(target.dataset.vowel);
    else if (target.dataset.act !== undefined) handlers.onAction(target.dataset.act);
  });

  window.addEventListener('keydown', (event) => {
    if (event.key >= '1' && event.key <= '3') handlers.onColumn(Number(event.key) - 1);
    else if ('aeiou'.includes(event.key.toLowerCase()) && event.key.length === 1)
      handlers.onVowel(event.key.toUpperCase());
    else if (event.key === 'Backspace') handlers.onClear();
  });
}
