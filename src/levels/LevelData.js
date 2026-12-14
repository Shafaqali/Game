import { WORLD_META } from '../config/constants.js';
const basePlatforms = [
  [0,650,520],[610,585,190],[870,520,180],[1120,610,230],[1430,550,180],[1690,480,180],[1960,590,260],[2300,520,220],[2600,640,520]
];
export function getLevel(level){
  const worldIndex=Math.floor((level-1)/10),stage=(level-1)%10,world=WORLD_META[worldIndex],seed=level*7919;
  const rand=(n)=>{const x=Math.sin(seed+n*127.1)*43758.5453;return x-Math.floor(x);};
  const platforms=basePlatforms.map(([x,y,w],i)=>({x:x+stage*18,y:y+(rand(i)-.5)*(stage*7),width:w}));
  for(let i=0;i<stage+2;i++){const x=360+i*205;platforms.push({x,y:440+rand(i+40)*110,width:110+rand(i+70)*65});}
  const hazards=Array.from({length:2+Math.floor(stage/2)},(_,i)=>({x:740+i*430+rand(i+90)*90,y:635,width:55+rand(i+120)*35}));
  const enemies=Array.from({length:2+Math.floor(stage/2)},(_,i)=>({x:560+i*680+rand(i+150)*100,y:500-(i%2)*65,type:world.enemy,hp:2+Math.floor(stage/4),range:100+rand(i+180)*80}));
  const coins=Array.from({length:10+stage},(_,i)=>({x:300+i*205,y:platforms[(i+2)%platforms.length].y-48-(i%3)*18}));
  const gems=stage%2===0?[{x:1450+stage*12,y:430}]:[];
  return {id:level,world,stage,worldIndex,width:3200+stage*180,platforms,hazards,enemies,coins,gems,checkpoint:{x:Math.floor(1400+stage*75),y:460},exit:{x:3000+stage*180,y:560},mission:stage%3===0?'Reach the castle gate':stage%3===1?'Recover the lost relics':'Survive the shadow patrol',boss:stage===9};
}
