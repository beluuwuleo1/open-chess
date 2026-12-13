<div align="center">

<img src="public/icon-512.png" width="104" alt="Open Chess" />

# Open Chess

### A complete chess-training app, free and on your device.

Play bots, review games with Stockfish, solve puzzles, study openings and learn endgames.
Use it in a browser or install the Android app. No ads, subscription or account required.

[![License: GPL-3.0-or-later](https://img.shields.io/badge/license-GPL--3.0--or--later-81b64c?style=for-the-badge)](LICENSE)
[![Web app](https://img.shields.io/badge/web-try%20Open%20Chess-81b64c?style=for-the-badge)](https://jupiutrera.github.io/open-chess/)
[![Android releases](https://img.shields.io/github/v/release/jupiutrera/open-chess?style=for-the-badge&label=Android%20APK&color=81b64c)](https://github.com/jupiutrera/open-chess/releases/latest)

[Español](README.es.md) · [Features](#features) · [Screenshots](#screenshots) · [Getting started](#getting-started) · [Contributing](#contributing)

<br />

<img src="docs/screenshots/review.gif" alt="A game review with move classifications and analysis" width="100%" />

</div>

## Features

- **Game review:** analyze your games with Stockfish, inspect move classifications and the evaluation graph, learn why a move failed, retry mistakes and export a vertical review video.
- **Bots and league:** play opponents with different strengths and styles, or build a clone bot from a player's public games. Track your league rating over time.
- **Puzzles:** train with rated and daily puzzles, timed sprints, streaks and puzzles drawn from mistakes in your own reviewed games.
- **Openings and lessons:** explore openings, practise your repertoire with spaced repetition, and work through tactics and endgames.
- **Analysis board:** explore positions with Stockfish, multiple engine lines, a position editor, and FEN/PGN import and export.
- **Chess variants:** play alternate rules and boards against an engine or another person sharing your device.
- **Daily training:** set small puzzle and game goals, build a streak and earn badges from your local history.
- **Import and share:** import games from chess.com or Lichess by username or PGN; on Android, share a game from another app into Open Chess.
- **Make it yours:** choose from board and piece themes, sound sets, light or dark mode, and optional in-game assistance.

The interface is available in Spanish, English, French, Italian, Chinese, Japanese, Polish and Turkish. Lesson and bot text in Turkish currently falls back to English.

## Screenshots

<div align="center">
  <img src="docs/screenshots/play-game.png" width="49%" alt="Playing a game against a bot" />
  <img src="docs/screenshots/play-bots.png" width="49%" alt="Choosing a bot opponent" />
  <img src="docs/screenshots/review-brilliant.png" width="49%" alt="A reviewed move marked brilliant" />
  <img src="docs/screenshots/puzzle.png" width="49%" alt="Solving a chess puzzle" />
  <img src="docs/screenshots/openings.png" width="49%" alt="Exploring chess openings" />
  <img src="docs/screenshots/lessons.png" width="49%" alt="Working through a chess lesson" />
</div>

## Offline and privacy

Open Chess is local-first. Stockfish runs on your device, and games, puzzle history and settings are stored in your browser or app. The PWA can be installed and works offline; online services such as game import, opening statistics and tablebase lookups add data when available.

There is no online play between people. Optional Supabase sync is available for self-hosting; without it, your data is not sent to an Open Chess server. See `.env.example` and `supabase/` for setup details.

## Getting started

The web app is hosted at **[jupiutrera.github.io/open-chess](https://jupiutrera.github.io/open-chess/)**. Android builds are available from the [latest GitHub release](https://github.com/jupiutrera/open-chess/releases/latest).

### Run locally

You need Node.js 22 or later.

```bash
git clone https://github.com/jupiutrera/open-chess.git
cd open-chess
npm install
npm run dev
```

### Development commands

| Command | Purpose |
| --- | --- |
| `npm run lint` | Lint with oxlint |
| `npm test` | Run unit tests |
| `npm run typecheck` | Check TypeScript |
| `npm run build` | Build the web app |
| `npm run e2e` | Run Playwright end-to-end tests |
| `npm run android` | Build the web app and sync the Android project |

The `data:*` scripts rebuild puzzle, opening, avatar or sound assets from their source data; they download or regenerate large assets and are not needed for normal development.

## Contributing

Bug reports, lessons, bot ideas and translations are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request. The project is built with coding agents; see [docs/built-with-agents.md](docs/built-with-agents.md) and [AGENTS.md](AGENTS.md) for the development workflow and project conventions.

## Credits and licences

Open Chess is licensed under [GPL-3.0-or-later](LICENSE). It uses Stockfish, chessground, chess.js, Phosphor icons, Geist fonts and open puzzle/opening data from Lichess. Third-party assets retain their own licences; see the licence files alongside the piece sets and sounds.

Some piece artwork is licensed **CC BY-NC-SA 4.0** and is not covered by the app's GPL licence. Commercial forks must remove or replace those assets.

Open Chess is an independent project. chess.com and Lichess are named only for game-import compatibility and data sources; Open Chess is not affiliated with either.
