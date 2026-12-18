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
		if (typeof saveProgressLocal === "function") {
			saveProgressLocal();
		}
		this.speed = 1;
		this.troopsPlaced = 0;
		this.enemiesKilled = 0;
		this.timer = 0;

		this.previousGame = previousGame;
		this.faction = faction
			|| (previousGame && (previousGame.faction || previousGame.selectedFaction || gameState?.faction?.id))
			|| null;

		// Two-column pop-up card dimensions
		this.boxW = 680;
		this.boxH = 440;
		this.boxX = BASE_RES_X / 2 - this.boxW / 2;
		this.boxY = BASE_RES_Y / 2 - this.boxH / 2;

		// Left column X for stacked stats
		this.statsX = this.boxX + 42;

		// Right column center X and stacked buttons
		this.rightColCenterX = this.boxX + this.boxW * 0.72;
		this.btnWidth = 186;
		this.btnHeight = 68;
		this.btnX = this.rightColCenterX - this.btnWidth / 2;
		this.restartBtnY = this.boxY + 235;
		this.exitBtnY = this.boxY + 320;

		// Standard walk state (goblin / skeleton)
		this.walkTimer = 0;
		this.walkFrame = 0;
		this.walkFrameDuration = 1 / 8;

		// Reaper held-frame bob state
		this.reaperBobPhase = 0;

		// Pick one enemy once for this Game Over screen
		this.enemyDisplay = this.pickRandomEnemy();

		//play relevant music
		battleMusic.stop();
		pauseMusic.stop();
		failureSting.play();
		failureMusic.loop(true);
		failureMusic.play();
	}

	applyFont() {
		if (typeof pixelFont !== "undefined" && pixelFont) {
			textFont(pixelFont);
		}
	}

	pickRandomEnemy() {
		const picked = (typeof gameState !== "undefined" && gameState?.random?.pick)
			? gameState.random.pick(GAMEOVER_ENEMY_DEFS)
			: GAMEOVER_ENEMY_DEFS[0];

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

		const cx = this.rightColCenterX;
		const baseCy = this.boxY + 150;
		const yOffset = this.enemyDisplay.mode === "reaper_held_bob"
			? Math.sin(this.reaperBobPhase) * 6
			: 0;
		const cy = baseCy + yOffset;

		const targetHeight = 115;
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
			fill(180, 60, 60);
			stroke(255);
			strokeWeight(2);
			rect(cx - targetWidth / 2, cy - targetHeight / 2, targetWidth, targetHeight, 6);
		}
		pop();
	}

	drawFrozenBattle() {
		const prev = this.previousGame;
		background(100, 170, 80);
		if (!prev) return;

		// 1. World layer (river + map objects + squads/troops + central base)
		try {
			push();
			if (typeof camera !== "undefined" && camera) {
				if (typeof camera.apply === "function") {
					camera.apply();
				} else if (typeof camera.x === "number" && typeof camera.y === "number" && typeof camera.zoom === "number") {
					translate(BASE_RES_X / 2, BASE_RES_Y / 2);
					scale(camera.zoom);
					translate(-camera.x, -camera.y);
				}
			}

			if (typeof prev.drawRiver === "function") {
				prev.drawRiver();
			}

			for (const drawable of prev.drawables || []) {
				if (!drawable || typeof drawable.draw !== "function") continue;
				if (typeof camera !== "undefined" && camera && typeof camera.isInBounds === "function" && drawable.position && drawable.baseSize) {
					if (!camera.isInBounds(drawable.position, drawable.baseSize)) continue;
				}
				drawable.draw();
			}

			// Draw central base/tower if present and not already drawn via drawables
			if (prev.tower) {
				if (Array.isArray(prev.tower.troops)) {
					for (const baseTroop of prev.tower.troops) {
						if (baseTroop && typeof baseTroop.draw === "function" && !(prev.drawables || []).includes(baseTroop)) {
							baseTroop.draw();
						}
					}
				}
				if (typeof prev.tower.draw === "function" && !(prev.drawables || []).includes(prev.tower)) {
					prev.tower.draw();
				}
			}
			pop();
		} catch (err) {
			console.warn("Could not draw world objects in frozen battle:", err);
		}

		// 2. Screen-space UI (top/bottom bars)
		try {
			push();
			if (prev.ui && typeof prev.ui.draw === "function") {
				prev.ui.draw();
			}
			pop();
		} catch (err) {
			console.warn("Could not draw UI in frozen battle:", err);
		}
	}

	getPopupTheme() {
		const factionKey = String(
			this.faction?.id || this.faction || gameState?.faction?.id || "imperial"
		).toLowerCase();

		const fallbackColors = {
			imperial: [90, 20, 20],
			spiritbound: [20, 50, 45],
			steampunk: [25, 40, 70]
		};

		const base = (typeof FACTION_BAR_COLORS !== "undefined" && FACTION_BAR_COLORS[factionKey])
			? FACTION_BAR_COLORS[factionKey]
			: (fallbackColors[factionKey] || [45, 45, 65]);

		return {
			bgR: Math.max(20, Math.round(base[0] * 0.75)),
			bgG: Math.max(20, Math.round(base[1] * 0.75)),
			bgB: Math.max(30, Math.round(base[2] * 0.75)),
			borderR: Math.min(255, Math.round(base[0] * 1.4 + 65)),
			borderG: Math.min(255, Math.round(base[1] * 1.4 + 65)),
			borderB: Math.min(255, Math.round(base[2] * 1.4 + 65))
		};
	}

	drawPopupCard() {
		const theme = this.getPopupTheme();

		push();
		rectMode(CORNER);
		// Dim the frozen battle behind the pop-up
		noStroke();
		fill(0, 0, 0, 145);
		rect(0, 0, BASE_RES_X, BASE_RES_Y);

		// Pop-up modal box
		fill(theme.bgR, theme.bgG, theme.bgB, 235);
		stroke(theme.borderR, theme.borderG, theme.borderB, 245);
		strokeWeight(3);
		rect(this.boxX, this.boxY, this.boxW, this.boxH, 12);
		pop();
	}

	tickBefore() {
		this.drawFrozenBattle();
		this.drawPopupCard();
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

		const rows = [
			{ label: "Troops Placed", value: String(troopsPlaced) },
			{ label: "Kills", value: String(kills) },
			{ label: "Waves", value: String(waves) },
			{ label: "Time", value: timeStr }
		];

		push();
		rectMode(CORNER);
		this.applyFont();
		drawingContext.shadowBlur = 0;
		noStroke();

		const startY = this.boxY + 135;
		const rowStep = 58;

		textAlign(LEFT, TOP);
		textSize(12);
		fill(195, 205, 220);
		text("BATTLE STATS", this.statsX, this.boxY + 98);

		for (let i = 0; i < rows.length; i++) {
			const y = startY + i * rowStep;
			fill(180, 192, 210);
			textSize(12);
			textAlign(LEFT, TOP);
			text(rows[i].label, this.statsX, y);

			fill(255);
			textSize(18);
			textAlign(LEFT, TOP);
			text(rows[i].value, this.statsX, y + 25);
		}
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
		textSize(44);
		text("Game Over!", BASE_RES_X / 2, this.boxY + 46);
		pop();

		// Subtle vertical divider between stats and right column
		push();
		stroke(255, 255, 255, 35);
		strokeWeight(2);
		const dividerX = this.boxX + this.boxW * 0.44;
		line(dividerX, this.boxY + 92, dividerX, this.boxY + this.boxH - 36);
		pop();

		this.drawStatsSummary();
		this.drawEnemyArt();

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
		textSize(18);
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
		textSize(18);
		textAlign(CENTER, CENTER);
		text("Exit", this.btnX + this.btnWidth / 2, this.exitBtnY + this.btnHeight / 2);
		pop();

		cursor((restartHovered || exitHovered) ? HAND : ARROW);
	}

	mousePressed() {
		if (this.isOver(this.btnX, this.restartBtnY, this.btnWidth, this.btnHeight)) {
			cursor(ARROW);
			failureMusic.stop();
			uiClickSound.play();
			mode = new GameScreen();
		} else if (this.isOver(this.btnX, this.exitBtnY, this.btnWidth, this.btnHeight)) {
			cursor(ARROW);
			failureMusic.stop();
			uiClickSound.play();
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
