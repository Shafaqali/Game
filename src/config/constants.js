export const GAME_WIDTH = 1280;
export const GAME_HEIGHT = 720;
export const SAVE_KEY = 'shadow-escape-save-v1';
export const WORLD_META = [
  { id: 1, name: 'FOREST ESCAPE', theme: 'forest', subtitle: 'The forgotten wilds', colors: ['#071b39','#153e69','#68b9c2'], enemy: 'Forest Goblin', boss: 'The Thorn King' },
  { id: 2, name: 'LAVA KINGDOM', theme: 'lava', subtitle: 'Beneath the burning crown', colors: ['#230d20','#7b2925','#ff8a35'], enemy: 'Fire Demon', boss: 'Ember Tyrant' },
  { id: 3, name: 'ICE WORLD', theme: 'ice', subtitle: 'Silence of the frozen peak', colors: ['#071b39','#285b85','#b4efff'], enemy: 'Ice Monster', boss: 'Frost Warden' },
  { id: 4, name: 'DARK CASTLE', theme: 'castle', subtitle: 'Where shadows remember', colors: ['#100d28','#352452','#a77be9'], enemy: 'Skeleton Warrior', boss: 'The Hollow Knight' },
  { id: 5, name: 'FINAL KINGDOM', theme: 'final', subtitle: 'The last light', colors: ['#080f30','#353a8b','#f0c5ff'], enemy: 'Shadow Monster', boss: 'The Void Sovereign' }
];
export const PLAYER_TUNING = { speed: 280, acceleration: 1200, drag: 1100, jump: 570, gravity: 1450, maxHealth: 100, attackCooldown: 360, specialCost: 35 };
