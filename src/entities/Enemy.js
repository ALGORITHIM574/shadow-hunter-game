import Phaser from "phaser";

export default class Enemy extends Phaser.Physics.Arcade.Sprite {
  constructor(scene, x, y) {
    super(scene, x, y, "shadow-enemy");

    scene.add.existing(this);
    scene.physics.add.existing(this);

    this.setDisplaySize(44, 50);
    this.setCollideWorldBounds(true);

    this.health = 3;
    this.speed = 65;

    this.leftLimit = x - 100;
    this.rightLimit = x + 100;

    this.direction = 1;
    this.setVelocityX(this.speed);
  }

  update() {
    if (this.x >= this.rightLimit) {
      this.direction = -1;
      this.setFlipX(true);
    } else if (this.x <= this.leftLimit) {
      this.direction = 1;
      this.setFlipX(false);
    }

    this.setVelocityX(this.speed * this.direction);
  }

  takeDamage(amount) {
    this.health -= amount;

    // Flash when hit
    this.setTint(0xff4444);

    this.scene.time.delayedCall(120, () => {
      if (this.active) {
        this.clearTint();
      }
    });

    if (this.health <= 0) {
      this.destroy();
    }
  }
}
