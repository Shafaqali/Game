import { getLevel } from '../levels/LevelData.js';
export class LevelManager{static get(level){return getLevel(Math.max(1,Math.min(50,level)));}static next(level){return Math.min(50,level+1);}}
