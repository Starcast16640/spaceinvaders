import Phaser from "phaser";
import Bonus from "./Bonus";

export default class BonusGroup extends Phaser.GameObjects.Group {
    constructor(scene) {
        super(scene, {
            classType: Bonus,
            maxSize: 10,
            runChildUpdate: true,
        });
    }
    start() {
        this.#setTimeout();
    }

    #setTimeout() {
        const delay = Phaser.Math.Between(2000, 4000);

        this.scene.time.addEvent({
            delay: delay,
            callback: () => this.#spawnBonus(),
            loop: false,
        });
    }
    #spawnBonus() {
        let bonus = this.get();

        if (bonus) {
            const x = Phaser.Math.Between(50, this.scene.scale.width - 50);
            const y = -50;

            bonus.setPosition(x, y);
            bonus.setActive(true).setVisible(true);
            if (bonus.body) bonus.body.enable = true;

            // Animation de chute
            this.scene.tweens.add({
                targets: bonus,
                y: this.scene.scale.height + 50,
                duration: 1000,
                ease: "Linear",
                onComplete: () => {
                    if (bonus.active) {
                        this.killAndHide(bonus);
                        if (bonus.body) bonus.body.enable = false;
                    }
                    this.#setTimeout();
                },
            });
        } else {
            this.#setTimeout();
        }
    }
}