import Phaser from "phaser";

export class Player extends Phaser.GameObjects.Rectangle {
  constructor(scene, width = 50, height = 20, color = 0xffffff) {
    const canvaWidth = scene.game.canvas.width;
    const x = canvaWidth / 2;
    const canvaHeight = scene.game.canvas.height;
    const y = canvaHeight - height / 2 - 20;
    super(scene, x, y, width, height, color);
    scene.add.existing(this);
    scene.physics.add.existing(this);
    this.body.setCollideWorldBounds(true);
  }
  moveLeft() {
    this.x -= 10;
  }
  moveRight() {
    this.x += 10;
  }
}

export default Player;
