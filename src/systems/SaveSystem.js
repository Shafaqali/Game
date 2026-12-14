import { SAVE_KEY, WORLD_META } from '../config/constants.js';
const fresh = () => ({ version:1, player:{name:'Player',level:1,xp:0,coins:0,gems:0,healthUpgrade:0,weaponUpgrade:0}, progress:{unlockedLevel:1,stars:{},completed:[]}, achievements:[], settings:{music:true,sfx:true}, daily:{date:'',claimed:false} });
export class SaveSystem {
  static load(){ try { const raw=JSON.parse(localStorage.getItem(SAVE_KEY)); if(!raw||raw.version!==1) return fresh(); return {...fresh(),...raw,player:{...fresh().player,...raw.player},progress:{...fresh().progress,...raw.progress}}; } catch { return fresh(); } }
  static data=SaveSystem.load();
  static save(){ try{localStorage.setItem(SAVE_KEY,JSON.stringify(this.data));}catch(e){console.warn('Save unavailable',e);} }
  static addCoins(n){this.data.player.coins+=n;this.save();}
  static addGems(n){this.data.player.gems+=n;this.save();}
  static addXP(n){this.data.player.xp+=n;while(this.data.player.xp>=this.data.player.level*100){this.data.player.xp-=this.data.player.level*100;this.data.player.level++;}this.save();}
  static complete(level,stars,reward){const p=this.data.progress;p.completed=[...new Set([...p.completed,level])];p.stars[level]=Math.max(p.stars[level]||0,stars);p.unlockedLevel=Math.max(p.unlockedLevel,Math.min(50,level+1));this.addCoins(reward);this.addXP(40+stars*20);this.save();}
  static getUnlocked(){return this.data.progress.unlockedLevel;}
  static reset(){this.data=fresh();this.save();}
}
export { WORLD_META };
