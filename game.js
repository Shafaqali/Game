(() => {
  const canvas = document.getElementById('game');
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  const $ = id => document.getElementById(id);
  const walls = [
    {x:0,y:0,w:W,h:18},{x:0,y:H-18,w:W,h:18},{x:0,y:0,w:18,h:H},{x:W-18,y:0,w:18,h:H},
    {x:130,y:95,w:205,h:24},{x:130,y:95,w:24,h:155},{x:390,y:18,w:24,h:125},{x:390,y:143,w:180,h:24},
    {x:680,y:18,w:24,h:145},{x:755,y:160,w:150,h:24},{x:90,y:330,w:180,h:24},{x:245,y:330,w:24,h:150},
    {x:380,y:260,w:200,h:24},{x:555,y:260,w:24,h:155},{x:690,y:365,w:190,h:24},{x:820,y:365,w:24,h:130},
    {x:360,y:475,w:24,h:107},{x:475,y:470,w:155,h:24}
  ];
  const start = {x:65,y:535};
  const keySpots = [{x:345,y:205},{x:745,y:300},{x:500,y:420}];
  const exit = {x:900,y:535,r:25};
  let player, guard, keys, running=false, paused=false, ended=false, won=false, elapsed=0, last=0, raf=0;
  const down = new Set();
  let soundOn = false;

  function reset() {
    player={x:start.x,y:start.y,r:11,speed:155,hidden:false};
    guard={x:520,y:85,r:13,angle:0,route:[{x:520,y:85},{x:850,y:85},{x:850,y:300},{x:610,y:300},{x:610,y:520},{x:300,y:520}],target:1,alert:0};
    keys=keySpots.map((p)=>({...p,found:false,pulse:Math.random()*6}));
    elapsed=0;running=false;paused=false;ended=false;won=false;last=0;
    $('keyCount').textContent='0 / 3';$('progressFill').style.width='0%';
    ['obj1','obj2','obj3'].forEach(id=>$(id).classList.remove('done'));
    $('timer').textContent='00:00';$('gameStatus').textContent='SYSTEM ONLINE';
    $('startOverlay').classList.remove('hidden');$('endOverlay').classList.add('hidden');$('pauseOverlay').classList.add('hidden');
    $('pauseBtn').textContent='Ⅱ PAUSE';draw();
  }
  function circleRect(x,y,r,rect){const nx=Math.max(rect.x,Math.min(x,rect.x+rect.w)),ny=Math.max(rect.y,Math.min(y,rect.y+rect.h));return (x-nx)**2+(y-ny)**2<r*r}
  function blocked(x,y,r){return walls.some(w=>circleRect(x,y,r,w))}
  function move(entity,dx,dy){if(!blocked(entity.x+dx,entity.y,entity.r))entity.x+=dx;if(!blocked(entity.x,entity.y+dy,entity.r))entity.y+=dy}
  function lineBlocked(a,b){const d=Math.hypot(b.x-a.x,b.y-a.y),steps=Math.ceil(d/8);for(let i=1;i<steps;i++){const t=i/steps,x=a.x+(b.x-a.x)*t,y=a.y+(b.y-a.y)*t;if(walls.some(w=>x>w.x&&x<w.x+w.w&&y>w.y&&y<w.y+w.h))return true}return false}
  function canSee(){const dx=player.x-guard.x,dy=player.y-guard.y,dist=Math.hypot(dx,dy),ang=Math.atan2(dy,dx),diff=Math.atan2(Math.sin(ang-guard.angle),Math.cos(ang-guard.angle));return dist<235&&Math.abs(diff)<.48&&!lineBlocked(guard,player)}
  function update(dt){
    if(!running||paused||ended)return;
    elapsed+=dt;
    let dx=0,dy=0;if(down.has('w')||down.has('arrowup'))dy--;if(down.has('s')||down.has('arrowdown'))dy++;if(down.has('a')||down.has('arrowleft'))dx--;if(down.has('d')||down.has('arrowright'))dx++;
    const sprint=down.has('shift'),len=Math.hypot(dx,dy)||1;dx=dx/len*(sprint?player.speed*1.55:player.speed)*dt;dy=dy/len*(sprint?player.speed*1.55:player.speed)*dt;move(player,dx,dy);
    keys.forEach(k=>{k.pulse+=dt*3;if(!k.found&&Math.hypot(player.x-k.x,player.y-k.y)<25){k.found=true;const count=keys.filter(v=>v.found).length;$('keyCount').textContent=count+' / 3';$('progressFill').style.width=(count/3*100)+'%';if(count>=1)$('obj1').classList.add('done');}});
    const target=guard.route[guard.target],gx=target.x-guard.x,gy=target.y-guard.y,dist=Math.hypot(gx,gy);if(dist<5)guard.target=(guard.target+1)%guard.route.length;else{guard.x+=gx/dist*72*dt;guard.y+=gy/dist*72*dt;guard.angle=Math.atan2(gy,gx)}
    const visible=canSee();guard.alert=visible?Math.min(1,guard.alert+dt*1.9):Math.max(0,guard.alert-dt*.55);
    if(guard.alert>=1){finish(false,'The guard spotted you. The facility is now on full alert.');return}
    if(keys.every(k=>k.found)){$('obj1').classList.add('done');$('obj2').classList.add('done');$('gameStatus').textContent='EXIT UNLOCKED';}
    if(keys.every(k=>k.found)&&Math.hypot(player.x-exit.x,player.y-exit.y)<exit.r+player.r){finish(true,'All keycards recovered. Extraction successful.');return}
    $('timer').textContent=formatTime(elapsed);
  }
  function formatTime(t){const s=Math.floor(t);return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')}
  function finish(success,message){ended=true;won=success;$('endEyebrow').textContent=success?'MISSION COMPLETE':'MISSION FAILED';$('endTitle').innerHTML=success?'YOU<br><span>ESCAPED.</span>':'YOU GOT<br><span>CAUGHT.</span>';$('endText').textContent=message;$('endOverlay').classList.remove('hidden');$('obj3').classList.toggle('done',success);$('gameStatus').textContent=success?'EXTRACTION CONFIRMED':'SECURITY BREACH'}
  function drawFloor(){ctx.fillStyle='#0b1420';ctx.fillRect(0,0,W,H);ctx.strokeStyle='#1b2b3b';ctx.lineWidth=1;for(let x=18;x<W;x+=40){ctx.beginPath();ctx.moveTo(x,18);ctx.lineTo(x,H-18);ctx.stroke()}for(let y=18;y<H;y+=40){ctx.beginPath();ctx.moveTo(18,y);ctx.lineTo(W-18,y);ctx.stroke()}ctx.fillStyle='#142333';ctx.fillRect(28,28,125,42);ctx.fillStyle='#587187';ctx.font='10px Inter';ctx.fillText('SECTOR 07 // A',40,53);ctx.fillStyle='#172a38';ctx.fillRect(790,510,125,65);ctx.fillStyle='#62e6ed';ctx.font='bold 10px Inter';ctx.fillText('EXTRACTION',812,545)}
  function draw(){ctx.clearRect(0,0,W,H);drawFloor();
    // Soft pools of light
    const glow=ctx.createRadialGradient(guard.x,guard.y,8,guard.x,guard.y,245);glow.addColorStop(0,'#ff536b14');glow.addColorStop(1,'#ff536b00');ctx.fillStyle=glow;ctx.fillRect(guard.x-250,guard.y-250,500,500);
    // Guard vision cone
    ctx.save();ctx.translate(guard.x,guard.y);ctx.rotate(guard.angle);ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,235,-.48,.48);ctx.closePath();ctx.fillStyle=guard.alert>.1?'#ff536b30':'#ff536b18';ctx.fill();ctx.strokeStyle='#ff536b55';ctx.lineWidth=1;ctx.stroke();ctx.restore();
    // Exit
    ctx.beginPath();ctx.arc(exit.x,exit.y,exit.r+5,0,Math.PI*2);ctx.strokeStyle=keys.every(k=>k.found)?'#62e6ed':'#46536a';ctx.lineWidth=2;ctx.stroke();ctx.fillStyle=keys.every(k=>k.found)?'#62e6ed22':'#263247';ctx.fill();ctx.fillStyle=keys.every(k=>k.found)?'#62e6ed':'#8390a4';ctx.font='bold 9px Inter';ctx.textAlign='center';ctx.fillText('EXIT',exit.x,exit.y+3);ctx.textAlign='left';
    // Cover shadows
    walls.forEach(w=>{ctx.fillStyle='#172538';ctx.fillRect(w.x,w.y,w.w,w.h);ctx.strokeStyle='#35465b';ctx.strokeRect(w.x+.5,w.y+.5,w.w-1,w.h-1);ctx.fillStyle='#ffffff08';ctx.fillRect(w.x+3,w.y+3,Math.max(0,w.w-6),3)});
    // Keycards
    keys.forEach(k=>{if(k.found)return;const pulse=1+Math.sin(k.pulse)*.12;ctx.save();ctx.translate(k.x,k.y);ctx.rotate(-.25);ctx.scale(pulse,pulse);ctx.shadowColor='#f7c66b';ctx.shadowBlur=18;ctx.fillStyle='#f7c66b';ctx.fillRect(-9,-6,18,12);ctx.shadowBlur=0;ctx.fillStyle='#6e4a16';ctx.fillRect(-5,-2,10,4);ctx.restore();ctx.beginPath();ctx.arc(k.x,k.y,17+Math.sin(k.pulse)*2,0,Math.PI*2);ctx.strokeStyle='#f7c66b55';ctx.stroke()});
    // Guard
    ctx.save();ctx.shadowColor='#ff536b';ctx.shadowBlur=18;ctx.fillStyle='#ff536b';ctx.beginPath();ctx.arc(guard.x,guard.y,guard.r,0,Math.PI*2);ctx.fill();ctx.shadowBlur=0;ctx.fillStyle='#3b101c';ctx.beginPath();ctx.arc(guard.x+Math.cos(guard.angle)*5,guard.y+Math.sin(guard.angle)*5,3,0,Math.PI*2);ctx.fill();ctx.restore();
    // Player
    ctx.save();ctx.shadowColor='#62e6ed';ctx.shadowBlur=20;ctx.fillStyle='#62e6ed';ctx.beginPath();ctx.arc(player.x,player.y,player.r,0,Math.PI*2);ctx.fill();ctx.shadowBlur=0;ctx.fillStyle='#08232a';ctx.beginPath();ctx.arc(player.x+3,player.y-2,3,0,Math.PI*2);ctx.fill();ctx.restore();
    if(guard.alert>0){ctx.fillStyle='#ff536b';ctx.fillRect(18,18,150*guard.alert,3);ctx.fillStyle='#ff9aa8';ctx.font='9px Inter';ctx.fillText('DETECTION',18,34)}
    // Vignette
    const v=ctx.createRadialGradient(W/2,H/2,180,W/2,H/2,590);v.addColorStop(0,'#00000000');v.addColorStop(1,'#02050bb0');ctx.fillStyle=v;ctx.fillRect(0,0,W,H);
  }
  function loop(ts){const dt=Math.min((ts-last)/1000||0,.04);last=ts;update(dt);draw();if(running&&!ended)raf=requestAnimationFrame(loop)}
  function start(){cancelAnimationFrame(raf);reset();$('startOverlay').classList.add('hidden');running=true;last=performance.now();raf=requestAnimationFrame(loop)}
  function pause(){if(!running||ended)return;paused=!paused;$('pauseOverlay').classList.toggle('hidden',!paused);$('pauseBtn').textContent=paused?'▶ RESUME':'Ⅱ PAUSE';if(!paused){last=performance.now();raf=requestAnimationFrame(loop)}}
  window.addEventListener('keydown',e=>{const k=e.key.toLowerCase();if(['arrowup','arrowdown','arrowleft','arrowright',' '].includes(k))e.preventDefault();down.add(k);if(k==='escape'||k==='p')pause()});
  window.addEventListener('keyup',e=>down.delete(e.key.toLowerCase()));window.addEventListener('blur',()=>down.clear());
  $('startBtn').addEventListener('click',start);$('restartBtn').addEventListener('click',start);$('pauseBtn').addEventListener('click',pause);$('resumeBtn').addEventListener('click',pause);
  $('soundBtn').addEventListener('click',()=>{soundOn=!soundOn;$('soundBtn').innerHTML=soundOn?'♫ <span>SOUND ON</span>':'♪ <span>SOUND</span>'});
  reset();
})();