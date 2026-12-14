# SHADOW ESCAPE
A Phaser 3 cinematic fantasy platformer in active development.

## Run locally
```bash
npm install
npm run start
``
Open the Vite URL shown in the terminal. For a production bundle run `npm run build`.

## Current build
- Phaser 3 + Vite modular ES-module architecture.
- Moonlit fantasy main menu and level-selection screen.
- Side-scrolling platformer foundation with keyboard and touch input.
- Run, jump/double-jump, sword attack, special attack and potion input.
- Patrol enemies, hit points, collectibles, hazards, checkpoint, portal exit, pause and results flow.
- Versioned LocalStorage profile, currency, XP, stars and level unlocks.
- Fifty seeded level configurations across five world themes.
- Separate world metadata modules and a reusable boss entity foundation.

## Controls
- A / D or Left / Right: move
- Space: jump / double jump
- J: sword attack
- K: special attack
- E: health potion
- Esc: pause

On touch devices use the on-screen controls.

## Architecture
`src/scenes` contains Phaser scenes; `src/entities` contains player/enemy/boss entities; `src/systems` contains save, combat, audio and level services; `src/levels` contains deterministic level data and world-specific definitions; `src/config` contains shared constants. The game uses original Phaser-drawn procedural art in this foundation. The renderer is designed to accept hand-painted sprite atlases and animation sheets in a later art-production pass.

## Status
This is an actively developed playable foundation / vertical-slice milestone, not a claimed final AAA release. Remaining work includes full boss integration and patterns, richer per-world environment rendering, final character/enemy sprite animation atlases, complete audio/music, complete menu destinations/upgrades/achievements, expanded QA and mobile performance profiling.
