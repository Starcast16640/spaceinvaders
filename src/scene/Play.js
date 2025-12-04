import Phaser from "phaser";
import Player from "../object/Player.js";
import LaserGroup from "../object/LaserGroup.js";
import EnemyGroup from "../object/EnemyGroup.js";
import BonusGroup from "../object/BonusGroup.js"

class Play extends Phaser.Scene {
  constructor() {
    super("Space Invaders");
  }
  create() {
    this.score = 0;
    this.lives = 3;
    this.scoreText = this.add.text(16, 16, 'Score: 0', {
        fontSize: '32px',
        fill: '#fff'
    });
    this.livesText = this.add.text(this.scale.width - 16, 16, 'Vies: 3', {
        fontSize: '32px',
        fill: '#ff0000'
    }).setOrigin(1, 0);
    this.player = new Player(this);
    this.laserGroup = new LaserGroup(this);
    this.enemyGroup = new EnemyGroup(this, 60, 20);
    this.enemyGroup.start();
    this.bonusGroup = new BonusGroup(this);
    this.bonusGroup.start();
    this.physics.add.overlap(
        this.player,
        this.bonusGroup,
        this.catchBonus,
        null,
        this
    );
    this.enemyGroup.on('enemy:bottomReached', () => {
        this.lives--;

        if (this.lives > 0) {
            this.livesText.setText('Vies: ' + this.lives);
        } else {
            this.lives = 0;
            this.livesText.setText('Vies: 0');

            this.physics.pause();
            this.enemyGroup.stop();
            this.add.text(this.scale.width / 2, this.scale.height / 2, 'GAME OVER', {
                fontSize: '64px',
                fill: '#fff',
                backgroundColor: '#000'
            }).setOrigin(0.5);
        }
    });
    this.physics.add.overlap(
      this.laserGroup,
      this.enemyGroup,
      this.hitEnemy,
      null,
      this,
    );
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
      if (!this.physics.world.isPaused) {
          if (this.keys.left.isDown) {
              this.player.moveLeft();
          } else if (this.keys.right.isDown) {
              this.player.moveRight();
          }
      }
  }
  hitEnemy(laser, enemy) {
    this.laserGroup.remove(laser, true, true);
    this.enemyGroup.remove(enemy, true, true);
    this.score += 10;
    this.scoreText.setText('Score: ' + this.score);
  }
    catchBonus(player, bonus) {
        bonus.setVisible(false);
        bonus.setActive(false);
        bonus.body.enable = false;
        this.score += 50;
        this.scoreText.setText('Score: ' + this.score);
    }
}


export default Play;
