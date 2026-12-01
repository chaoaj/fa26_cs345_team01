
const MAP_OBJECTS = {
	treeGreen: { x: 0, y: 0, w: 32, h: 64 },
	treePine: { x: 32, y: 0, w: 32, h: 64 },
	logHorizontal: { x: 64, y: 0, w: 64, h: 32 },
	bush: { x: 128, y: 0, w: 32, h: 32 },
	deadTree: { x: 160, y: 0, w: 32, h: 64 },
	mushroomCluster: { x: 192, y: 0, w: 32, h: 32 },
	tallRock: { x: 224, y: 0, w: 32, h: 32 },

	stump: { x: 64, y: 32, w: 32, h: 32 },
	simpleRock: { x: 96, y: 32, w: 32, h: 32 },
	rockPair: { x: 128, y: 32, w: 32, h: 32 },
	singleMushroom: { x: 192, y: 32, w: 32, h: 32 },
	rockCluster: { x: 224, y: 32, w: 32, h: 32 },

	willowTree: { x: 0, y: 64, w: 64, h: 64 },
	fence: { x: 64, y: 64, w: 64, h: 32 },
	scarecrow: { x: 128, y: 64, w: 32, h: 64 },
	pumpkins: { x: 160, y: 64, w: 32, h: 32 },
	fern: { x: 192, y: 64, w: 32, h: 32 },
	flatRock: { x: 224, y: 64, w: 32, h: 32 },

	grassTuft1: { x: 64, y: 96, w: 32, h: 32 },
	grassTuft2: { x: 96, y: 96, w: 32, h: 32 },
	tower: { x: 0, y: 128, w: 64, h: 108 }
};

const generalTypes = [
	{ value: 'treeGreen', weight: 120 },
	{ value: 'treePine', weight: 120 },
	{ value: 'logHorizontal', weight: 16 },
	{ value: 'bush', weight: 48 },
	{ value: 'deadTree', weight: 40 },
	{ value: 'mushroomCluster', weight: 5 },
	{ value: 'tallRock', weight: 7 },
	{ value: 'stump', weight: 10 },
	{ value: 'simpleRock', weight: 10 },
	{ value: 'rockPair', weight: 8 },
	{ value: 'singleMushroom', weight: 4 },
	{ value: 'rockCluster', weight: 6 },
	{ value: 'willowTree', weight: 48 },
	{ value: 'fence', weight: 6 },
	{ value: 'pumpkins', weight: 2 },
	{ value: 'fern', weight: 32 },
	{ value: 'flatRock', weight: 7 },
];

class GameScreen {
	constructor() {
		this.btnWidth = 100;
		this.btnHeight = 40;
		this.selected = "None";
		this.troops = [];
		this.colliders = [];
		this.drawables = [];
		this.playerSquads = new Set();
		this.enemySquads = new Set();
		this.playerTeam = { colors: TEAMS.PLAYER };

		// Game speed. Game logic uses dt * timeScale, so pausing freezes the battle and
		// wave timer while the camera and UI keep working with the real dt
		this.speed = 1;
		this.paused = false;

		// added battle interface UI to be loaded
		this.ui = new BattleInterfaceUI(this.playerTeam, this);

		// Squad clicked on the map. The battle UI shows its stats
		this.selectedSquad = null;
		this.ui.currency = 1000 * gameState.economyMultiplier * (debugMode ? 100 : 1);
		this.ui.wave = 1;
		this.ui.waveTime = 90;

		this.towerX = MAP_W / 2;
		this.towerY = MAP_H / 2;
		const squadBase = squadBases.base;
		this.tower = new Squad(this.towerX, this.towerY, 0, squadBase, true, this);

		// Central base health
		this.baseMaxHealth = troopBases.base ? troopBases.base.health : 100;
		this.baseHealth = this.baseMaxHealth;

		// Create randomized river
		this.river = [];

		// Randomly choose whether river is on left or right side
		this.riverOnLeft = gameState.random.bool();

		let baseRiverX = this.riverOnLeft ? MAP_W * 0.2 : MAP_W * 0.8;
		let riverSeed = gameState.random.next(1000);

		for (let y = -20; y <= MAP_H + 20; y += 8) {
			noiseSeed(hashSeed(`${gameState.seed}:river`)); // This way the noise function also uses our seed
			let offset = map(noise(riverSeed + y * 0.02), 0, 1, -50, 50);
			let x = baseRiverX + offset;

			// Keep river away from the tower
			if (this.riverOnLeft) {
				x = constrain(x, 35, this.towerX - 120);
			} else {
				x = constrain(x, this.towerX + 120, MAP_W - 35);
			}

			this.river.push({ x, y });
		}

		this.mapObjects = [];
		this.grassObjects = [];

		let spawnedScarecrow = false;
		const powered = Math.round(Math.pow(MAP_W / RES_X, 1.8));

		for (let i = 0; i < 350 * powered; i++) {
			// Pick type first so we know its size properties for proper placement boundaries
			let type;
			if (!spawnedScarecrow && gameState.random.chance(0.15)) {
				type = 'scarecrow';
				spawnedScarecrow = true;
			} else {
				type = gameState.random.weighted(generalTypes);
			}

			let isWide = (
				type === 'logHorizontal' || type === 'fence' ||
				type === 'rockCluster' || type === 'willowTree'
			);

			let isTall = (
				type === 'treeGreen' || type === 'treePine' ||
				type === 'deadTree' || type === 'willowTree' ||
				type === 'scarecrow'
			);

			let minY = isTall ? 25 : 0;
			let y = gameState.random.range(minY, MAP_H);

			let currentRiverX = MAP_W * 0.5;
			for (let point of this.river) {
				if (abs(point.y - y) < 8) {
					currentRiverX = point.x;
					break;
				}
			}

			let riverBuffer = isWide ? 90 : 60;

			let leftSpace = (currentRiverX - riverBuffer);
			let rightSpace = MAP_W - (currentRiverX + riverBuffer);

			let x;
			let chooseLeft = gameState.random.next(leftSpace + rightSpace) < leftSpace;

			if (chooseLeft && leftSpace > 40) {
				x = gameState.random.next(currentRiverX - riverBuffer);
			} else if (!chooseLeft && rightSpace > 40) {
				x = gameState.random.range(currentRiverX + riverBuffer, MAP_W);
			} else {
				x = leftSpace > rightSpace
					? gameState.random.next(currentRiverX - riverBuffer)
					: gameState.random.range(currentRiverX + riverBuffer, MAP_W);
			}

			// Tower exclusion zone
			let towerLeft = this.towerX - 75;
			let towerRight = this.towerX + 75;
			let towerTop = this.towerY - 115;
			let towerBottom = this.towerY + 160;

			let nearTower = (
				x >= towerLeft && x <= towerRight &&
				y >= towerTop && y <= towerBottom
			);

			// Minimum spacing distance
			let tooClose = false;
			for (let existing of this.mapObjects) {
				if (dist(x, y, existing.position.x, existing.position.y) < existing.getBaseDirectionalRadius(Math.atan2(existing.position.y - y, existing.position.x - x))) {
					tooClose = true;
					break;
				}
			}

			// Edge density gradient
			let edgeDist = Math.min(
				x, MAP_W - x,
				y, MAP_H - y
			);

			let edgeFactor = Math.max(0, 1 - edgeDist / (MAP_W * 0.3));

			let spawnChance = 0.05 + 0.95 * Math.pow(edgeFactor, 4);

			if (!nearTower && !tooClose && gameState.random.chance(spawnChance)) {
				const mO = new MapObject(`${type}_${i}`, new Position(x, y), {
					type,
					visual: new Visual(function (cols) {
						let cut = MAP_OBJECTS[type];
						let scaleFactor = 2;
						let destW = cut.w * scaleFactor;
						let destH = cut.h * scaleFactor;
						image(mapSprites, 0, 0, destW, destH, cut.x, cut.y, cut.w, cut.h);
					}),
					base: BASES[type] ?? BASES.DEFAULT
				});

				this.registerMapObj(mO);
			}
		}
		console.log("Successfully initialized GameScreen with", this.mapObjects.length, "objects.")
		// GRASS TUFT PLACEMENT
		for (let i = 0; i < 200 * powered; i++) {
			let y = gameState.random.range(80, MAP_H - 40);
			let currentRiverX = MAP_W * 0.5;
			for (let point of this.river) {
				if (abs(point.y - y) < 8) {
					currentRiverX = point.x;
					break;
				}
			}

			let edgePadding = 50;
			let riverBuffer = 45;
			let leftSpace = (currentRiverX - riverBuffer) - edgePadding;
			let rightSpace = (MAP_W - edgePadding) - (currentRiverX + riverBuffer);

			let x;
			let chooseLeft = gameState.random.next(leftSpace + rightSpace) < leftSpace;

			if (chooseLeft && leftSpace > 20) {
				x = gameState.random.range(edgePadding, currentRiverX - riverBuffer);
			} else if (!chooseLeft && rightSpace > 20) {
				x = gameState.random.range(currentRiverX + riverBuffer, MAP_W - edgePadding);
			} else {
				x = leftSpace > rightSpace ? gameState.random.range(edgePadding, currentRiverX - riverBuffer) : gameState.random.range(currentRiverX + riverBuffer, MAP_W - edgePadding);
			}

			let towerLeft = this.towerX - 75;
			let towerRight = this.towerX + 75;
			let towerTop = this.towerY - 115;
			let towerBottom = this.towerY + 160;

			let nearTower = (x >= towerLeft && x <= towerRight && y >= towerTop && y <= towerBottom);

			if (!nearTower) {
				let type = gameState.random.pick(['grassTuft1', 'grassTuft2']);
				const base = BASES[type] ?? BASES.DEFAULT;
				this.registerGrass({
					position: new Position(x, y),
					baseSize: base,
					draw: function (cols) {
						let cut = MAP_OBJECTS[type];
						let scaleFactor = 1.2; // Smaller size for grass!
						push();
						imageMode(CENTER);
						let destW = cut.w * scaleFactor;
						let destH = cut.h * scaleFactor;
						if (typeof mapSprites !== 'undefined' && mapSprites && mapSprites.width > 0) {
							image(mapSprites, x - base.baseOffset.x, y - base.baseOffset.y, destW, destH, cut.x, cut.y, cut.w, cut.h);
						}
						pop()
					},
					hideSmall: true,
					type
				});
			}
		}
	}

	/**
	 * Multiplier for game time: 0 while paused, otherwise the current speed
	 * @returns {number}
	 */
	get timeScale() {
		return this.paused ? 0 : this.speed;
	}

	togglePause() {
		this.paused = !this.paused;
	}

	keyPressed() {
		// Space toggles pause
		if (key === ' ') {
			this.togglePause();
			return false;
		}
	}

	tickBefore() {
		// Green grass background
		background(100, 170, 80);
	}

	drawRiver() {
		noFill();

		// River bank
		stroke(70, 140, 100);
		strokeWeight(42);
		beginShape();
		for (let point of this.river) {
			vertex(point.x, point.y);
		}
		endShape();

		// Water
		stroke(50, 130, 220);
		strokeWeight(32);
		beginShape();
		for (let point of this.river) {
			vertex(point.x, point.y);
		}
		endShape();

		noStroke();
	}

	/**
 * Damage the central base. Reaching zero health ends the game.
 * @param {number} amount damage dealt to the base
 */
	damageBase(amount) {
		this.baseHealth = Math.max(0, this.baseHealth - amount);
		if (this.baseHealth <= 0) {
			mode = new GameOverScreen();
		}
	}

	/**
	 * Whether the mouse is over the central base (tower sprite is 128 x 216, centered)
	 * @returns {boolean}
	 */
	isOverBase() {
		// Use map coordinates if the camera is running, since the tower sits on the map
		const mPos = (typeof camera !== 'undefined' && camera)
			? camera.screenToWorld(mouseX, mouseY)
			: new Position(mouseX, mouseY);

		return Math.abs(mPos.x - this.towerX) <= 64 &&
			Math.abs(mPos.y - this.towerY) <= 108;
	}

	drawBaseHealthBar() {
		// Only show the bar while the mouse is over the base
		if (!this.isOverBase()) {
			return;
		}

		const barW = 100;
		const barH = 10;
		const offsetX = 7; // nudge the bar to the right
		const x = this.towerX - barW / 2 + offsetX;
		const y = this.towerY - 120; // above the tower
		const fraction = this.baseHealth / this.baseMaxHealth;

		// Background
		stroke(255);
		strokeWeight(1);
		fill(60);
		rect(x, y, barW, barH);

		// Health: green, then yellow, then red as it drops
		noStroke();
		if (fraction > 0.5) {
			fill(60, 255, 80);
		} else if (fraction > 0.25) {
			fill(255, 230, 0);
		} else {
			fill(225, 50, 50);
		}
		rect(x, y, barW * fraction, barH);
	}

	tick(dt) {
		// Game time: scaled by speed, 0 while paused. Use gameDt for anything that should
		// freeze on pause (timers, troop movement, attacks). Camera movement keeps the real dt
		const gameDt = dt * this.timeScale;

		// battle interface make timer tick down
		this.ui.waveTime = Math.max(0, this.ui.waveTime - gameDt);

		let dx = 0;
		let dy = 0;
		const dC = dt * 400 / camera.zoom;
		if (keyIsDown('w')) {
			dy -= dC;
		}
		if (keyIsDown('s')) {
			dy += dC;
		}
		if (keyIsDown('a')) {
			dx -= dC;
		}
		if (keyIsDown('d')) {
			dx += dC;
		}
		if (dx !== 0 || dy !== 0) {
			camera.move(dx, dy);
		}
		// Draw river first
		this.drawRiver();

		if (this.selectedSquad) {
			for (const troop of this.selectedSquad.troops) {
				noFill();
				stroke(255, 215, 0);
				const base = troop.base.baseSize;
				strokeWeight(base.baseH / 3);
				ellipse(troop.position.x, troop.position.y, base.baseW * 2, base.baseH * 2);
			}
		}
		// this.troops.sort((a, b) => a.position.y - b.position.y);
		this.drawables.sort((a, b) => (a.position.y + a.baseSize.baseH / 2) - (b.position.y + b.baseSize.baseH / 2));
		if (gameDt > 0) {
			for (const troop of this.troops) {
				// calculate troop movement
				troop.updateMovement(gameDt);
			}
			const contacts = generateContacts(this.troops);
			solveCollisions(contacts, 5);
			for (const troop of this.troops) {
				troop.finishMovement(gameDt);
			}
		}
		for (const drawable of this.drawables) {
			if (!camera.isInBounds(drawable.position, drawable.baseSize))
				continue;
			if (drawable.hideSmall) {
				let zoomProgress = constrain(
					(camera.zoom - 1 / mScale) / (1 / mScale),
					0, 1
				);

				if (zoomProgress <= 0)
					continue;

				const pos = camera.worldToScreen(drawable.position.x, drawable.position.y);

				const revealX = zoomProgress * RES_X / 2;
				const revealY = zoomProgress * RES_Y / 2;

				const halfW = drawable.baseSize.baseW * camera.zoom / 2;
				const halfH = drawable.baseSize.baseH * camera.zoom / 2;

				const dx = (pos.x - mouseX) / (revealX + halfW);
				const dy = (pos.y - mouseY) / (revealY + halfH);

				if (camera.zoom < 1 && dx * dx + dy * dy > 1)
					continue;
			}
			drawable.draw();
			if (debugMode) {
				push();
				noFill();
				strokeWeight(2);
				stroke(255, 255, 255, 75);
				rectMode(CENTER);
				translate(drawable.position.x, drawable.position.y);
				if (Math.abs(drawable.position.angle) > Math.PI / 2) // Facing left
					scale(-1, 1);
				rect(-drawable.baseSize.baseOffset.x, -drawable.baseSize.baseOffset.y, drawable.baseSize.imageW, drawable.baseSize.imageH);
				if (drawable.baseSize.collides)
					stroke(255, 0, 0);
				else
					stroke(0, 255, 0);
				rect(0, 0, drawable.baseSize.baseW, drawable.baseSize.baseH);
				pop();
			}
		}

		// draw central base health 
		// this.drawBaseHealthBar();
	}
	registerTroop(obj) {
		this.troops.push(obj);
		this.registerCollider(obj);
		this.registerDraw(obj);
	}
	registerMapObj(obj) {
		this.mapObjects.push(obj);
		if (obj.collides) {
			this.registerCollider(obj);
		}
		this.registerDraw(obj);
	}
	registerGrass(obj) {
		this.grassObjects.push(obj);
		this.registerDraw(obj);
	}
	registerCollider(obj) {
		this.colliders.push(obj);
	}
	registerDraw(obj) {
		this.drawables.push(obj);
	}
	drawAfter() {
		// Draw top taskbar
		noStroke();
		fill(50, 70, 50);
		rect(0, 0, RES_X, 60);

		// Taskbar buttons
		this.drawButton("Build", 20);
		this.drawButton("Upgrade", 130);
		this.drawButton("Shop", 240);
		this.drawButton("Settings", 350);

		// Display selected option
		fill(255);
		noStroke();
		textAlign(LEFT, CENTER);
		textSize(16);
		text("Selected: " + this.selected, 15, RES_Y - 20);

		if (this.paused) {
			this.drawPausedOverlay();
		}

		// battle interface UI
		this.ui.draw();

	}

	/**
	 * Dim the map and show PAUSED between the top and bottom bars
	 */
	drawPausedOverlay() {
		noStroke();
		fill(0, 0, 0, 90);
		rect(0, 60, RES_X, this.ui.barY - 60);

		fill(255);
		textAlign(CENTER, CENTER);
		textSize(40);
		text("PAUSED", RES_X / 2, RES_Y / 2);
		textSize(16);
		text("Press Space or click play to resume", RES_X / 2, RES_Y / 2 + 36);
	}

	drawButton(label, x) {
		let y = 10;

		let isHovered = mouseX >= x &&
			mouseX <= x + this.btnWidth &&
			mouseY >= y &&
			mouseY <= y + this.btnHeight;

		if (isHovered) {
			fill(120, 170, 100);
			cursor(HAND);
		} else {
			fill(80, 120, 70);
			cursor(ARROW);
		}

		stroke(255);
		strokeWeight(1);
		rect(x, y, this.btnWidth, this.btnHeight, 5);

		noStroke();
		fill(255);
		textAlign(CENTER, CENTER);
		textSize(16);
		text(label, x + this.btnWidth / 2,
			y + this.btnHeight / 2);
	}

	mousePressed() {
		// check if battle UI is pressed
		if (this.ui.mousePressed()) {
			return;
		}

		const mPos = camera.screenToWorld(mouseX, mouseY);

		const isRightClick =
			mouseButton === RIGHT ||
			mouseButton === 'right' ||
			Boolean(mouseButton && mouseButton.right);

		// Right-click moves the currently selected squad to mPos
		if (isRightClick) {
			if (mouseY >= 60 && mouseY < this.ui.barY && this.selectedSquad) {
				this.moveSquadTo(this.selectedSquad, mPos);
			}
			return;
		}

		const isLeftClick =
			mouseButton === LEFT ||
			mouseButton === 'left' ||
			Boolean(mouseButton && mouseButton.left) ||
			mouseButton == null;

		if (!isLeftClick) {
			return;
		}

		if (mouseY >= 10 && mouseY <= 50) {
			if (mouseX >= 20 && mouseX <= 120) {
				this.selected = "Build";
			} else if (mouseX >= 130 && mouseX <= 230) {
				this.selected = "Upgrade";
			} else if (mouseX >= 240 && mouseX <= 340) {
				this.selected = "Shop";
			} else if (mouseX >= 350 && mouseX <= 450) {
				this.selected = "Settings";
			}
		}

		if (mouseY < 60) {
			return;
		}

		if (this.ui.selectedSquadBase) {
			this.spawnTroop(mPos);
			return;
		}
		let selected = null;
		let maxDst = Infinity;
		for (const trp of this.troops) {
			const dst = trp.position.distanceTo(mPos);
			const sizeBase = trp.getDirectionalRadius(mPos);
			if (dst > sizeBase * 1.25) {
				continue;
			}
			const cDst = dst - sizeBase;
			if (cDst < maxDst) {
				maxDst = cDst;
				selected = trp;
			}
			if (cDst < 0) {
				break;
			}
		}
		if (selected) {
			this.selectedSquad = selected.squad;
			this.ui.selectedSquadBase = null; // map selection replaces card selection
			console.log(`Clicked on squad: `, this.selectedSquad);
			return;
		} else {
			this.selectedSquad = null;
		}
		// if (this.ui.selectedSquadBase) {
		// 	this.spawnTroop(mPos);
		// }
	}

	moveSquadTo(squad, targetPos) {
		squad.move(targetPos.x, targetPos.y);
	}
	spawnTroop(position) {
		const squadBase = this.ui.selectedSquadBase;
		if (this.ui.currency < squadBase.cost) {
			console.log('Cannot afford squad');
			return false;
		}
		console.log(this.ui.currency);
		console.log(squadBase.cost);
		this.ui.currency -= squadBase.cost;
		console.log(this.ui.currency);
		const squad = new Squad(position.x, position.y, position.angle, squadBase, true, this);
		this.ui.selectedSquadBase = null;
		// const troop = new Troop(position, this.playerTeam, base);
		return squad;
	}
}
