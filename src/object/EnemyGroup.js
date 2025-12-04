import Phaser from "phaser";
import Enemy from "./Enemy";

export default class EnemyGroup extends Phaser.GameObjects.Group {
  constructor(scene, groupSize, radius) {
    super(scene, {
      classType: Enemy,
      maxSize: groupSize,
      runChildUpdate: true,
    });

    this.radius = radius;
    this.timer = null;
  }

  start() {
    this.timer =this.scene.time.addEvent({
      delay: 2000,
      loop: true,
      callback: () => this.tick(),
    });
  }
  stop() {
      if (this.timer) {
          this.timer.remove();
          this.timer = null;
      }
  }

    tick() {
        const numberToCreate = Math.floor(Math.random() * 5) + 2;
        for (let i = 0; i < numberToCreate; i++) {
            const enemy = this.get();
            if (enemy) {
                this.scene.tweens.killTweensOf(enemy);
                enemy.setActive(true).setVisible(true);
                enemy.setRadius(this.radius);
                const swayOffset = Phaser.Math.Between(20, 50);
                const safeMinX = this.radius + swayOffset;
                const safeMaxX = this.scene.scale.width - this.radius - swayOffset;
                // Position centrale de référence pour cet ennemi
                const baseX = safeMinX + Math.random() * (safeMaxX - safeMinX);
                enemy.setPosition(baseX - swayOffset, 50);

                enemy.setFillStyle(Math.random() * 0xffffff);

                if (enemy.body) {
                    enemy.body.enable = true;
                    enemy.body.setCircle(this.radius);
                    enemy.body.reset(enemy.x, enemy.y);
                }
                this.scene.tweens.add({
                    targets: enemy,
                    x: baseX + swayOffset,
                    duration: 2000,
                    ease: 'Quadratic.InOut',
                    yoyo: true,
                    repeat: -1
                });
            }
        }
    const enemies = [...this.getChildren()];
    this.scene.tweens.add({
      targets: enemies,
      y: `+=${this.radius * 3}`,
      duration: 1000,
      ease: "Quadratic.InOut",
      onComplete: () => {
        const screenHeight = this.scene.scale.height;
        enemies.forEach((enemy) => {
            if (enemy.y > screenHeight) {
            this.remove(enemy, true, true);
            this.emit("enemy:bottomReached");
          }
        });
      },
    });
  }
}