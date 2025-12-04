import Phaser from "phaser";

export default class Bonus extends Phaser.GameObjects.Star {
    constructor(scene, x, y) {
        super(scene, x, y, 5, 15, 30, 0xffff00);
        scene.add.existing(this);
        scene.physics.world.enable(this);
        this.body.setCircle(20);
    }
}