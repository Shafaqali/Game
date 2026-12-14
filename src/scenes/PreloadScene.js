export class PreloadScene extends Phaser.Scene{
 constructor(){super('Preload');}
 create(){
  const g=this.make.graphics({x:0,y:0,add:false});
  // Shadow Warrior — hand-built high-contrast fantasy character texture.
  g.fillStyle(0x030713,.42);g.fillEllipse(49,119,62,12);
  g.fillStyle(0x101a31);g.fillRoundedRect(27,54,42,48,13);
  g.fillStyle(0x25334d);g.fillRoundedRect(32,58,32,38,9);
  g.fillStyle(0x090e1d);g.fillRoundedRect(23,88,22,30,7);g.fillRoundedRect(51,88,22,30,7);
  g.fillStyle(0x263b58);g.fillRoundedRect(24,111,25,10,4);g.fillRoundedRect(50,111,25,10,4);
  g.fillStyle(0x15101f);g.fillCircle(48,38,24);
  g.fillStyle(0x080b17);g.fillTriangle(32,32,5,5,38,22);g.fillTriangle(48,19,80,0,65,39);g.fillTriangle(30,29,20,1,47,19);
  g.fillStyle(0xe6bda9);g.fillRoundedRect(43,32,19,18,7);
  g.fillStyle(0x0a1020);g.fillRect(41,37,22,6);g.fillStyle(0x64eaff);g.fillRect(55,39,5,3);
  g.fillStyle(0xe52d50);g.fillTriangle(29,58,2,109,54,77);g.fillTriangle(35,62,22,120,65,78);g.fillTriangle(31,59,8,76,48,75);
  g.lineStyle(3,0x7cefff,1);g.lineBetween(64,72,91,23);g.lineStyle(9,0x56dff8,1);g.lineBetween(65,70,92,22);g.lineStyle(2,0xffffff,1);g.lineBetween(67,67,91,23);
  g.fillStyle(0xb4f7ff);g.fillCircle(91,22,3);
  g.generateTexture('warrior',100,128);g.clear();
  // Forest goblin with layered armor and luminous eyes.
  g.fillStyle(0x111827);g.fillRoundedRect(12,19,42,39,11);g.fillStyle(0x3f702f);g.fillCircle(32,24,20);g.fillStyle(0x8ac34c);g.fillTriangle(18,14,3,0,24,11);g.fillTriangle(43,13,61,0,49,22);g.fillStyle(0xd6ef82);g.fillCircle(24,23,4);g.fillCircle(40,23,4);g.fillStyle(0x111827);g.fillCircle(24,23,2);g.fillCircle(40,23,2);g.fillStyle(0x252a3b);g.fillRoundedRect(15,42,37,18,5);g.fillStyle(0xb7d66b);g.fillRect(26,34,13,4);g.fillStyle(0x9b603c);g.fillRect(9,55,18,7);g.fillRect(42,55,18,7);g.generateTexture('goblin',68,68);g.destroy();
  this.scene.start('MainMenu');
 }
}