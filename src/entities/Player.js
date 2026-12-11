import Phaser from "phaser";

export default class Player extends Phaser.Physics.Arcade.Sprite {
  constructor(scene, x, y) {
    super(scene, x, y, "hunter");

    scene.add.existing(this);
    scene.physics.add.existing(this);

    this.setCollideWorldBounds(true);
    this.setBounce(0);

    this.speed = 220;
    this.jumpPower = 480;
    this.facing = 1;

    this.setDisplaySize(48, 64);
  }

  move(cursors) {
    if (cursors.left.isDown) {
      this.setVelocityX(-this.speed);
      this.setFlipX(true);
      this.facing = -1;
    } else if (cursors.right.isDown) {
      this.setVelocityX(this.speed);
      this.setFlipX(false);
      this.facing = 1;
    } else {
      this.setVelocityX(0);
    }

    if (Phaser.Input.Keyboard.JustDown(cursors.up) && this.body.blocked.down) {
      this.setVelocityY(-this.jumpPower);
    }
  }
}
