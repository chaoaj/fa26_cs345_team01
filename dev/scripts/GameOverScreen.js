// Game over screen.
// To show it (e.g. when the central base reaches zero health):
//     mode = new GameOverScreen(this);

let BUTTON_OPTIONS = {
	redButton: {
		primary: { x: 640, y: 240, w: 146, h: 56 },
		hover:   { x: 800, y: 240, w: 146, h: 56 }
	},
	greenButton: {
		primary: { x: 960, y: 240, w: 146, h: 56 },
		hover:   { x: 1120, y: 240, w: 146, h: 56 }
	}
};

const GAMEOVER_ENEMY_DEFS = [
	{
		id: "reaper",
		mode: "reaper_held_bob",
		walkKey: "reaperWalk",
		heldFrameIndex: 2,
		fallbackWalk: [
			{ x: 0,  y: 0, w: 32, h: 32 },
			{ x: 64, y: 0, w: 32, h: 32 },
			{ x: 32, y: 0, w: 32, h: 32 },
			{ x: 96, y: 0, w: 32, h: 32 }
		]
	},
	{
		id: "goblin",
		mode: "walk",
		walkKey: "goblinWalk",
		fallbackWalk: [
			{ x: 0,  y: 45, w: 30, h: 19 },
			{ x: 32, y: 45, w: 30, h: 19 },
			{ x: 64, y: 45, w: 30, h: 19 },
			{ x: 96, y: 45, w: 30, h: 19 }
		]
	},
	{
		id: "skeleton",
		mode: "walk",
		walkKey: "skeletonWalk",
		fallbackWalk: [
			{ x: 0,  y: 75, w: 29, h: 32 },
			{ x: 32, y: 75, w: 29, h: 32 },
			{ x: 64, y: 75, w: 29, h: 32 },
			{ x: 96, y: 75, w: 29, h: 32 }
		]
	}
];

class GameOverScreen {
	constructor(previousGame = null, faction = null) {
		saveProgressLocal();
		this.speed = 1;
        this.troopsPlaced = 0;
        this.enemiesKilled = 0;
        this.timer = 0;

		this.previousGame = previousGame;
		this.faction = faction
			|| (previousGame && (previousGame.faction || previousGame.selectedFaction))
			|| null;

		this.btnWidth = 219;
		this.btnHeight = 84;
		this.btnX = BASE_RES_X / 2 - this.btnWidth / 2;

		// Restart button
		this.restartBtnY = BASE_RES_Y / 2 + 135;

		// Exit button
		this.exitBtnY = BASE_RES_Y / 2 + 230;

		// Standard walk state (goblin / skeleton)
		this.walkTimer = 0;
		this.walkFrame = 0;
		this.walkFrameDuration = 1 / 8;

		// Reaper held-frame bob state
		this.reaperBobPhase = 0;

		// Pick one enemy once for this Game Over screen
		this.enemyDisplay = this.pickRandomEnemy();
	}

	applyFont() {
		if (typeof pixelFont !== "undefined" && pixelFont) {
			textFont(pixelFont);
		}
	}

	pickRandomEnemy() {
		const picked = (typeof gameState !== "undefined" && gameState?.random?.pick)
			? gameState.random.pick(GAMEOVER_ENEMY_DEFS)
			: GAMEOVER_ENEMY_DEFS[Math.floor(Math.random() * GAMEOVER_ENEMY_DEFS.length)];

		const defsSource = (typeof TROOP_OBJECTS !== "undefined" && TROOP_OBJECTS)
			? TROOP_OBJECTS
			: null;

		const frames = (defsSource && Array.isArray(defsSource[picked.walkKey]) && defsSource[picked.walkKey].length > 0)
			? defsSource[picked.walkKey]
			: picked.fallbackWalk;

		return {
			id: picked.id,
			mode: picked.mode,
			frames,
			heldFrameIndex: picked.heldFrameIndex ?? 2
		};
	}

	getEnemySpriteSheet() {
		if (typeof enemySprites !== "undefined" && enemySprites && enemySprites.width > 0) {
			return enemySprites;
		}
		return null;
	}

	getCurrentFrame() {
		const frames = this.enemyDisplay.frames;
		if (this.enemyDisplay.mode === "reaper_held_bob") {
			const safeIdx = Math.min(this.enemyDisplay.heldFrameIndex, frames.length - 1);
			return frames[safeIdx];
		}
		return frames[this.walkFrame % frames.length];
	}

	drawEnemyArt() {
		if (!this.enemyDisplay || !this.enemyDisplay.frames?.length) return;

		const frame = this.getCurrentFrame();
		const sheet = this.getEnemySpriteSheet();

		const cx = BASE_RES_X / 2;
		const baseCy = BASE_RES_Y / 2 - 58;
		const yOffset = this.enemyDisplay.mode === "reaper_held_bob"
			? Math.sin(this.reaperBobPhase) * 6
			: 0;
		const cy = baseCy + yOffset;

		const targetHeight = 160;
		const targetWidth = targetHeight * (frame.w / frame.h);

		push();
		rectMode(CORNER);
		drawingContext.shadowOffsetX = 0;
		drawingContext.shadowOffsetY = 0;
		drawingContext.shadowBlur = 0;

		if (sheet) {
			image(
				sheet,
				cx - targetWidth / 2,
				cy - targetHeight / 2,
				targetWidth,
				targetHeight,
				frame.x,
				frame.y,
				frame.w,
				frame.h
			);
		} else {
			// Fallback placeholder if enemySprites hasn't loaded yet
			fill(180, 60, 60);
			stroke(255);
			strokeWeight(2);
			rect(cx - targetWidth / 2, cy - targetHeight / 2, targetWidth, targetHeight, 6);
		}
		pop();
	}

	tickBefore() {
		background(30, 30, 50);
	}

	tick(dt) {
		if (!this.enemyDisplay?.frames?.length) return;
		const stepDt = dt * this.speed;

		if (this.enemyDisplay.mode === "reaper_held_bob") {
			this.reaperBobPhase += stepDt * 3.5;
			return;
		}

		this.walkTimer += stepDt;
		while (this.walkTimer >= this.walkFrameDuration) {
			this.walkTimer -= this.walkFrameDuration;
			this.walkFrame = (this.walkFrame + 1) % this.enemyDisplay.frames.length;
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

	drawButtons(optionSet, isHovered, x, y, w, h) {
		const frame = isHovered ? optionSet.hover : optionSet.primary;

		push();
		rectMode(CORNER);
		drawingContext.shadowBlur = 0;
		if (typeof buttonSprites !== "undefined" && buttonSprites && buttonSprites.width > 0) {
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
		pop();
	}

	drawAfter() {
		push();
		rectMode(CORNER);
		this.applyFont();
		drawingContext.shadowOffsetX = 0;
		drawingContext.shadowOffsetY = 4;
		drawingContext.shadowBlur = 8;
		drawingContext.shadowColor = color(0, 0, 0, 100);
		textAlign(CENTER, CENTER);
		stroke(165, 31, 45);
		strokeWeight(8);
		fill(255);
		textSize(48);
		text("Game Over!", BASE_RES_X / 2, BASE_RES_Y / 2 - 205);
		pop();

		this.drawEnemyArt();
		this.drawStatsSummary();

		// Restart button
		const restartHovered = this.isOver(this.btnX, this.restartBtnY, this.btnWidth, this.btnHeight);
		this.drawButtons(
			BUTTON_OPTIONS.greenButton,
			restartHovered,
			this.btnX,
			this.restartBtnY,
			this.btnWidth,
			this.btnHeight
		);

		push();
		rectMode(CORNER);
		this.applyFont();
		drawingContext.shadowBlur = 0;
		noStroke();
		fill(255);
		textSize(20);
		textAlign(CENTER, CENTER);
		text("Restart", this.btnX + this.btnWidth / 2, this.restartBtnY + this.btnHeight / 2);
		pop();

		// Exit button
		const exitHovered = this.isOver(this.btnX, this.exitBtnY, this.btnWidth, this.btnHeight);
		this.drawButtons(
			BUTTON_OPTIONS.redButton,
			exitHovered,
			this.btnX,
			this.exitBtnY,
			this.btnWidth,
			this.btnHeight
		);

		push();
		rectMode(CORNER);
		this.applyFont();
		drawingContext.shadowBlur = 0;
		noStroke();
		fill(255);
		textSize(20);
		textAlign(CENTER, CENTER);
		text("Exit", this.btnX + this.btnWidth / 2, this.exitBtnY + this.btnHeight / 2);
		pop();

		cursor((restartHovered || exitHovered) ? HAND : ARROW);
	}

	mousePressed() {
		if (this.isOver(this.btnX, this.restartBtnY, this.btnWidth, this.btnHeight)) {
			cursor(ARROW);
			mode = new GameScreen();
		} else if (this.isOver(this.btnX, this.exitBtnY, this.btnWidth, this.btnHeight)) {
			cursor(ARROW);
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
