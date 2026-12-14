# SHADOW ESCAPE — Game Design Document
**Genre:** 2D cinematic fantasy action-platformer  
**Target:** modern desktop and Android browsers  
**Rendering:** Phaser 3, WebGL with Canvas fallback  
**Reference direction:** The supplied menu and gameplay images establish a moonlit cobalt-blue fantasy world, a luminous oversized moon, distant gothic castle, layered forest silhouettes, mossy stone platforms, cyan sword energy, gold UI trim and a black-haired warrior with a vivid red scarf.

## 1. Experience pillars
1. **Cinematic fantasy:** parallax moonlit vistas, waterfalls, atmospheric haze, glowing portals and high-contrast silhouettes.
2. **Responsive action:** readable run/jump/double-jump/attack timings, forgiving coyote-time and jump buffering.
3. **Clear objectives:** mission card, collectible counters, health, lives, timer and three-star score.
4. **Meaningful progression:** five distinct worlds, ten authored configurations per world, unlocks, upgrades and persistent local saves.
5. **Mobile-first usability:** large touch controls, safe-area-aware layout and adaptive resolution.

## 2. Visual language
- Palette: midnight navy (#07132f), deep indigo (#182b66), moon cyan (#a9eaff), portal violet (#c12cff), scarf crimson (#df2347), reward gold (#ffbf35).
- Menu composition: profile and currencies at top, large title and stacked primary actions on the left, warrior foreground near center, moon/castle vista behind, daily challenge at upper right and reward shortcuts along the bottom.
- Gameplay composition: compact top HUD, mission panel upper left, side-scrolling playable space, stone/moss platforms, bridge and hazards, enemy health bars, portal/exit at far right, virtual controls at lower corners.
- Character silhouette: spiky black hair, red scarf with trailing cloth, dark layered tunic, boots and cyan energy blade. Silhouette and palette remain consistent across worlds.
- All scene art is drawn from reusable vector/particle primitives in this first asset pipeline. Production sprite atlases can replace renderers without changing gameplay contracts.

## 3. Core loop
Explore → traverse platform challenges → fight enemies → collect coins/gems/keys → activate checkpoint → reach portal → earn stars/XP → unlock next stage and upgrades.

## 4. Controls
Desktop: A/Left, D/Right, Space (jump/double jump), J (sword), K (special), E (potion), Escape (pause).  
Touch: left/right, jump, attack, special and potion buttons. Touch and keyboard feed the same input abstraction.

## 5. Combat and movement
Arcade platform physics with gravity, acceleration, drag, max speed, jump buffering, coyote time, double jump, attack cooldown, short melee hitbox, special energy cost, damage knockback and temporary invulnerability. Enemies patrol between bounds and deal contact damage. Checkpoints restore player position and health on death.

## 6. World progression
- Forest Escape (1–10): forest ruins, waterfalls, wooden bridges, goblins and bats.
- Lava Kingdom (11–20): basalt shelves, lava pools, fire demons and heat vents.
- Ice World (21–30): frozen ledges, slippery surfaces, snow and ice creatures.
- Dark Castle (31–40): gothic interiors, moving hazards, skeletons and dark knights.
- Final Kingdom (41–50): floating ruins, arcane hazards, elite enemies and five world bosses.
Each level is generated from an explicit configuration record with its own seed, platform layout, hazards, enemies, collectible placements, checkpoint, exit and objective. Difficulty and world palette progress by configuration; levels are not clones.

## 7. Scoring and persistence
Three stars are awarded for completion based on deaths, time and optional collectibles. SaveSystem stores versioned profile, currencies, XP, unlocked level, best stars, achievements, settings and upgrades in LocalStorage. Invalid or old save data is safely migrated/reset.

## 8. Technical architecture
- Phaser Scene lifecycle: Boot → Preload → MainMenu ↔ LevelSelect → Game; Pause and Results are overlays/scenes.
- Entities: Player, Enemy, Boss, Collectible, Portal.
- Systems: Input, Physics tuning, Combat, LevelManager, SaveSystem, AudioManager, HUD, Effects.
- Level data: five world modules exporting ten deterministic level records each.
- Rendering: Phaser WebGL renderer, camera follow/dead-zone, layered background renderers and bounded particle emitters.
- Performance: object reuse where practical, pooled effects, camera culling, capped particles, device pixel ratio cap, cached textures and no per-frame DOM updates.
- Audio: Web Audio-compatible Phaser audio facade; user gesture unlocks playback.

## 9. Acceptance gates
Phase 1–2: design and modular architecture committed.  
Vertical slice: menu, level select, playable Forest level, combat, collectibles, portal, pause, result screen and persistent save.  
Expansion: 50 authored configurations, enemy variety and boss patterns.  
Release: mobile/desktop QA, performance profiling, accessibility pass and replaceable production art/audio atlases.
