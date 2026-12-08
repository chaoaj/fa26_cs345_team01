// Game over screen.
// To show it (e.g. when the central base reaches zero health):
//     mode = new GameOverScreen();

// Game win condition
// To show it (e.g. after 3 waves pop up asks to contuine or end)
//     mode = new VictoryScreen();
class GameOverScreen {
    constructor() {
        saveProgressLocal();
        this.speed = 1;

        this.btnWidth = 200;
        this.btnHeight = 50;
        this.btnX = BASE_RES_X / 2 - this.btnWidth / 2;

      // Restart button 
        this.restartBtnY = BASE_RES_Y / 2 + 25;

      // Exit button 
      this.exitBtnY = BASE_RES_Y / 2 + 90;
    }

    tickBefore() {
        background(30, 30, 50);
    }

    tick(dt) {
    }

    drawAfter() {
        textAlign(CENTER, CENTER);
        noStroke();
        fill(225, 90, 90);
        textSize(48);
        text("Game Over!", BASE_RES_X / 2, BASE_RES_Y / 2 - 60);

      // Restart button
      let restartHovered = this.isOver(this.btnX, this.restartBtnY, this.btnWidth, this.btnHeight);
      fill(restartHovered ? color(100, 180, 130) : color(70, 145, 100));
      stroke(255);
      rect(this.btnX, this.restartBtnY, this.btnWidth, this.btnHeight, 10);

      noStroke();
      fill(255);
      textSize(20);
      text("Restart", BASE_RES_X / 2, this.restartBtnY + this.btnHeight / 2);

      // Exit button
      let exitHovered = this.isOver(this.btnX, this.exitBtnY, this.btnWidth, this.btnHeight);
      fill(exitHovered ? color(210, 110, 110) : color(170, 75, 75));
      stroke(255);
      rect(this.btnX, this.exitBtnY, this.btnWidth, this.btnHeight, 10);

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