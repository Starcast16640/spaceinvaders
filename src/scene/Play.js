import Phaser from "phaser";
import Player from "../object/Player.js";

class Play extends Phaser.Scene {
  constructor() {
    super("Space Invaders");
  }
  create() {
    this.player = new Player(this);
    this.keys = this.input.keyboard.addKeys({
      left: Phaser.Input.Keyboard.KeyCodes.LEFT,
      right: Phaser.Input.Keyboard.KeyCodes.RIGHT,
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
