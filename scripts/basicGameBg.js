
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

// Number of waves before each end prompt
const WAVE_AMT = 3;

class GameScreen {
	constructor() {
		this.btnWidth = 100;
		this.btnHeight = 40;
		this.selected = "None";
		this.troops = [];
		this.colliders = [];
		this.drawables = [];
		this.projectiles = [];
		this.playerSquads = new Set();
		this.enemySquads = new Set();
		if (enemyTree)
			enemyTree.effectUnlock();
		this.playerTeam = { colors: TEAMS.PLAYER };
		this.awardedVP = 0;
		this.timer = 0;
		this.troopsPlaced = 0;
		this.enemiesKilled = 0;

		// Game speed. Game logic uses dt * timeScale, so pausing freezes the battle and
		// wave timer while the camera and UI keep working with the real dt
		this.speed = 1;
		this.paused = false;

		// added battle interface UI to be loaded
		this.ui = new BattleInterfaceUI(this.playerTeam, this);

		// End option after 3 waves popup
		this.showContinuePopup = false;

		this.continueBtnYes = {
			x: BASE_RES_X / 2 - 110,
			y: BASE_RES_Y / 2 + 15,
			w: 95,
			h: 40
		};
		this.continueBtnNo = {
			x: BASE_RES_X / 2 + 15,
			y: BASE_RES_Y / 2 + 15,
			w: 95,
			h: 40
		};

		// Squad clicked on the map. The battle UI shows its stats
		this.selectedSquad = null;
		this.ui.wave = 0;
		this.ui.waveTime = 5;
		this.ui.waveInterval = 90;

		// Squad[][]. Every WAVE_AMT waves go into a new grouping
		// When all the squads in the grouping are dead, trigger end popup
		this.ui.waveGrouping = [];

		this.towerX = MAP_W / 2;
		this.towerY = MAP_H / 2;
		const squadBase = squadBases.base;
		this.tower = new Squad(this.towerX, this.towerY, 0, squadBase, true, this);
		// const enemy = new Squad(this.towerX - 300, this.towerY, 0, squadBases.goblin_squad, false, this);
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
		const powered = Math.round(Math.pow(MAP_W / BASE_RES_X, 1.8));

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
				if (dist(x, y, existing.position.x, existing.position.y) < existing.getBaseDirectionalRadius(Math.atan2(existing.position.y - y, existing.position.x - x)) + 30) {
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
		this.spatialTree = new StaticKDTree(this.mapObjects);
		this.dynamicGrid = new SpatialHashGrid();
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
		// play correct battle music
		menuMusic.stop();
		battleMusic.loop(true);
		battleMusic.play();
	}

	/**
	 * Multiplier for game time: 0 while paused, otherwise the current speed
	 * @returns {number}
	 */
	get timeScale() {
		return (this.paused || this.showContinuePopup) ? 0 : this.speed;
	}

	togglePause() {
		battleMusic.stop();
		pauseMusic.stop();
		if (this.paused) {
			battleMusic.loop(true);
			battleMusic.play();
		} else {
			pauseMusic.loop(true);
			pauseMusic.play();
		}

		this.paused = !this.paused;
	}

	keyPressed() {
		console.log(key, keyCode);
		if (key === ' ') {				// Toggle pause
			this.togglePause();
		} else if (key === 'Escape') {	// Clear selections
			uiClickSound.play();
			if (!this.selectedSquad && !this.ui.selectedSquadBase && !this.ui.selectedAbility) {
				this.showContinuePopup = !this.showContinuePopup;
				this.removeVP = true;
				if (!this.showContinuePopup) {
					cursor(ARROW);
				}
			} else {
				this.selectedSquad = null;
				this.ui.selectedSquadBase = null;
				this.ui.selectedAbility = null;
			}
		} else if (key === 'Tab') { 	// Cycle between top buttons
			uiClickSound.play();
			this.ui.bottomBar = (this.ui.bottomBar + 1) % BOTTOM_BAR.length;
			this.ui.selectedAbility = null;
			this.ui.selectedSquadBase = null;
		} else if (keyCode === 187) {	// + Increase Speed
			uiClickSound.play();
			const i = this.ui.speeds.indexOf(this.speed);
			this.speed = this.ui.speeds[(i + 1) % this.ui.speeds.length];
		} else if (keyCode === 189) {	// - Decrease Speed
			uiClickSound.play();
			const i = this.ui.speeds.indexOf(this.speed) - 1;
			const ni = i < 0 ? i + this.ui.speeds.length : i;
			this.speed = this.ui.speeds[ni];
		} else if (keyCode >= 48 && keyCode <= 57) { // 1-9
			uiClickSound.play();
			// 1-9, 0 pick cards 1-10; hold Shift for cards 11-20
			const index = ((keyCode - 49 < 0) ? 9 : keyCode - 49) + (keyIsDown(SHIFT) ? 10 : 0);
			switch (this.ui.bottomBar) {
				case 0: // Troops
					if (this.ui.cards.length > index) {
						this.ui.selectedSquadBase = this.ui.cards[index];
						this.ui.selectedAbility = null;
						this.selectedSquad = null;
					} else {
						this.ui.selectedSquadBase = null;
					}
					break;
				case 1: // Upgrades
					if (this.ui.cards.length > index) {
						this.ui.selectedSquadBase = this.ui.cards[index];
						this.ui.selectedAbility = null;
						this.selectedSquad = null;
					} else {
						this.ui.selectedSquadBase = null;
					}
					break;
				case 2: // Abilities
					if (this.ui.abilities.length > index) {
						this.ui.selectedAbility = this.ui.abilities[index];
						this.ui.selectedSquadBase = null;
						this.selectedSquad = null;
					} else {
						this.ui.selectedAbility = null;
					}
					break;
				case 3: // Settings
					if (this.ui.options.length > index) {
						this.ui.options[index].onClick();
					}
					break;
			}
		} else if (key === 'e') { // toggle continue popup
			this.showContinuePopup = !this.showContinuePopup;
			if (!this.showContinuePopup) {
				cursor(ARROW);
			}
			this.removeVP = true;
		}
		return false;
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

	// START WAVE FUNCTION
	startWave() {
		unlockRandomEnemyNode();
		this.ui.wave++;
		this.ui.waveTime = this.ui.waveInterval;
		const index = Math.floor((this.ui.wave - 1) / WAVE_AMT);
		if (this.ui.waveGrouping.length <= index) {
			this.ui.waveGrouping.push([]);
		}
		// SPAWN TROOPS
		for (let i = 0; i < Math.min(this.ui.wave, 5) * 3; i++) {
			let side = gameState.random.nextInt(4);
			let x = side === 0 || side === 2 ? gameState.random.range(200, MAP_W - 200) : (side === 1 ? 200 : MAP_W - 200);
			let y = side === 1 || side === 3 ? gameState.random.range(200, MAP_H - 200) : (side === 0 ? 200 : MAP_H - 200);
			const choices = [
				{ value: squadBases.goblin_squad, weight: 8 },
				{ value: squadBases.goblin_archer_squad, weight: 6 },
				{ value: squadBases.skeleton_squad, weight: 6 },
				{ value: squadBases.skeleton_archer_squad, weight: 4 },
				{ value: squadBases.hobgoblin_squad, weight: 3 },
				{ value: squadBases.reaper_squad, weight: 2 }
			];
			const availableChoices = choices.filter(
				choice => saveData.squadUnlocks.has(choice.value.id)
			);

			if (availableChoices.length === 0) {
				console.error("No enemy squads unlocked!");
				return;
			}

			const base = gameState.random.weighted(availableChoices);
			const squad = new Squad(x, y, 0, base, false, this);
			// squad.orderAttack(this.tower);
			this.ui.waveGrouping[index].push(squad);
		}
	}

	tick(dt) {
		// Game time: scaled by speed, 0 while paused. Use gameDt for anything that should
		// freeze on pause (timers, troop movement, attacks). Camera movement keeps the real dt
		const gameDt = dt * this.timeScale;
		this.timer += gameDt;

		// check base health (triggger game over is health <= 0)
		if (this.tower?.troops) {
			this.baseHealth = this.tower.troops.reduce((sum, t) => sum + Math.max(0, t.health), 0);
		}
		if (this.baseHealth <= 0) {
			gameState.faction.rootNode.victoryPoints -= this.awardedVP;
			mode = new GameOverScreen(this);
			return;
		}
		if (this.selectedSquad && this.selectedSquad.dead) {
			this.selectedSquad = null;
		}
		// battle interface make timer tick down
		this.ui.waveTime = Math.max(0, this.ui.waveTime - gameDt);
		if (this.ui.waveTime <= 0) {
			this.startWave();
		}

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
		// this.troops.sort((a, b) => a.position.y - b.position.y);
		this.drawables.sort((a, b) => (a.position.y + a.baseSize.baseH / 2) - (b.position.y + b.baseSize.baseH / 2));
		if (gameDt > 0) {
			for (const squad of this.enemySquads) {
				if (squad.dead)
					continue;
				squad.tick(gameDt);
			}
			for (const squad of this.playerSquads) {
				if (squad.dead)
					continue;
				squad.tick(gameDt);
			}
			for (const troop of this.troops) {
				// calculate troop movement
				troop.updateMovement(gameDt);
			}
			const contacts = generateContacts(this.troops);
			solveCollisions(contacts, 5);
			for (const troop of this.troops) {
				troop.finishMovement(gameDt);
				troop.tick(gameDt);
			}
		}
		this.dynamicGrid.rebuild(this.troops);
		for (const proj of this.projectiles) {
			proj.tick(gameDt);
		}
		const sel = {};
		const center = camera.screenToWorld(scaledMouse.x, scaledMouse.y);
		if (this.ui.selectedAbility) {
			const targets = this.ui.selectedAbility.getTargets(center);
			for (const t of targets) {
				sel[t.id] = true;
			}
			switch (this.ui.selectedAbility.target) {
				case AbilityTarget.SQUAD:
					break;
				case AbilityTarget.AREA:
					push();
					if (this.ui.currency >= this.ui.selectedAbility.cost && this.ui.selectedAbility.activeCooldown <= 0) {
						fill(255, 215, 0, 50);
					} else {
						fill(255, 0, 0, 50);
					}
					noStroke();
					ellipse(center.x, center.y, this.ui.selectedAbility.radius * 2);
					pop();
					break;
				case AbilityTarget.POINT:
					push();
					noFill();
					if (this.ui.currency >= this.ui.selectedAbility.cost && this.ui.selectedAbility.activeCooldown <= 0) {
						stroke(255, 215, 0);
					} else {
						stroke(255, 0, 0);
					}
					strokeWeight(this.ui.selectedAbility.radiusY / 3);
					ellipse(center.x, center.y, this.ui.selectedAbility.radius * 2, this.ui.selectedAbility.radiusY * 2);
					pop();
					break;
			}
		}
		// 1 to 0.8 to grow/shrink
		const pulse = 0.9 + 0.1 * Math.sin(this.timer * Math.PI);
		for (const drawable of this.drawables) {
			if (!camera.isInBounds(drawable.position, drawable.baseSize))
				continue;
			if (drawable.hideSmall && gameState.hideSmall) {
				let zoomProgress = constrain(
					(camera.zoom - 1 / mScale) / (1 / mScale),
					0, 1
				);

				if (zoomProgress <= 0)
					continue;

				const pos = camera.worldToScreen(drawable.position.x, drawable.position.y);

				const revealX = zoomProgress * BASE_RES_X / 2;
				const revealY = zoomProgress * BASE_RES_Y / 2;

				const halfW = drawable.baseSize.baseW * camera.zoom / 2;
				const halfH = drawable.baseSize.baseH * camera.zoom / 2;

				const dx = (pos.x - scaledMouse.x) / (revealX + halfW);
				const dy = (pos.y - scaledMouse.y) / (revealY + halfH);

				if (camera.zoom < 0.8 && dx * dx + dy * dy > 1)
					continue;
			}
			if (drawable instanceof Troop) {
				if (drawable.id in sel) {
					if (this.ui.currency >= this.ui.selectedAbility.cost && this.ui.selectedAbility.activeCooldown <= 0) {
						stroke(0, 255, 0);
					} else {
						stroke(255, 0, 0);
					}
					noFill();
					const base = drawable.baseSize;
					strokeWeight((1.5 + Math.pow(base.baseH, 0.6) * 0.8) * pulse);
					ellipse(drawable.position.x, drawable.position.y, base.baseW * 2 * pulse, base.baseH * 2 * pulse);
				} else if (drawable.squad === this.selectedSquad) {
					if (drawable.team)
						stroke(255, 215, 0);
					else stroke(255, 0, 0);
					noFill();
					const base = drawable.baseSize;
					strokeWeight((1.5 + Math.pow(base.baseH, 0.6) * 0.8) * pulse);
					ellipse(drawable.position.x, drawable.position.y, base.baseW * 2 * pulse, base.baseH * 2 * pulse);
				} else if (drawable.squad === this.selectedSquad?.attack) {
					if (drawable.team)
						stroke(255, 215, 0);
					else stroke(255, 0, 0);
					noFill();
					const base = drawable.baseSize;
					strokeWeight((1.5 + Math.pow(base.baseH, 0.6) * 0.8) * pulse);
					ellipse(drawable.position.x, drawable.position.y, base.baseW * 2 * pulse, base.baseH * 2 * pulse);
				}
			}
			drawable.draw();
			if (gameState.debugMode && gameState.hitBoxes) {
				push();
				noFill();
				strokeWeight(1);
				stroke(255, 255, 255, 75);
				rectMode(CENTER);
				translate(drawable.position.x, drawable.position.y);
				if (drawable instanceof ProjectileInstance) {
					rotate(drawable.position.angle);
				}
				if (Math.abs(drawable.position.angle) > Math.PI / 2) // Facing left
					scale(-1, 1);
				rect(-drawable.baseSize.baseOffset.x, -drawable.baseSize.baseOffset.y, drawable.baseSize.imageW, drawable.baseSize.imageH);
				if (drawable.baseSize.hittable) {
					stroke(0, 0, 255 * (drawable.baseSize.hitValue ?? 1));
					rect(drawable.baseSize.hitOffset.x - drawable.baseSize.baseOffset.x, drawable.baseSize.hitOffset.y - drawable.baseSize.baseOffset.y, drawable.baseSize.hitW, drawable.baseSize.hitH)
				}
				if (drawable.baseSize.collides)
					stroke(255, 0, 0);
				else
					stroke(0, 255, 0);
				rect(0, 0, drawable.baseSize.baseW, drawable.baseSize.baseH);
				pop();
			}
		}
		for (const ability of Object.values(abilities)) {
			ability.tick(gameDt);
		}
		if (this.ui.selectedSquadBase && scaledMouse.x > 60 && scaledMouse.y < BASE_RES_Y - 60) {
			this.ui.selectedSquadBase.drawPhantom(center);
		}

		for (let i = 0; i < this.ui.waveGrouping.length; i++) {
			const w = this.ui.waveGrouping[i];
			if (!w)
				continue;

			// Don't check a grouping until all three waves have spawned
			if (this.ui.wave < (i + 1) * WAVE_AMT)
				continue;

			const allDead = w.every(s => s.dead);

			if (allDead) {
				this.ui.waveGrouping[i] = null;
				this.showContinuePopup = true;
				this.removeVP = false;
				this.awardedVP += gameState.pointMultiplier;
				gameState.faction.rootNode.victoryPoints += gameState.pointMultiplier;
			}
		}
	}
	registerTroop(obj) {
		this.troops.push(obj);
		this.registerCollider(obj);
		this.registerDraw(obj);
	}
	removeTroop(troop) {
		this.troops.splice(this.troops.indexOf(troop), 1);
		this.colliders.splice(this.colliders.indexOf(troop), 1);
		this.drawables.splice(this.drawables.indexOf(troop), 1);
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
	registerProjectile(obj) {
		this.registerDraw(obj);
		this.projectiles.push(obj);
	}
	removeProjectile(obj) {
		this.projectiles.splice(this.projectiles.indexOf(obj), 1);
		this.drawables.splice(this.drawables.indexOf(obj), 1);
	}
	registerDraw(obj) {
		this.drawables.push(obj);
	}
	drawAfter() {
		// battle interface UI
		this.ui.draw();

		// end condition pop up
		if (this.showContinuePopup) {
			this.drawContinuePopup();
		}
	}

	/**
	 * Dim the map and show PAUSED between the top and bottom bars
	 */
	drawPausedOverlay() {
		noStroke();
		fill(0, 0, 0, 90);
		rect(0, 60, BASE_RES_X, this.ui.barY - 60);

		fill(255);
		textAlign(CENTER, CENTER);
		textSize(40);
		text("PAUSED", BASE_RES_X / 2, BASE_RES_Y / 2);
		textSize(16);
		text("Press Space or click play to resume", BASE_RES_X / 2, BASE_RES_Y / 2 + 36);
	}

	// end conditon pop up box
	drawContinuePopup() {
		push();
		rectMode(CORNER);
		textAlign(CENTER, CENTER);
		if (typeof pixelFont !== 'undefined' && pixelFont) {
			textFont(pixelFont);
		}
		noStroke();
		fill(0, 0, 0, 105);
		rect(0, 60, BASE_RES_X, this.ui.barY - 60);

		const factionKey = (
			(typeof gameState !== 'undefined' && gameState?.faction?.id
				? gameState.faction.id
				: (typeof this.faction === 'string' ? this.faction : this.faction?.id || 'imperial'))
		).toLowerCase();

		const fallbackColors = {
			imperial: [75, 35, 35],
			spiritbound: [35, 70, 48],
			steampunk: [35, 52, 78]
		};

		const rawFactionColor = (typeof FACTION_BAR_COLORS !== 'undefined' && FACTION_BAR_COLORS[factionKey])
			? FACTION_BAR_COLORS[factionKey]
			: (fallbackColors[factionKey] || [50, 70, 50]);

		// Darkened card fill + brighter accent stroke derived from the faction color
		const bgR = Math.round(rawFactionColor[0] * 0.65);
		const bgG = Math.round(rawFactionColor[1] * 0.65);
		const bgB = Math.round(rawFactionColor[2] * 0.65);

		const strokeR = Math.min(255, Math.round(rawFactionColor[0] * 1.45 + 50));
		const strokeG = Math.min(255, Math.round(rawFactionColor[1] * 1.45 + 50));
		const strokeB = Math.min(255, Math.round(rawFactionColor[2] * 1.45 + 50));

		const boxW = 550;
		const boxH = 225;
		const boxX = BASE_RES_X / 2 - boxW / 2;
		const boxY = BASE_RES_Y / 2 - boxH / 2;

		// Less transparent faction-themed popup card
		fill(bgR, bgG, bgB, 215);
		stroke(strokeR, strokeG, strokeB, 240);
		strokeWeight(2.5);
		rect(boxX, boxY, boxW, boxH, 10);

		// Smaller title at top with faction-tinted stroke and drop shadow
		push();
		drawingContext.shadowOffsetX = 0;
		drawingContext.shadowOffsetY = 3;
		drawingContext.shadowBlur = 6;
		drawingContext.shadowColor = color(0, 0, 0, 140);
		stroke(bgR, bgG, bgB);
		strokeWeight(4);
		fill(255);
		textSize(19);
		textAlign(CENTER, TOP);
		text("Would you like to continue?", BASE_RES_X / 2, boxY + 18);
		pop();

		const vp = this.awardedVP ?? 0;
		const vpMessage = this.removeVP
			? "Leaving now would forfeit any Victory Points you've earned."
			: `Leaving now will give you ${vp} Victory Point${vp === 1 ? "" : "s"}.`;

		push();
		drawingContext.shadowBlur = 0;
		noStroke();
		fill(240, 244, 250);
		textSize(13);
		textLeading(18);
		textWrap(WORD);
		textAlign(CENTER, TOP);
		text(vpMessage, boxX + 32, boxY + 64, boxW - 64);
		pop();


		// Buttons slightly higher inside the popup card
		const btnW = 142;
		const btnH = 46;
		const gap = 28;
		const totalRowW = btnW * 2 + gap;
		const rowStartX = BASE_RES_X / 2 - totalRowW / 2;
		const btnY = boxY + boxH - btnH - 36;

		this.continueBtnYes = { x: rowStartX, y: btnY, w: btnW, h: btnH };
		this.continueBtnNo = { x: rowStartX + btnW + gap, y: btnY, w: btnW, h: btnH };

		const yesHover = this.ui.isOver(this.continueBtnYes.x, this.continueBtnYes.y, this.continueBtnYes.w, this.continueBtnYes.h);
		const noHover = this.ui.isOver(this.continueBtnNo.x, this.continueBtnNo.y, this.continueBtnNo.w, this.continueBtnNo.h);

		const greenButton = {
			primary: { x: 960, y: 240, w: 146, h: 56 },
			hover: { x: 1120, y: 240, w: 146, h: 56 }
		};
		const redButton = {
			primary: { x: 640, y: 240, w: 146, h: 56 },
			hover: { x: 800, y: 240, w: 146, h: 56 }
		};

		const yesSprite = yesHover ? greenButton.hover : greenButton.primary;
		if (typeof buttonSprites !== 'undefined' && buttonSprites) {
			image(
				buttonSprites,
				this.continueBtnYes.x, this.continueBtnYes.y, this.continueBtnYes.w, this.continueBtnYes.h,
				yesSprite.x, yesSprite.y, yesSprite.w, yesSprite.h
			);
		} else {
			stroke(255);
			strokeWeight(1.5);
			fill(yesHover ? color(80, 190, 110) : color(55, 150, 85));
			rect(this.continueBtnYes.x, this.continueBtnYes.y, this.continueBtnYes.w, this.continueBtnYes.h, 6);
		}

		const noSprite = noHover ? redButton.hover : redButton.primary;
		if (typeof buttonSprites !== 'undefined' && buttonSprites) {
			image(
				buttonSprites,
				this.continueBtnNo.x, this.continueBtnNo.y, this.continueBtnNo.w, this.continueBtnNo.h,
				noSprite.x, noSprite.y, noSprite.w, noSprite.h
			);
		} else {
			stroke(255);
			strokeWeight(1.5);
			fill(noHover ? color(215, 85, 85) : color(175, 60, 60));
			rect(this.continueBtnNo.x, this.continueBtnNo.y, this.continueBtnNo.w, this.continueBtnNo.h, 6);
		}

		drawingContext.shadowBlur = 0;
		textAlign(CENTER, CENTER);
		noStroke();
		fill(255);
		textSize(14);
		text("Yes", this.continueBtnYes.x + this.continueBtnYes.w / 2, this.continueBtnYes.y + this.continueBtnYes.h / 2);
		text("No", this.continueBtnNo.x + this.continueBtnNo.w / 2, this.continueBtnNo.y + this.continueBtnNo.h / 2);

		cursor((yesHover || noHover) ? HAND : ARROW);
		pop();
	}


	mousePressed() {

		if (this.showContinuePopup) {
			if (this.ui.isOver(this.continueBtnYes.x, this.continueBtnYes.y, this.continueBtnYes.w, this.continueBtnYes.h)) {
				uiClickSound.play();
				this.showContinuePopup = false;
				cursor(ARROW);
			} else if (this.ui.isOver(this.continueBtnNo.x, this.continueBtnNo.y, this.continueBtnNo.w, this.continueBtnNo.h)) {
				uiClickSound.play();
				this.showContinuePopup = false;
				cursor(ARROW);
				if (this.removeVP) {
					gameState.faction.rootNode.victoryPoints -= this.awardedVP;
					mode = (typeof GameOverScreen === "function")
						? new GameOverScreen(this)
						: new VictoryScreen(this);
				} else {
					mode = new VictoryScreen(this);
				}
			}
			return;
		}
		// check if battle UI is pressed
		if (this.ui.mousePressed()) {
			return;
		}

		const mPos = camera.screenToWorld(scaledMouse.x, scaledMouse.y);

		// isRightButton/isLeftButton cover both the mouse and keyboard clicks (virtualCursor.js)
		const isRightClick = isRightButton();

		// Right-click moves the currently selected squad to mPos
		if (isRightClick) {
			if (scaledMouse.y >= 60 && scaledMouse.y < this.ui.barY && this.selectedSquad && this.selectedSquad.playerOwned) {
				let selected = null;
				let maxDst = Infinity;
				const trps = this.dynamicGrid.query(
					mPos,
					64,
					true
				);
				for (const trp of trps) {
					if (trp.team)
						continue;
					const lPos = new Position(trp.position.x, trp.position.y);
					const bOffset = trp.baseSize.baseOffset;
					lPos.y -= bOffset.y;
					lPos.x += (trp.facingLeft ? 1 : -1) * bOffset.x
					const dst = lPos.distanceTo(mPos);
					const sizeBase = trp.getDirectionalRadius(mPos);
					if (dst > sizeBase * 1.1) {
						continue;
					}
					const cDst = dst - sizeBase;
					if (cDst < maxDst || (selected && selected.base.static && !trp.base.static)) {
						maxDst = cDst;
						selected = trp;
					}
					if (cDst < 0 && !trp.base.static) {
						break;
					}
				}
				if (selected) {
					this.selectedSquad.orderAttack(selected.squad);
				} else {
					this.moveSquadTo(this.selectedSquad, mPos);
				}
			}
			return;
		}

		const isLeftClick = isLeftButton();

		if (!isLeftClick) {
			return;
		}

		if (scaledMouse.y < 60) {
			return;
		}

		if (this.ui.selectedSquadBase && this.ui.currency >= this.ui.selectedSquadBase.cost) {
			this.spawnTroop(mPos);
			return;
		} else if (this.ui.selectedAbility && this.ui.currency >= this.ui.selectedAbility.cost && this.ui.selectedAbility.activeCooldown <= 0) {
			if (this.ui.selectedAbility.target !== AbilityTarget.SQUAD || this.ui.selectedAbility.getTargets(mPos).length > 0) {
				this.ui.selectedAbility.activate(mPos);
				this.ui.selectedAbility = null;
				return;
			}
		}
		let selected = null;
		let maxDst = Infinity;
		const trps = this.dynamicGrid.query(
			mPos,
			64,
			true
		);
		for (const trp of trps) {
			const lPos = new Position(trp.position.x, trp.position.y);
			const bOffset = trp.baseSize.baseOffset;
			lPos.y -= bOffset.y;
			lPos.x += (trp.facingLeft ? 1 : -1) * bOffset.x
			const dst = lPos.distanceTo(mPos);
			const sizeBase = trp.getDirectionalRadius(mPos);
			if (dst > sizeBase * 1.25) {
				continue;
			}
			const cDst = dst - sizeBase;
			if (cDst < maxDst || (selected && selected.base.static && !trp.base.static)) {
				maxDst = cDst;
				selected = trp;
			}
			if (cDst < 0 && !trp.base.static) {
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

		// check if troop or enemy
		const isPlayerOwned = !gameState.spawnEnemy;
		const squad = new Squad(position.x, position.y, position.angle, squadBase, !gameState.spawnEnemy, this);
		this.ui.selectedSquadBase = null;
		if (isPlayerOwned) {
			this.troopsPlaced += squad.troops ? squad.troops.length : 1;
		}
		// if an enemy is spawn make them auto agro the tower
		// if (!isPlayerOwned && this.tower) {
		// 	squad.orderAttack(this.tower);
		// }
		// const troop = new Troop(position, this.playerTeam, base);
		return squad;
	}
}
