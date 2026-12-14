export class CombatSystem{
 constructor(scene){this.scene=scene;}
 playerAttack(player){const box=new Phaser.Geom.Rectangle(player.x+(player.facing>0?15:-85),player.y-35,75,70);this.scene.enemies.children.iterate(e=>{if(e&&e.active&&Phaser.Geom.Rectangle.Contains(box,e.x,e.y))e.hit(1+Math.floor(this.scene.save.data.player.weaponUpgrade/2));});}
 special(player){const radius=190;this.scene.enemies.children.iterate(e=>{if(e&&e.active&&Phaser.Math.Distance.Between(player.x,player.y,e.x,e.y)<radius)e.hit(3);});this.scene.fx('nova',player.x,player.y);}
}
