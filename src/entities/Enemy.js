import {SaveSystem} from '../systems/SaveSystem.js';
export class Enemy extends Phaser.Physics.Arcade.Sprite{
 constructor(scene,data){super(scene,data.x,data.y,'goblin');scene.add.existing(this);scene.physics.add.existing(this);this.setDepth(15);this.body.setSize(38,48).setGravityY(1200);this.hp=data.hp||2;this.originX=data.x;this.range=data.range||110;this.direction=1;this.speed=55+scene.levelData.stage*3;this.setCollideWorldBounds(true);}
 update(){if(!this.active)return;if(this.x>this.originX+this.range)this.direction=-1;if(this.x<this.originX-this.range)this.direction=1;this.setVelocityX(this.direction*this.speed);this.setFlipX(this.direction<0);}
 hit(damage=1){this.hp-=damage;this.scene.fx('hit',this.x,this.y);this.setTint(0xffffff);this.scene.time.delayedCall(90,()=>{if(this.active)this.clearTint();});if(this.hp<=0){this.scene.fx('burst',this.x,this.y);SaveSystem.addCoins(5);this.destroy();}}
}