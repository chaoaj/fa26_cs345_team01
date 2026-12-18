// Game win condition
// To show it (e.g. after 3 waves pop up asks to continue or end)
//     mode = new VictoryScreen(this);

let VICTORY_OPTIONS = {
	redButton: {
		primary: { x: 640, y: 240, w: 146, h: 56 },
		hover:   { x: 800, y: 240, w: 146, h: 56 }
	},
	greenButton: {
		primary: { x: 960, y: 240, w: 146, h: 56 },
		hover:   { x: 1120, y: 240, w: 146, h: 56 }
	},
	imperialGem: { x: 0,   y: 272, w: 160, h: 184 },
	spiritGem:   { x: 176, y: 272, w: 144, h: 193 },
	steamGem:    { x: 336, y: 272, w: 170, h: 173 }
};

class VictoryScreen {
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

		// Two-column pop-up card dimensions (matches GameOverScreen)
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

		// play relevant music
		battleMusic.stop();
		pauseMusic.stop();
		victoryFanfare.play();
		victoryMusic.loop(true);
		victoryMusic.play();
	}

	applyFont() {
		if (typeof pixelFont !== "undefined" && pixelFont) {
			textFont(pixelFont);
		}
	}

	getFactionId() {
		return String(
			(typeof gameState !== "undefined" && gameState?.faction?.id)
				? gameState.faction.id
				: (typeof this.faction === "string" ? this.faction : this.faction?.id || "imperial")
		).toLowerCase();
	}

	getFactionGem() {
		const id = this.getFactionId();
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
		const id = this.getFactionId();
		const cx = this.rightColCenterX;
		const baseCy = this.boxY + 150;
		const floatOffset = sin(frameCount * 0.04) * 6;
		const cy = baseCy + floatOffset;
		const targetHeight = 120;
		const gem = this.getFactionGem();
		const glow = this.getFactionGlow(id);

		push();
		rectMode(CORNER);
		if (gem && typeof buttonSprites !== "undefined" && buttonSprites && buttonSprites.width > 0) {
			const targetWidth = targetHeight * (gem.w / gem.h);
			let ctx = drawingContext;
			ctx.shadowOffsetX = 0;
			ctx.shadowOffsetY = 0;
			ctx.shadowBlur = 24;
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
		} else {
			fill(glow[0], glow[1], glow[2]);
			stroke(255);
			strokeWeight(2);
			rect(cx - 42, cy - 42, 84, 84, 12);
		}
		pop();
	}

	isRiverVisible(prev) {
		if (!prev || !Array.isArray(prev.river) || prev.river.length === 0) {
			return false;
		}
		if (typeof camera === "undefined" || !camera) {
			return true;
		}

		const riverHalfW = 24;
		let minX = Infinity;
		let maxX = -Infinity;
		let minY = Infinity;
		let maxY = -Infinity;

		for (const pt of prev.river) {
			if (!pt) continue;
			if (pt.x < minX) minX = pt.x;
			if (pt.x > maxX) maxX = pt.x;
			if (pt.y < minY) minY = pt.y;
			if (pt.y > maxY) maxY = pt.y;
		}

		if (!Number.isFinite(minX) || !Number.isFinite(minY)) {
			return false;
		}

		const centerX = (minX + maxX) / 2;
		const centerY = (minY + maxY) / 2;
		const spanW = Math.max(riverHalfW * 2, maxX - minX + riverHalfW * 2);
		const spanH = Math.max(16, maxY - minY);

		if (typeof camera.isInBounds === "function") {
			return camera.isInBounds(
				{ x: centerX, y: centerY },
				{ baseW: spanW, baseH: spanH }
			);
		}

		if (typeof camera.x === "number" && typeof camera.y === "number" && typeof camera.zoom === "number" && camera.zoom > 0) {
			const halfViewW = (BASE_RES_X / 2) / camera.zoom;
			const halfViewH = (BASE_RES_Y / 2) / camera.zoom;
			const viewLeft = camera.x - halfViewW;
			const viewRight = camera.x + halfViewW;
			const viewTop = camera.y - halfViewH;
			const viewBottom = camera.y + halfViewH;

			return (
				maxX + riverHalfW >= viewLeft &&
				minX - riverHalfW <= viewRight &&
				maxY >= viewTop &&
				minY <= viewBottom
			);
		}

		return true;
	}

	drawFrozenBattle() {
		const prev = this.previousGame;
		background(100, 170, 80);
		if (!prev) return;

		// 1. World layer (river + map objects + troops/projectiles)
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
				if (
					typeof camera !== "undefined" &&
					camera &&
					typeof camera.isInBounds === "function" &&
					drawable.position &&
					drawable.baseSize
				) {
					if (!camera.isInBounds(drawable.position, drawable.baseSize)) continue;
				}

				try {
					push();
					drawable.draw();
				} catch (itemErr) {
					console.warn("Skipped a drawable in frozen battle:", itemErr);
				} finally {
					pop();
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
		const factionKey = this.getFactionId();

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
		const victoryPoints = src.removeVP ? 0 : (src.awardedVP ?? 0);

		const rows = [
			{ label: "Troops Placed", value: String(troopsPlaced) },
			{ label: "Kills", value: String(kills) },
			{ label: "Waves", value: String(waves) },
			{ label: "Time", value: timeStr },
			{ label: "Victory Points", value: `+${victoryPoints}` }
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
		stroke(45, 145, 64);
		strokeWeight(8);
		fill(255);
		textSize(44);
		text("Victory!", BASE_RES_X / 2, this.boxY + 46);
		pop();

		// Subtle vertical divider between stats and right column
		push();
		stroke(255, 255, 255, 35);
		strokeWeight(2);
		const dividerX = this.boxX + this.boxW * 0.44;
		line(dividerX, this.boxY + 92, dividerX, this.boxY + this.boxH - 36);
		pop();

		this.drawStatsSummary();
		this.drawFactionEmblem();

		// Restart button
		const restartHovered = this.isOver(this.btnX, this.restartBtnY, this.btnWidth, this.btnHeight);
		this.drawButtons(
			VICTORY_OPTIONS.greenButton,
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
			VICTORY_OPTIONS.redButton,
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
			victoryMusic.stop();
			uiClickSound.play();
			mode = new GameScreen();
		} else if (this.isOver(this.btnX, this.exitBtnY, this.btnWidth, this.btnHeight)) {
			cursor(ARROW);
			victoryMusic.stop();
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
