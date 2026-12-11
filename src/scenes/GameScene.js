import Phaser from "phaser";
import Player from "../entities/Player.js";
import Enemy from "../entities/Enemy.js";

export default class GameScene extends Phaser.Scene {
  constructor() {
    super("GameScene");
  }

  create() {
    this.cameras.main.setBackgroundColor("#87CEEB");

    // Temporary hunter texture
    const hunterGraphics = this.make.graphics({
      x: 0,
      y: 0,
      add: false,
    });

    hunterGraphics.fillStyle(0x2563eb);
    hunterGraphics.fillRect(0, 0, 48, 64);
    hunterGraphics.generateTexture("hunter", 48, 64);
    hunterGraphics.destroy();

    // Temporary enemy texture
    const enemyGraphics = this.make.graphics({
      x: 0,
      y: 0,
      add: false,
    });

    enemyGraphics.fillStyle(0x241044);
    enemyGraphics.fillRoundedRect(0, 0, 48, 50, 10);
    enemyGraphics.generateTexture("shadow-enemy", 48, 50);
    enemyGraphics.destroy();

    // Ground
    const ground = this.add.rectangle(400, 550, 800, 100, 0x397d32);

    this.physics.add.existing(ground, true);

    // Player
    this.player = new Player(this, 100, 450);
    this.physics.add.collider(this.player, ground);

    // Enemy
    this.enemy = new Enemy(this, 500, 450);
    this.physics.add.collider(this.enemy, ground);

    // Controls
    this.cursors = this.input.keyboard.createCursorKeys();
    this.attackKey = this.input.keyboard.addKey(
      Phaser.Input.Keyboard.KeyCodes.SPACE,
    );

    this.attackCooldown = false;

    // UI
    this.enemyHealthText = this.add.text(20, 20, "Shadow creature HP: 3", {
      fontSize: "18px",
      color: "#ffffff",
    });
  }

  attack() {
    if (this.attackCooldown) return;

    this.attackCooldown = true;

    const offset = 45 * this.player.facing;

    // Temporary sword hitbox
    const hitbox = this.add.rectangle(
      this.player.x + offset,
      this.player.y,
      55,
      45,
      0xffffff,
      0.5,
    );

    this.physics.add.existing(hitbox);

    hitbox.body.setAllowGravity(false);
    hitbox.body.setImmovable(true);

    // Damage the enemy only once per attack
    const hitTargets = new Set();

    this.physics.add.overlap(hitbox, this.enemy, (sword, enemy) => {
      if (!hitTargets.has(enemy)) {
        hitTargets.add(enemy);
        enemy.takeDamage(1);

        this.enemyHealthText.setText(
          `Shadow creature HP: ${Math.max(0, enemy.health)}`,
        );

        if (!enemy.active) {
          this.enemyHealthText.setText("Shadow creature defeated!");
        }
      }
    });

    // Remove hitbox
    this.time.delayedCall(150, () => {
      hitbox.destroy();
    });

    // Attack cooldown
    this.time.delayedCall(400, () => {
      this.attackCooldown = false;
    });
  }

  update() {
    this.player.move(this.cursors);

    if (this.enemy && this.enemy.active) {
      this.enemy.update();
    }

    if (Phaser.Input.Keyboard.JustDown(this.attackKey)) {
      this.attack();
    }
  }
}
