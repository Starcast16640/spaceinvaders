import Phaser from "phaser";
import Laser from "./Laser";

export default class LaserGroup extends Phaser.GameObjects.Group {
  constructor(scene, groupSize = 5) {
    super(scene, {
      classType: Laser,
      maxSize: groupSize,
      runChildUpdate: true,
    });
  }
  fire(x, y) {
    const laser = this.getFirstDead(true);
    if (laser) {
      laser.setActive(true);
      laser.setVisible(true);
      laser.setPosition(x, y);
      if (laser.body) {
        laser.body.enable = true;
        laser.body.reset(x, y);
      }
      this.scene.tweens.add({
        targets: laser,
        y: 0,
        duration: 1000,
        ease: "Linear",
        onComplete: () => {
          this.remove(laser, true, true);
        },
      });
    }
  }
}
