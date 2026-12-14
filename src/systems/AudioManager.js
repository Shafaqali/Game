export class AudioManager{
 constructor(scene){this.scene=scene;this.enabled=true;this.ctx=null;}
 unlock(){if(!this.ctx){const AC=window.AudioContext||window.webkitAudioContext;if(AC)this.ctx=new AC();}if(this.ctx?.state==='suspended')this.ctx.resume();}
 tone(freq=440,duration=.09,type='sine',gain=.035){if(!this.enabled)return;this.unlock();if(!this.ctx)return;const o=this.ctx.createOscillator(),g=this.ctx.createGain();o.type=type;o.frequency.value=freq;g.gain.setValueAtTime(gain,this.ctx.currentTime);g.gain.exponentialRampToValueAtTime(.001,this.ctx.currentTime+duration);o.connect(g);g.connect(this.ctx.destination);o.start();o.stop(this.ctx.currentTime+duration);}
 play(name){({jump:()=>this.tone(420,.1,'sine'),coin:()=>this.tone(900,.12,'triangle'),hit:()=>this.tone(150,.13,'sawtooth'),portal:()=>this.tone(620,.35,'sine'),slash:()=>this.tone(260,.08,'sawtooth')})[name]?.();}
}
