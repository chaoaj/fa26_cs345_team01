// Game over screen.
// To show it (e.g. when the central base reaches zero health):
//     mode = new GameOverScreen();

// Game win condition
// To show it (e.g. after 3 waves pop up asks to contuine or end)
//     mode = new VictoryScreen();
let BUTTON_OPTIONS = {
    redButton: {
    primary: { x: 640, y: 240, w: 146, h: 56 },
        hover: { x: 800, y: 240, w: 146, h: 56 }
    },
    greenButton: {
        primary: { x: 960, y: 240, w: 146, h: 56 },
        hover: { x: 1120, y: 240, w: 146, h: 56 }
    }
}
class GameOverScreen {
    constructor() {
        saveProgressLocal();
        this.speed = 1;

        this.btnWidth = 219;
        this.btnHeight = 84;
        this.btnX = BASE_RES_X / 2 - this.btnWidth / 2;

      // Restart button
        this.restartBtnY = BASE_RES_Y / 2 + 10;

      // Exit button
      this.exitBtnY = BASE_RES_Y / 2 + 105;
    }

    tickBefore() {
        background(30, 30, 50);
    }

    tick(dt) {
    }

    drawButtons(optionSet, isHovered, x, y, w, h) {
        const frame = isHovered ? optionSet.hover : optionSet.primary;

        if (typeof buttonSprites !== "undefined" && buttonSprites) {
            image(
                buttonSprites,
                x, y, w, h,
                frame.x, frame.y, frame.w, frame.h
            );
        } else {
            // Fallback rectangle if the sprite sheet hasn't loaded yet
            fill(isHovered ? 120 : 80);
            stroke(255);
            rect(x, y, w, h, 10);
        }
    }

    drawAfter() {
        if (typeof pixelFont !== 'undefined' && pixelFont) {
            textFont(pixelFont);
        }
        drawingContext.shadowOffsetX = 0;
        drawingContext.shadowOffsetY = 4;
        drawingContext.shadowBlur = 8;
        drawingContext.shadowColor = color(0, 0, 0, 100);
        textAlign(CENTER, CENTER);
        stroke(165, 31, 45);
        strokeWeight(8);
        fill(255);
        textSize(48);
        text("Game Over!", BASE_RES_X / 2, BASE_RES_Y / 2 - 60);

      // Restart button
      let restartHovered = this.isOver(this.btnX, this.restartBtnY, this.btnWidth, this.btnHeight);
      this.drawButtons(BUTTON_OPTIONS.greenButton,
        restartHovered,
        this.btnX,
        this.restartBtnY,
        this.btnWidth,
        this.btnHeight);


      noStroke();
      fill(255);
      textSize(20);
      text("Restart", BASE_RES_X / 2, this.restartBtnY + this.btnHeight / 2);

      // Exit button
      let exitHovered = this.isOver(this.btnX, this.exitBtnY, this.btnWidth, this.btnHeight);
      this.drawButtons(BUTTON_OPTIONS.redButton,
        exitHovered,
        this.btnX,
        this.exitBtnY,
        this.btnWidth,
        this.btnHeight);

      noStroke();
      fill(255);
      textSize(20);
      text("Exit", BASE_RES_X / 2, this.exitBtnY + this.btnHeight / 2);

      cursor((restartHovered || exitHovered) ? HAND : ARROW);
    }

    mousePressed() {
        if (this.isOver(this.btnX, this.restartBtnY, this.btnWidth, this.btnHeight)) {
          mode = new GameScreen();
        } else if (this.isOver(this.btnX, this.exitBtnY, this.btnWidth, this.btnHeight)) {
          if (typeof TitleScreen === 'function') {
              mode = new TitleScreen();
          } else if (typeof StartScreen === 'function') {
              mode = new StartScreen();
          } else if (typeof MenuScreen === 'function') {
              mode = new MenuScreen();
          } else {
              mode = new GameScreen();
          }
      }
    }

    isOver(x, y, w, h) {
        return scaledMouse.x >= x &&
            scaledMouse.x <= x + w &&
            scaledMouse.y >= y &&
            scaledMouse.y <= y + h;
    }
}
