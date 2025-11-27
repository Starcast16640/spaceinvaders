import Phaser from "phaser";

export default class Laser extends Phaser.GameObjects.Ellipse {
  constructor(scene) {
    super(scene, 0, 0, 10, 20, 0xffaa33);
    this.setOrigin(0.5, 1);
    scene.add.existing(this);
    scene.physics.add.existing(this);
  }
}
