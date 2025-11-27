import Phaser from "phaser";
import Player from "../object/Player.js";
import LaserGroup from "../object/LaserGroup.js";
import EnemyGroup from "../object/EnemyGroup.js";

class Play extends Phaser.Scene {
  constructor() {
    super("Space Invaders");
  }
  create() {
    this.player = new Player(this);
    this.laserGroup = new LaserGroup(this);
    this.enemyGroup = new EnemyGroup(this, 60, 20);
    this.enemyGroup.start();
    this.keys = this.input.keyboard.addKeys({
      left: Phaser.Input.Keyboard.KeyCodes.LEFT,
      right: Phaser.Input.Keyboard.KeyCodes.RIGHT,
    });
    this.input.keyboard.on("keydown-SPACE", () => {
      this.cameras.main.flash();
      this.laserGroup.fire(this.player.x, this.player.y);
    });
  }
  update() {
    if (this.keys.left.isDown) {
      this.player.moveLeft();
    } else if (this.keys.right.isDown) {
      this.player.moveRight();
    }
  }
}

export default Play;
