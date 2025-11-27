import Phaser from "phaser";

export default class Enemy extends Phaser.GameObjects.Arc {
  constructor(scene) {
    super(scene, 0, 0, 10, 0, 360, false);
    this.setOrigin(0.5, 1);
    this.setStrokeStyle(2, 0xffffff);
    scene.add.existing(this);
    scene.physics.add.existing(this);
  }
}
