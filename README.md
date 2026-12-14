# SHADOW ESCAPE — Browser 3D Edition
A browser-playable 2.5D fantasy platformer prototype built with Babylon.js and WebGL. The previous Phaser prototype is retained in the repository history; the active entry point now uses Babylon.js.

## Run locally
```bash
npm install
npm run start
```
Open the Vite URL in a modern desktop or mobile browser. Create a production bundle with `npm run build`.

## Current browser build
- Babylon.js 3D renderer with real-time lights, fog, glow and shadow-map setup.
- 3D moonlit fantasy backdrop, gothic keep, mountain silhouettes and forest.
- Procedurally modelled Shadow Warrior with crimson scarf and emissive cyan sword.
- 3D stone platforms, moss tops, floating coins, goblin enemies and a glowing portal.
- Side-scrolling 2.5D camera, movement, jump, platform landing, collectible pickups and basic melee hit interaction.
- Main menu, level picker shell, pause/results overlays, HUD and touch buttons.
- Vite build pipeline; no Phaser runtime is loaded by the active page.

## Controls
- A/D or Left/Right: move
- Space / Up: jump
- J: attack
- Escape: pause
- Touch: on-screen directional, jump and attack buttons

## Honest development status
This is an early playable 3D prototype, not a finished Unity-equivalent production game. Character and environment are currently assembled from procedural 3D meshes; final hand-authored GLB models, rigged animation clips, detailed world assets, proper collision/AI, persistent accounts/progression, audio, level-specific layouts and extensive device QA are still required. Babylon.js provides a browser-based 3D engine; it does not automatically supply AAA art assets.