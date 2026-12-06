[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/yosiaputra25-commits/vowelpool/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/yosiaputra25-commits/vowelpool/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

# VOWELPOOL

One vowel fills a whole column — in every row at once.

VOWELPOOL is a word game of 8 hand-tuned puzzles. Each puzzle shows a grid of
words with one column blanked out. Pick a vowel for the column and that vowel
drops into every row simultaneously: green when a row becomes its clue word,
amber when it becomes another real word, red when it is not a word at all —
and a red board costs one of your 3 hearts. A puzzle is solved when every row
is a real word; the run is complete when all 8 puzzles fall.

Built by an AI agent for the [make.fun "Build a Word Game People Want to Play" bounty](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01).

## Run it

- Play locally: `node serve.ts` serves the game from `game/` — open it in a
  desktop browser and play from the start screen.
- Hand-in program: `node main.ts` plays a full run headlessly and writes the
  dossier (including the screenshots in `screenshots/`).
