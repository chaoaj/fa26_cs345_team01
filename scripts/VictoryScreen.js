// Game win condition
// To show it (e.g. after 3 waves pop up asks to contuine or end)
//     mode = new VictoryScreen();
let VICTORY_OPTIONS = {
    redButton: {
    primary: { x: 640, y: 240, w: 146, h: 56 },
        hover: { x: 800, y: 240, w: 146, h: 56 }
    },
    greenButton: {
        primary: { x: 960, y: 240, w: 146, h: 56 },
        hover: { x: 1120, y: 240, w: 146, h: 56 },
    },
    imperialGem:  { x: 0,   y: 272, w: 160, h: 184 },
    spiritGem:    { x: 176,  y: 272, w: 144, h: 193 },
    steamGem:      { x: 336, y: 272, w: 170, h: 173 },

}
class VictoryScreen {
    constructor(previousGame = null, faction = null) {
        saveProgressLocal();
        this.speed = 1;

        this.previousGame = previousGame;
        this.faction = faction
            || (previousGame && (previousGame.faction || previousGame.selectedFaction))
            || null;

        this.btnWidth = 219;
		this.btnHeight = 84;
		this.btnX = BASE_RES_X / 2 - this.btnWidth / 2;

        // Restart button
        this.restartBtnY = BASE_RES_Y / 2 + 150;

        // Exit button
        this.exitBtnY = BASE_RES_Y / 2 + 250;
    }
    getFactionGem() {
    const id = (typeof gameState !== "undefined" && gameState?.faction?.id
        ? gameState.faction.id
        : "imperial"
    ).toLowerCase();

    if (id === "imperial") return VICTORY_OPTIONS.imperialGem;
    if (id === "spiritbound") return VICTORY_OPTIONS.spiritGem;
    if (id === "steampunk") return VICTORY_OPTIONS.steamGem;
    return null;
}
getFactionGlow(id) {
    if (id === "imperial") return [255, 90, 90];
    if (id === "spiritbound") return [80, 220, 120];
    if (id === "steampunk") return [100, 160, 255];
    return [255, 220, 120];
}
drawFactionEmblem() {
    const id = (typeof gameState !== "undefined" && gameState?.faction?.id
        ? gameState.faction.id
        : (typeof this.faction === "string" ? this.faction : this.faction?.id || "imperial")
    ).toLowerCase();

    const cx = BASE_RES_X / 2;
    const baseCy = BASE_RES_Y / 2 - 70;
    const floatOffset = sin(frameCount * 0.04) * 6;
    const cy = baseCy + floatOffset;
    const targetHeight = 200;
    const gem = this.getFactionGem();
    const glow = this.getFactionGlow(id);

    if (gem && typeof buttonSprites !== "undefined" && buttonSprites) {
        const targetWidth = targetHeight * (gem.w / gem.h);
        push();
        let ctx = drawingContext;
        ctx.shadowBlur = 32;
        ctx.shadowColor = color(glow[0], glow[1], glow[2], 200);

        image(
            buttonSprites,
            cx - targetWidth / 2,
            cy - targetHeight / 2,
            targetWidth,
            targetHeight,
            gem.x,
            gem.y,
            gem.w,
            gem.h
        );
        pop();
        return;
    }
}
    drawStatsSummary() {
	const src = this.previousGame || (typeof gameState !== "undefined" ? gameState : null);
	if (!src) return;

	const troopsPlaced = src.troopsPlaced ?? 0;
	const kills = src.enemiesKilled ?? 0;
	const waves = src.ui?.wave ?? 0;
	const elapsed = Math.max(0, Math.floor(src.timer ?? 0));
	const mins = Math.floor(elapsed / 60);
	const secs = String(elapsed % 60).padStart(2, "0");
	const timeStr = `${mins}:${secs}`;

	push();
	rectMode(CORNER);
	textAlign(CENTER, CENTER);
	if (typeof pixelFont !== "undefined" && pixelFont) {
		textFont(pixelFont);
	}
	drawingContext.shadowBlur = 0;
	noStroke();
	fill(235, 240, 248);
	textSize(13);
	text(
		`Troops Placed: ${troopsPlaced}   •   Kills: ${kills}   •   Waves: ${waves}   •   Time: ${timeStr}`,
		BASE_RES_X / 2,
		BASE_RES_Y / 2 + 88
	);
	pop();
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
        stroke(45, 145, 64);
        strokeWeight(8);
        fill(255);
        textSize(48);
        text("Victory!", BASE_RES_X / 2, BASE_RES_Y / 2 - 250);
        this.drawFactionEmblem();
        this.drawStatsSummary();
        // Restart button
        let restartHovered = this.isOver(this.btnX, this.restartBtnY, this.btnWidth, this.btnHeight);
        this.drawButtons(VICTORY_OPTIONS.greenButton,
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
        this.drawButtons(VICTORY_OPTIONS.redButton,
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
