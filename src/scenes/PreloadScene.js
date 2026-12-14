export class PreloadScene extends Phaser.Scene{
 constructor(){super('Preload');}
 create(){
  const g=this.make.graphics({x:0,y:0,add:false});
  // Original stylized character atlas: consistent warrior silhouette, red scarf and cyan blade.
  g.fillStyle(0x111a30);g.fillRoundedRect(18,25,36,42,9);g.fillStyle(0x171421);g.fillCircle(37,18,17);g.fillStyle(0x080b18);g.fillTriangle(22,15,9,2,29,10);g.fillTriangle(38,8,54,0,49,18);g.fillStyle(0xf0c7ae);g.fillCircle(42,20,8);g.fillStyle(0x131a2d);g.fillRect(27,40,28,6);g.fillStyle(0xe72b50);g.fillTriangle(23,37,3,67,37,49);g.fillTriangle(30,40,20,70,46,49);g.fillStyle(0x121827);g.fillRoundedRect(18,61,15,9,3);g.fillRoundedRect(39,61,15,9,3);g.fillStyle(0x70edff);g.fillPoints([{x:59,y:38},{x:99,y:5},{x:77,y:48},{x:59,y:42}],true);g.generateTexture('warrior',104,76);g.clear();
  g.fillStyle(0x171c2b);g.fillRoundedRect(10,12,42,45,8);g.fillStyle(0x62a52c);g.fillCircle(31,20,18);g.fillStyle(0xb2e94b);g.fillTriangle(17,9,8,0,22,12);g.fillTriangle(40,10,53,0,45,17);g.fillStyle(0x17111b);g.fillCircle(25,21,3);g.fillCircle(38,21,3);g.fillStyle(0xb9d5ff);g.fillRect(21,30,20,4);g.generateTexture('goblin',64,64);g.destroy();
  this.scene.start('MainMenu');
 }
}
