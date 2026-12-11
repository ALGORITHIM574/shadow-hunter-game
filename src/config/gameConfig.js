import Phaser from "phaser";
import GameScene from "../scenes/GameScene.js";

const gameConfig = {
  type: Phaser.AUTO,

  width: 800,
  height: 600,

  parent: "game-container",

  backgroundColor: "#87CEEB",

  physics: {
    default: "arcade",
    arcade: {
      gravity: { y: 1000 },
      debug: false,
    },
  },

  scene: [GameScene],
};

export default gameConfig;
