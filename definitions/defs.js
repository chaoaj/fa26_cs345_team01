const BASES = {
	DEFAULT: {
		baseW: 20,
		baseH: 10,
		imageW: 64,
		imageH: 64,
		hitW: 24,
		hitH: 52,
		hitOffset: new Position(0, 2)
		// baseOffset: new Position(0, (64 - 10) / 2) // Auto Calculated
	},
	DEFAULT_NO_COLLISION: {
		baseW: 20,
		baseH: 10,
		imageW: 64,
		imageH: 64,
		collides: false,
		hitW: 24,
		hitH: 52,
		hitOffset: new Position(0, 2)
		// baseOffset: new Position(0, (64 - 10) / 2) // Auto Calculated
	},
	DRAGON: {
		imageW: 96,
		imageH: 108,
		baseW: 56,
		baseH: 28,
		baseOffset: new Position(-4, 40),
		collides: false,
		hitW: 56,
		hitH: 32,
		hitOffset: new Position(-4, -6)
	},
	GOBLIN: {
		imageW: 64,
		imageH: 38,
		baseW: 24,
		baseH: 8,
		baseOffset: new Position(-4, 15),
		hitW: 24,
		hitH: 32,
		hitOffset: new Position(-3, -2)
	},
	HOBGOBLIN: {
		imageW: 96,
		imageH: 57,
		baseW: 36,
		baseH: 12,
		baseOffset: new Position(-6, 22.5),
		hitW: 36,
		hitH: 48,
		hitOffset: new Position(-4.5, -3)
	},
	TOWER: {
		baseW: 126,
		baseH: 96,
		imageW: 192,
		imageH: 324,
		hitW: 124,
		hitH: 260
	},
	FIREBALL: {
		baseW: 18,
		baseH: 18,
		imageW: 18,
		imageH: 18
	},
	BLUE_FLAME: {
		baseW: 26,
		baseH: 28,
		imageW: 26,
		imageH: 28
	},
	FIRE_BREATH: {
		baseW: 27,
		baseH: 27,
		imageW: 27,
		imageH: 27
	},
	ARROW: {
		baseW: 27,
		baseH: 5,
		imageW: 27,
		imageH: 27,
		baseOffset: new Position(0, 0),
		hitW: 27,
		hitH: 6,
		hitOffset: new Position(0, -1)
	},
	SMALL_ARROW: {
		baseW: 22.5,
		baseH: 4.1667,
		imageW: 22.5,
		imageH: 22.5,
		baseOffset: new Position(0, 0),
		hitW: 22.5,
		hitH: 5,
		hitOffset: new Position(0, -0.8333)
	},
	BOLT: {
		baseW: 19.5,
		baseH: 6,
		imageW: 19.5,
		imageH: 18,
		baseOffset: new Position(0, 0),
		hitW: 19.5,
		hitH: 6,
		hitOffset: new Position(0, 0)
	},
	BULLET: {
		baseW: 16.5,
		baseH: 4,
		imageW: 16.5,
		imageH: 16.5,
		baseOffset: new Position(0, 0),
		hitW: 16.5,
		hitH: 6,
		hitOffset: new Position(0, 1)
	},
	treeGreen: {
		baseW: 44, baseH: 32,
		imageW: 64, imageH: 128,
		baseOffset: new Position(7, 44),
		hitW: 14, hitH: 82,
		hitOffset: new Position(6, 15)
	},
	treePine: {
		baseW: 40, baseH: 32,
		imageW: 64, imageH: 128,
		baseOffset: new Position(5, 40),
		hitW: 14, hitH: 82,
		hitOffset: new Position(4, 15)
	},
	logHorizontal: {
		baseW: 100, baseH: 32,
		imageW: 128, imageH: 64,
		baseOffset: new Position(0, 0),
		hittable: false
	},
	bush: {
		baseW: 48, baseH: 32,
		imageW: 64, imageH: 64,
		collides: false,
		baseOffset: new Position(0, 0),
		hittable: false
	},
	deadTree: {
		baseW: 50, baseH: 32,
		imageW: 64, imageH: 128,
		baseOffset: new Position(3, 36),
		hitW: 12, hitH: 82,
		hitOffset: new Position(1, 15)
	},
	mushroomCluster: {
		baseW: 32, baseH: 10,
		imageW: 64, imageH: 64,
		collides: false,
		baseOffset: new Position(4, 20),
		hittable: false
	},
	tallRock: {
		baseW: 48, baseH: 32,
		imageW: 64, imageH: 64,
		baseOffset: new Position(0, 6),
		hitW: 36, hitH: 48,
		hitOffset: new Position(0, -4)
	},
	stump: {
		baseW: 48, baseH: 32,
		imageW: 64, imageH: 64,
		baseOffset: new Position(6, 12),
		hittable: false
	},
	simpleRock: {
		baseW: 44, baseH: 28,
		imageW: 64, imageH: 64,
		baseOffset: new Position(4, 4),
		hittable: false
	},
	rockPair: {
		baseW: 48, baseH: 20,
		imageW: 64, imageH: 64,
		baseOffset: new Position(0, 6),
		hittable: false
	},
	singleMushroom: {
		baseW: 16, baseH: 10,
		imageW: 64, imageH: 64,
		collides: false,
		baseOffset: new Position(-4, 20),
		hittable: false
	},
	rockCluster: {
		baseW: 64, baseH: 32,
		imageW: 128, imageH: 64,
		baseOffset: new Position(2, 6),
		hitW: 48, hitH: 44,
		hitOffset: new Position(2, -2)
	},
	willowTree: {
		baseW: 56, baseH: 32,
		imageW: 128, imageH: 128,
		baseOffset: new Position(0, 44),
		hitW: 18, hitH: 82,
		hitOffset: new Position(3, 19)
	},
	fence: {
		baseW: 108, baseH: 32,
		imageW: 128, imageH: 64,
		baseOffset: new Position(-1, 12),
		hitW: 108, hitH: 28,
		hitOffset: new Position(-1, -2)
	},
	scarecrow: {
		baseW: 22, baseH: 36,
		imageW: 64, imageH: 128,
		baseOffset: new Position(0, 28),
		hittable: false
	},
	pumpkins: {
		baseW: 48, baseH: 32,
		imageW: 64, imageH: 64,
		baseOffset: new Position(0, 10),
		hitW: 44, hitH: 32,
		hitOffset: new Position(0, 5)
	},
	fern: {
		baseW: 32, baseH: 10,
		imageW: 64, imageH: 64,
		collides: false,
		baseOffset: new Position(2, 18),
		hittable: false
	},
	flatRock: {
		baseW: 56, baseH: 24,
		imageW: 64, imageH: 64,
		baseOffset: new Position(2, 4),
		hittable: false
	},
	grassTuft1: {
		imageW: 38.4, imageH: 38.4,
		baseW: 20, baseH: 16,
		baseOffset: new Position(-2, 8),
		collides: false,
		hittable: false
	},
	grassTuft2: {
		imageW: 38.4, imageH: 38.4,
		baseW: 20, baseH: 16,
		baseOffset: new Position(0, 8),
		collides: false,
		hittable: false
	},
	MUSIC_NOTE: {
		baseW: 16,
		baseH: 16,
		imageW: 16,
		imageH: 16
	},
};

function calculateOffsets() {
	for (const value of Object.values(BASES)) {
		if (!('collides' in value))
			value.collides = true;
		if (!('hittable' in value))
			value.hittable = true;
		if (value.hittable && !('hitValue' in value))
			value.hitValue = 1;
		if (!('baseOffset' in value)) {
			value.baseOffset = new Position(0, (value.imageH - value.baseH) / 2);
		}
		if (!('hitW' in value))
			value.hitW = value.baseW;
		if (!('hitH' in value))
			value.hitH = value.baseH;
		if (!('hitOffset' in value))
			value.hitOffset = new Position(0, (value.imageH - value.hitH) / 2);
	}
}
calculateOffsets();

const TROOP_OBJECTS = {
	// knight sprite & walking frames
	knight: { x: 0, y: 0, w: 32, h: 32 },
	knightWalk: [
		{ x: 0, y: 0, w: 32, h: 32 },
		{ x: 32, y: 0, w: 32, h: 32 },
		{ x: 64, y: 0, w: 32, h: 32 },
		{ x: 96, y: 0, w: 32, h: 32 }
	],

	// wizard sprite & walking frames
	wizard: { x: 0, y: 32, w: 32, h: 32 },
	wizardWalk: [
		{ x: 0, y: 32, w: 32, h: 32 },
		{ x: 32, y: 32, w: 32, h: 32 },
		{ x: 64, y: 32, w: 32, h: 32 },
		{ x: 96, y: 32, w: 32, h: 32 }
	],

	// elf sprite & walking frames
	elf: { x: 0, y: 64, w: 32, h: 32 },
	elfWalk: [
		{ x: 0, y: 64, w: 32, h: 32 },
		{ x: 32, y: 64, w: 32, h: 32 },
		{ x: 64, y: 64, w: 32, h: 32 },
		{ x: 96, y: 64, w: 32, h: 32 }
	],

	// crossbowman sprite & walking frames (IMPERIAL)
	crossbowman: { x: 0, y: 96, w: 32, h: 32 },
	crossbowmanWalk: [
		{ x: 0, y: 96, w: 32, h: 32 },
		{ x: 32, y: 96, w: 32, h: 32 },
		{ x: 64, y: 96, w: 32, h: 32 },
		{ x: 96, y: 96, w: 32, h: 32 }
	],

	// rifleman sprite & walking frames (STEAMPUNK)
	rifleman: { x: 0, y: 128, w: 32, h: 32 },
	riflemanWalk: [
		{ x: 0, y: 128, w: 32, h: 32 },
		{ x: 32, y: 128, w: 32, h: 32 },
		{ x: 64, y: 128, w: 32, h: 32 },
		{ x: 96, y: 128, w: 32, h: 32 }
	],

	// brawler sprite & walking frames (STEAMPUNK)
	brawler: { x: 0, y: 160, w: 32, h: 32 },
	brawlerWalk: [
		{ x: 0, y: 160, w: 32, h: 32 },
		{ x: 32, y: 160, w: 32, h: 32 },
		{ x: 64, y: 160, w: 32, h: 32 },
		{ x: 96, y: 160, w: 32, h: 32 }
	],

	// Axe Soldier sprite & walking frames (IMPERIAL)
	axeSoldier: { x: 0, y: 192, w: 32, h: 33 },
	axeSoldierWalk: [
		{ x: 0, y: 192, w: 32, h: 33 },
		{ x: 32, y: 192, w: 32, h: 32 },
		{ x: 64, y: 192, w: 32, h: 33 },
		{ x: 96, y: 192, w: 32, h: 32 }
	],

	// Inventor Gunwoman sprite & walking frames (STEAMPUNK)
	inventor: { x: 0, y: 225, w: 32, h: 32 },
	inventorWalk: [
		{ x: 0, y: 225, w: 32, h: 32 },
		{ x: 32, y: 225, w: 32, h: 32 },
		{ x: 64, y: 225, w: 32, h: 32 },
		{ x: 96, y: 225, w: 32, h: 32 }
	],

	// Dragon sprite & walking frames (SPIRIT BOUND)
	dragon: { x: 0, y: 272, w: 48, h: 32 },
	dragonWalk: [
		{ x: 0, y: 268, w: 48, h: 54 },
		{ x: 48, y: 268, w: 48, h: 54 },
		{ x: 96, y: 268, w: 48, h: 54 },
		{ x: 144, y: 268, w: 48, h: 54 }
	],

	// Reaper sprite & walking frames (ENEMY)
	reaper: { x: 0, y: 0, w: 32, h: 32 },
	reaperWalk: [
		{ x: 0, y: 0, w: 32, h: 32 },
		{ x: 64, y: 0, w: 32, h: 32 },
		{ x: 32, y: 0, w: 32, h: 32 },
		{ x: 96, y: 0, w: 32, h: 32 }
	],

	// Goblin sprite & walking frames (ENEMY)
	goblin: { x: 0, y: 45, w: 32, h: 19 },
	goblinWalk: [
		{ x: 0, y: 45, w: 30, h: 19 },
		{ x: 32, y: 45, w: 30, h: 19 },
		{ x: 64, y: 45, w: 30, h: 19 },
		{ x: 96, y: 45, w: 30, h: 19 }
	],

	// Skeleton sprite & walking frames (ENEMY)
	skeleton: { x: 0, y: 64, w: 32, h: 32 },
	skeletonWalk: [
		{ x: 0, y: 75, w: 29, h: 32 },
		{ x: 32, y: 75, w: 29, h: 32 },
		{ x: 64, y: 75, w: 29, h: 32 },
		{ x: 96, y: 75, w: 29, h: 32 }
	],

	// Archer Woman sprite & walking frames (IMPERIAL)
	archerWoman: { x: 0, y: 321, w: 32, h: 31 },
	archerWomanWalk: [
		{ x: 0, y: 321, w: 32, h: 31 },
		{ x: 32, y: 321, w: 32, h: 31 },
		{ x: 64, y: 321, w: 32, h: 31 },
		{ x: 96, y: 321, w: 32, h: 31 }
	],

	// Bard sprite & walking frames (SPIRIT BOUND)
	bard: { x: 0, y: 352, w: 32, h: 32 },
	bardWalk: [
		{ x: 0, y: 352, w: 32, h: 32 },
		{ x: 32, y: 352, w: 32, h: 32 },
		{ x: 64, y: 352, w: 32, h: 32 },
		{ x: 96, y: 352, w: 32, h: 32 }
	],

	// Jetpack Guy sprite & walking frames (STEAMPUNK)
	jetpackGuy: { x: 0, y: 400, w: 32, h: 32 },
	jetpackGuyWalk: [
		{ x: 0, y: 400, w: 32, h: 32 },
		{ x: 128, y: 400, w: 32, h: 32 },
		{ x: 32, y: 389, w: 32, h: 50 },
		{ x: 64, y: 385, w: 32, h: 50 },
		{ x: 128, y: 400, w: 32, h: 32 }


	],

	// troop weapons sprite
	sword: { x: 128, y: 0, w: 32, h: 32 },
	bow: { x: 160, y: 0, w: 32, h: 32 },
	wand: { x: 128, y: 32, w: 32, h: 32 },
	dagger: { x: 128, y: 64, w: 32, h: 32 },
	crossbow: { x: 128, y: 96, w: 32, h: 32 },
	steam_rifle: { x: 128, y: 128, w: 32, h: 32 },
	steam_wrench: { x: 129, y: 160, w: 32, h: 32 },
	axe: { x: 144, y: 207, w: 17, h: 17 },
	pistol: { x: 128, y: 240, w: 16, h: 16 },
	scythe: { x: 128, y: 0, w: 16, h: 32 },
	club: { x: 128, y: 48, w: 16, h: 16 },
	fireball: { x: 174, y: 46, w: 9, h: 9 },
	blue_flame: { x: 212, y: 289, w: 13, h: 14 },
	arrow: { x: 171, y: 69, w: 18, h: 18 },
	bolt: { x: 169, y: 107, w: 13, h: 12 },
	bullet: { x: 170, y: 138, w: 11, h: 11 },
	spear: { x: 128, y: 193, w: 4, h: 30 },
	enemySword: { x: 120, y: 70, w: 32, h: 32 },
	mandolin: {x: 400, y: 352, w: 32, h: 32},
	musicNote1: { x: 128, y: 352, w: 16, h: 16},
	musicNote2: { x: 128, y: 368, w: 16, h: 16},
	musicNote3: { x: 144, y: 352, w: 16, h: 16},
	musket: { x: 160, y: 400, w: 24, h: 32 },
};

// defintions for weapon objects
const WEAPON_DEFS = {
	// sword weapon
	sword: {
		name: 'Sword',
		type: 'melee',
		damage: 3,
		attackSpeed: 3,
		range: 64,
		visual: new Visual(function (cols) {
			const cut = TROOP_OBJECTS['sword'];
			const scaleFactor = 2;
			const destW = cut.w * scaleFactor;
			const destH = cut.h * scaleFactor;
			if (typeof troopSprites !== 'undefined' && troopSprites && troopSprites.width > 0) {
				image(troopSprites, 0, 0, destW, destH, cut.x, cut.y, cut.w, cut.h);
			}
		})
	},

	longsword: {
		name: 'Longsword',
		type: 'melee',
		damage: 4,
		ap: 1,
		attackSpeed: 3,
		range: 72,
		visual: new Visual(function (cols) {
			const cut = TROOP_OBJECTS['sword'];
			const scaleFactor = 2;
			const destW = cut.w * scaleFactor;
			const destH = cut.h * scaleFactor;
			if (typeof troopSprites !== 'undefined' && troopSprites && troopSprites.width > 0) {
				image(troopSprites, 0, 0, destW, destH, cut.x, cut.y, cut.w, cut.h);
			}
		})
	},

	spear: {
		name: 'Spear',
		type: 'melee',
		damage: 2,
		attackSpeed: 2.5,
		range: 96,
		visual: new Visual(function (cols) {
			const cut = TROOP_OBJECTS['spear'];
			const scaleFactor = 2;
			const destW = cut.w * scaleFactor;
			const destH = cut.h * scaleFactor;
			rotate(7 * Math.PI / 16);
			scale(-1, 1);
			if (typeof troopSprites !== 'undefined' && troopSprites && troopSprites.width > 0) {
				image(troopSprites, 0, 0, destW, destH, cut.x, cut.y, cut.w, cut.h);
			}
		})
	},

	// bow weapon
	bow: {
		name: 'Bow',
		type: 'projectile',
		damage: 2.5,
		attackSpeed: 4,
		range: 800,
		projectile: {
			visual: new Visual(function (cols) {
				const cut = TROOP_OBJECTS['arrow'];
				const scaleFactor = 1.5;
				const destW = cut.w * scaleFactor;
				const destH = cut.h * scaleFactor;
				if (typeof attackSprites !== 'undefined' && attackSprites && attackSprites.width > 0) {
					image(attackSprites, 0, 0, destW, destH, cut.x, cut.y, cut.w, cut.h);
				}
			}),
			speed: 240,
			base: BASES.ARROW,
			offset: new Position(0, -TROOP_OBJECTS.bow.h)
		},
		visual: new Visual(function (cols) {
			const cut = TROOP_OBJECTS['bow'];
			const scaleFactor = 2;
			const destW = cut.w * scaleFactor;
			const destH = cut.h * scaleFactor;
			if (typeof troopSprites !== 'undefined' && troopSprites && troopSprites.width > 0) {
				image(troopSprites, 0, 0, destW, destH, cut.x, cut.y, cut.w, cut.h);
			}
		})
	},

	longbow: {
		name: 'Longbow',
		type: 'projectile',
		damage: 5,
		ap: 1,
		attackSpeed: 4.5,
		range: 1200,
		projectile: {
			visual: new Visual(function (cols) {
				const cut = TROOP_OBJECTS['arrow'];
				const scaleFactor = 1.5;
				const destW = cut.w * scaleFactor;
				const destH = cut.h * scaleFactor;
				if (typeof attackSprites !== 'undefined' && attackSprites && attackSprites.width > 0) {
					image(attackSprites, 0, 0, destW, destH, cut.x, cut.y, cut.w, cut.h);
				}
			}),
			speed: 400,
			base: BASES.ARROW,
			offset: new Position(0, -TROOP_OBJECTS.bow.h)
		},
		visual: new Visual(function (cols) {
			const cut = TROOP_OBJECTS['bow'];
			const scaleFactor = 2;
			const destW = cut.w * scaleFactor;
			const destH = cut.h * 3;
			if (typeof troopSprites !== 'undefined' && troopSprites && troopSprites.width > 0) {
				image(troopSprites, 0, 0, destW, destH, cut.x, cut.y, cut.w, cut.h);
			}
		})
	},

	shortbow: {
		name: 'Goblin Bow',
		type: 'projectile',
		damage: 2.5,
		attackSpeed: 4,
		range: 800,
		projectile: {
			visual: new Visual(function (cols) {
				const cut = TROOP_OBJECTS['arrow'];
				const scaleFactor = 1.25;
				const destW = cut.w * scaleFactor;
				const destH = cut.h * scaleFactor;
				if (typeof attackSprites !== 'undefined' && attackSprites && attackSprites.width > 0) {
					image(attackSprites, 0, 0, destW, destH, cut.x, cut.y, cut.w, cut.h);
				}
			}),
			speed: 240,
			base: BASES.SMALL_ARROW,
			offset: new Position(0, -TROOP_OBJECTS.bow.h)
		},
		visual: new Visual(function (cols) {
			const cut = TROOP_OBJECTS['bow'];
			const scaleFactor = 1.5;
			const destW = cut.w * scaleFactor;
			const destH = cut.h * scaleFactor;
			if (typeof troopSprites !== 'undefined' && troopSprites && troopSprites.width > 0) {
				image(troopSprites, 0, 0, destW, destH, cut.x, cut.y, cut.w, cut.h);
			}
		})
	},

	// wand weapon
	wand: {
		name: 'Wand',
		type: 'projectile',
		damage: 5,
		ap: 1,
		attackSpeed: 5,
		range: 800,
		projectile: {
			visual: new Visual(function (cols) {
				const cut = TROOP_OBJECTS['fireball'];
				const scaleFactor = 2;
				const destW = cut.w * scaleFactor;
				const destH = cut.h * scaleFactor;
				if (typeof attackSprites !== 'undefined' && attackSprites && attackSprites.width > 0) {
					image(attackSprites, 0, 0, destW, destH, cut.x, cut.y, cut.w, cut.h);
				}
			}),
			speed: 240,
			base: BASES.FIREBALL,
			offset: new Position(0, -TROOP_OBJECTS.wand.h)
		},
		visual: new Visual(function (cols) {
			const cut = TROOP_OBJECTS['wand'];
			const scaleFactor = 2;
			const destW = cut.w * scaleFactor;
			const destH = cut.h * scaleFactor;
			if (typeof troopSprites !== 'undefined' && troopSprites && troopSprites.width > 0) {
				image(troopSprites, 0, 0, destW, destH, cut.x, cut.y, cut.w, cut.h);
			}
		})
	},

	// Fire breath
	fire_breath: {
		name: 'Fire Breath',
		type: 'projectile',
		damage: 0.5,
		ap: 2,
		attackSpeed: 0.25,
		range: 300,
		projectile: {
			visual: new Visual(function (cols) {
				const cut = TROOP_OBJECTS['fireball'];
				const scaleFactor = 3;
				const destW = cut.w * scaleFactor;
				const destH = cut.h * scaleFactor;
				if (typeof attackSprites !== 'undefined' && attackSprites && attackSprites.width > 0) {
					image(attackSprites, 0, 0, destW, destH, cut.x, cut.y, cut.w, cut.h);
				}
			}),
			speed: 100,
			accuracy: 75,
			base: BASES.FIRE_BREATH,
			offset: new Position(0, 0)
		},
		visual: new Visual(function (cols) {
		})
	},

	ancient_breath: {
		name: 'Ancient Fire Breath',
		type: 'projectile',
		damage: 1,
		ap: 3,
		attackSpeed: 0.1,
		range: 400,
		projectile: {
			visual: new Visual(function (cols) {
				const cut = TROOP_OBJECTS.blue_flame;
				const scaleFactor = 2;
				const destW = cut.w * scaleFactor;
				const destH = cut.h * scaleFactor;
				if (typeof attackSprites !== 'undefined' && attackSprites && attackSprites.width > 0) {
					image(attackSprites, 0, 0, destW, destH, cut.x, cut.y, cut.w, cut.h);
				}
			}),
			speed: 100,
			accuracy: 65,
			base: BASES.BLUE_FLAME,
			offset: new Position(0, 0)
		},
		visual: new Visual(function (cols) {
		})
	},

	// dagger weapon
	dagger: {
		name: 'Dagger',
		type: 'melee',
		damage: 2.5,
		attackSpeed: 2,
		range: 32,
		visual: new Visual(function (cols) {
			const cut = TROOP_OBJECTS['dagger'];
			const scaleFactor = 2;
			const destW = cut.w * scaleFactor;
			const destH = cut.h * scaleFactor;
			if (typeof troopSprites !== 'undefined' && troopSprites && troopSprites.width > 0) {
				image(troopSprites, 0, 0, destW, destH, cut.x, cut.y, cut.w, cut.h);
			}
		})
	},

	// crossbow weapon (IMPERIAL)
	crossbow: {
		name: 'Crossbow',
		type: 'projectile',
		damage: 5,
		ap: 2,
		attackSpeed: 5,
		range: 1000,
		projectile: {
			visual: new Visual(function (cols) {
				const cut = TROOP_OBJECTS['bolt'];
				const scaleFactor = 1.5;
				const destW = cut.w * scaleFactor;
				const destH = cut.h * scaleFactor;
				if (typeof attackSprites !== 'undefined' && attackSprites && attackSprites.width > 0) {
					image(attackSprites, 0, 0, destW, destH, cut.x, cut.y, cut.w, cut.h);
				}
			}),
			speed: 240,
			base: BASES.BOLT,
			offset: new Position(0, -TROOP_OBJECTS.crossbow.h)
		},
		visual: new Visual(function (cols) {
			const cut = TROOP_OBJECTS['crossbow'];
			const scaleFactor = 2;
			const destW = cut.w * scaleFactor;
			const destH = cut.h * scaleFactor;
			if (typeof troopSprites !== 'undefined' && troopSprites && troopSprites.width > 0) {
				image(troopSprites, 0, 0, destW, destH, cut.x, cut.y, cut.w, cut.h);
			}
		})
	},

	// steam rifle weapon (STEAMPUNK)
	steam_rifle: {
		name: 'Steam Rifle',
		type: 'projectile',
		damage: 5,
		ap: 3,
		attackSpeed: 7,
		range: 1400,
		projectile: {
			visual: new Visual(function (cols) {
				const cut = TROOP_OBJECTS['bullet'];
				const scaleFactor = 1.5;
				const destW = cut.w * scaleFactor;
				const destH = cut.h * scaleFactor;
				if (typeof attackSprites !== 'undefined' && attackSprites && attackSprites.width > 0) {
					image(attackSprites, 0, 0, destW, destH, cut.x, cut.y, cut.w, cut.h);
				}
			}),
			speed: 400,
			base: BASES.BULLET,
			offset: new Position(0, -TROOP_OBJECTS.steam_rifle.h)
		},
		visual: new Visual(function (cols) {
			const cut = TROOP_OBJECTS['steam_rifle'];
			const scaleFactor = 2;
			const destW = cut.w * scaleFactor;
			const destH = cut.h * scaleFactor;
			if (typeof troopSprites !== 'undefined' && troopSprites && troopSprites.width > 0) {
				image(troopSprites, 0, 0, destW, destH, cut.x, cut.y, cut.w, cut.h);
			}
		})
	},

	steam_musket: {
		name: 'Steam Rifle',
		type: 'projectile',
		damage: 5,
		ap: 3,
		attackSpeed: 6,
		range: 1200,
		projectile: {
			visual: new Visual(function (cols) {
				const cut = TROOP_OBJECTS['bullet'];
				const scaleFactor = 1.5;
				const destW = cut.w * scaleFactor;
				const destH = cut.h * scaleFactor;
				if (typeof attackSprites !== 'undefined' && attackSprites && attackSprites.width > 0) {
					image(attackSprites, 0, 0, destW, destH, cut.x, cut.y, cut.w, cut.h);
				}
			}),
			speed: 350,
			accuracy: 75,
			base: BASES.BULLET,
			offset: new Position(0, -TROOP_OBJECTS.steam_rifle.h)
		},
		visual: new Visual(function (cols) {
			const cut = TROOP_OBJECTS['steam_rifle'];
			const scaleFactor = 2;
			const destW = cut.w * scaleFactor;
			const destH = cut.h * scaleFactor;
			if (typeof troopSprites !== 'undefined' && troopSprites && troopSprites.width > 0) {
				image(troopSprites, 0, 0, destW, destH, cut.x, cut.y, cut.w, cut.h);
			}
		})
	},

	machine_gun: {
		name: 'Machine Gun',
		type: 'projectile',
		damage: 2,
		ap: 2,
		attackSpeed: 0.25,
		range: 800,
		projectile: {
			visual: new Visual(function (cols) {
				const cut = TROOP_OBJECTS['bullet'];
				const scaleFactor = 1.5;
				const destW = cut.w * scaleFactor;
				const destH = cut.h * scaleFactor;
				if (typeof attackSprites !== 'undefined' && attackSprites && attackSprites.width > 0) {
					image(attackSprites, 0, 0, destW, destH, cut.x, cut.y, cut.w, cut.h);
				}
			}),
			speed: 800,
			accuracy: 80,
			base: BASES.BULLET,
			offset: new Position(12, -TROOP_OBJECTS.steam_rifle.h)
		},
		visual: new Visual(function (cols) {
			const cut = TROOP_OBJECTS['steam_rifle'];
			const scaleFactor = 2;
			const destW = cut.w * scaleFactor;
			const destH = cut.h * scaleFactor;
			if (typeof troopSprites !== 'undefined' && troopSprites && troopSprites.width > 0) {
				image(troopSprites, 0, 0, destW, destH, cut.x, cut.y, cut.w, cut.h);
			}
		})
	},

	// pistol weapon (STEAMPUNK)
	pistol: {
		name: 'Pistol',
		type: 'projectile',
		damage: 3,
		ap: 1,
		attackSpeed: 3.5,
		range: 700,
		projectile: {
			visual: new Visual(function (cols) {
				const cut = TROOP_OBJECTS['bullet'];
				const scaleFactor = 1.5;
				const destW = cut.w * scaleFactor;
				const destH = cut.h * scaleFactor;
				if (typeof attackSprites !== 'undefined' && attackSprites && attackSprites.width > 0) {
					image(attackSprites, 0, 0, destW, destH, cut.x, cut.y, cut.w, cut.h);
				}
			}),
			speed: 300,
			accuracy: 70,
			base: BASES.BULLET,
			offset: new Position(0, -TROOP_OBJECTS.pistol.h)
		},
		visual: new Visual(function (cols) {
			const cut = TROOP_OBJECTS['pistol'];
			const scaleFactor = 2;
			const destW = cut.w * scaleFactor;
			const destH = cut.h * scaleFactor;
			if (typeof troopSprites !== 'undefined' && troopSprites && troopSprites.width > 0) {
				image(troopSprites, 0, 0, destW, destH, cut.x, cut.y, cut.w, cut.h);
			}
		})
	},

	rifled_pistol: {
		name: 'Rifled Pistol',
		type: 'projectile',
		damage: 4,
		ap: 2,
		attackSpeed: 4,
		range: 900,
		projectile: {
			visual: new Visual(function (cols) {
				const cut = TROOP_OBJECTS['bullet'];
				const scaleFactor = 1.5;
				const destW = cut.w * scaleFactor;
				const destH = cut.h * scaleFactor;
				if (typeof attackSprites !== 'undefined' && attackSprites && attackSprites.width > 0) {
					image(attackSprites, 0, 0, destW, destH, cut.x, cut.y, cut.w, cut.h);
				}
			}),
			speed: 300,
			accuracy: 95,
			base: BASES.BULLET,
			offset: new Position(0, -TROOP_OBJECTS.pistol.h)
		},
		visual: new Visual(function (cols) {
			const cut = TROOP_OBJECTS['pistol'];
			const scaleFactor = 2;
			const destW = cut.w * scaleFactor;
			const destH = cut.h * scaleFactor;
			if (typeof troopSprites !== 'undefined' && troopSprites && troopSprites.width > 0) {
				image(troopSprites, 0, 0, destW, destH, cut.x, cut.y, cut.w, cut.h);
			}
		})
	},

	weak_pistol: {
		name: 'Pistol',
		type: 'projectile',
		damage: 2,
		ap: 1,
		attackSpeed: 4,
		range: 300,
		projectile: {
			visual: new Visual(function (cols) {
				const cut = TROOP_OBJECTS['bullet'];
				const scaleFactor = 1.5;
				const destW = cut.w * scaleFactor;
				const destH = cut.h * scaleFactor;
				if (typeof attackSprites !== 'undefined' && attackSprites && attackSprites.width > 0) {
					image(attackSprites, 0, 0, destW, destH, cut.x, cut.y, cut.w, cut.h);
				}
			}),
			speed: 300,
			accuracy: 70,
			base: BASES.BULLET,
			offset: new Position(0, -TROOP_OBJECTS.pistol.h)
		},
		visual: new Visual(function (cols) {
			const cut = TROOP_OBJECTS['pistol'];
			const scaleFactor = 2;
			const destW = cut.w * scaleFactor;
			const destH = cut.h * scaleFactor;
			if (typeof troopSprites !== 'undefined' && troopSprites && troopSprites.width > 0) {
				image(troopSprites, 0, 0, destW, destH, cut.x, cut.y, cut.w, cut.h);
			}
		})
	},

	// steam wrench weapon (STEAMPUNK)
	steam_wrench: {
		name: 'Steam Wrench',
		type: 'melee',
		damage: 4,
		attackSpeed: 3,
		range: 32,
		visual: new Visual(function (cols) {
			const cut = TROOP_OBJECTS['steam_wrench'];
			const scaleFactor = 2;
			const destW = cut.w * scaleFactor;
			const destH = cut.h * scaleFactor;
			if (typeof troopSprites !== 'undefined' && troopSprites && troopSprites.width > 0) {
				image(troopSprites, 0, 0, destW, destH, cut.x, cut.y, cut.w, cut.h);
			}
		})
	},

	// axe weapon (IMPERIAL)
	axe: {
		name: 'Axe',
		type: 'melee',
		damage: 5,
		ap: 1,
		attackSpeed: 3.5,
		range: 48,
		visual: new Visual(function (cols) {
			const cut = TROOP_OBJECTS['axe'];
			const scaleFactor = 2;
			const destW = cut.w * scaleFactor;
			const destH = cut.h * scaleFactor;
			if (typeof troopSprites !== 'undefined' && troopSprites && troopSprites.width > 0) {
				image(troopSprites, 0, 0, destW, destH, cut.x, cut.y, cut.w, cut.h);
			}
		})
	},

	// Upgrade for Axe
	battleaxe: {
		name: 'Battleaxe',
		type: 'melee',
		damage: 6,
		ap: 2,
		attackSpeed: 4,
		range: 56,
		visual: new Visual(function (cols) {
			const cut = TROOP_OBJECTS['axe'];
			const scaleFactor = 2;
			const destW = cut.w * scaleFactor;
			const destH = cut.h * scaleFactor;
			if (typeof troopSprites !== 'undefined' && troopSprites && troopSprites.width > 0) {
				image(troopSprites, 0, 0, destW, destH, cut.x, cut.y, cut.w, cut.h);
			}
		})
	},

	// scythe weapon (ENEMY)
	scythe: {
		name: 'Scythe',
		type: 'melee',
		damage: 6,
		ap: 3,
		attackSpeed: 4,
		range: 48,
		visual: new Visual(function (cols) {
			const cut = TROOP_OBJECTS['scythe'];
			const scaleFactor = 2;
			const destW = cut.w * scaleFactor;
			const destH = cut.h * scaleFactor;
			if (typeof enemySprites !== 'undefined' && enemySprites && enemySprites.width > 0) {
				image(enemySprites, 0, 0, destW, destH, cut.x, cut.y, cut.w, cut.h);
			}
		})
	},

	// club weapon (ENEMY)
	club: {
		name: 'Club',
		type: 'melee',
		damage: 4,
		ap: 1,
		attackSpeed: 3,
		range: 32,
		visual: new Visual(function (cols) {
			const cut = TROOP_OBJECTS['club'];
			const scaleFactor = 2;
			const destW = cut.w * scaleFactor;
			const destH = cut.h * scaleFactor;
			if (typeof enemySprites !== 'undefined' && enemySprites && enemySprites.width > 0) {
				image(enemySprites, 0, 0, destW, destH, cut.x, cut.y, cut.w, cut.h);
			}
		})
	},

	// sword weapon (ENEMY)
	enemySword: {
		name: 'Sword',
		type: 'melee',
		damage: 3,
		attackSpeed: 3,
		range: 64,
		visual: new Visual(function (cols) {
			const cut = TROOP_OBJECTS['enemySword'];
			const scaleFactor = 2;
			const destW = cut.w * scaleFactor;
			const destH = cut.h * scaleFactor;
			if (typeof enemySprites !== 'undefined' && enemySprites && enemySprites.width > 0) {
				image(enemySprites, 0, 0, destW, destH, cut.x, cut.y, cut.w, cut.h);
			}
		})
	},

	bigEnemySword: {
		name: 'Hobgoblin\'s Sword',
		type: 'melee',
		damage: 4,
		ap: 2,
		attackSpeed: 2.5,
		range: 96,
		visual: new Visual(function (cols) {
			const cut = TROOP_OBJECTS['enemySword'];
			const scaleFactor = 3;
			const destW = cut.w * scaleFactor;
			const destH = cut.h * scaleFactor;
			if (typeof enemySprites !== 'undefined' && enemySprites && enemySprites.width > 0) {
				image(enemySprites, 0, 0, destW, destH, cut.x, cut.y, cut.w, cut.h);
			}
		})
	},

	mandolin: {
		name: 'Mandolin',
		type: 'projectile',
		damage: 0.75,
		ap: 2,
		attackSpeed: 0.75,
		range: 900,
		projectile: (() => {
			const noteKeys = ['musicNote1', 'musicNote2', 'musicNote3'];

			return {
				visual: new Visual(function (cols, ml) {
					const index = Math.floor(cols * ml / 0.5) % noteKeys.length;
					const cut = TROOP_OBJECTS[noteKeys[index]];

					const scaleFactor = 1.5;
					const destW = cut.w * scaleFactor;
					const destH = cut.h * scaleFactor;
					// Check whichever sheet actually holds musicNote1..3 (troopSprites / enemySprites / attackSprites)
					if (typeof troopSprites !== 'undefined' && troopSprites && troopSprites.width > 0) {
						image(troopSprites, 0, 0, destW, destH, cut.x, cut.y, cut.w, cut.h);
					}
				}),
				speed: 200,
				accuracy: 75,
				base: BASES.MUSIC_NOTE,
				offset: new Position(16, 0)
			};
		})(),
		visual: new Visual(function (cols) {
			const cut = TROOP_OBJECTS['mandolin'];
			const scaleFactor = 2;
			const destW = cut.w * scaleFactor;
			const destH = cut.h * scaleFactor;
			if (typeof enemySprites !== 'undefined' && enemySprites && enemySprites.width > 0) {
				image(enemySprites, 0, 0, destW, destH, cut.x, cut.y, cut.w, cut.h);
			}
		})
	},
	musket: {
		name: 'Musket',
		type: 'projectile',
		damage: 5,
		ap: 3,
		attackSpeed: 6,
		range: 1200,
		projectile: {
			visual: new Visual(function (cols) {
				const cut = TROOP_OBJECTS['bullet'];
				const scaleFactor = 1.5;
				const destW = cut.w * scaleFactor;
				const destH = cut.h * scaleFactor;
				if (typeof attackSprites !== 'undefined' && attackSprites && attackSprites.width > 0) {
					image(attackSprites, 0, 0, destW, destH, cut.x, cut.y, cut.w, cut.h);
				}
			}),
			speed: 350,
			accuracy: 70,
			base: BASES.BULLET,
			offset: new Position(0, -TROOP_OBJECTS.musket.h)
		},
		visual: new Visual(function (cols) {
			const cut = TROOP_OBJECTS['musket'];
			const scaleFactor = 2;
			const destW = cut.w * scaleFactor;
			const destH = cut.h * scaleFactor;
			if (typeof troopSprites !== 'undefined' && troopSprites && troopSprites.width > 0) {
				image(troopSprites, 0, 0, destW, destH, cut.x, cut.y, cut.w, cut.h);
			}
		})
	},
	rifle: {
		name: 'Rifle',
		type: 'projectile',
		damage: 6,
		ap: 3,
		attackSpeed: 6,
		range: 1400,
		projectile: {
			visual: new Visual(function (cols) {
				const cut = TROOP_OBJECTS['bullet'];
				const scaleFactor = 1.5;
				const destW = cut.w * scaleFactor;
				const destH = cut.h * scaleFactor;
				if (typeof attackSprites !== 'undefined' && attackSprites && attackSprites.width > 0) {
					image(attackSprites, 0, 0, destW, destH, cut.x, cut.y, cut.w, cut.h);
				}
			}),
			speed: 400,
			accuracy: 100,
			base: BASES.BULLET,
			offset: new Position(0, -TROOP_OBJECTS.musket.h)
		},
		visual: new Visual(function (cols) {
			const cut = TROOP_OBJECTS['musket'];
			const scaleFactor = 2;
			const destW = cut.w * scaleFactor;
			const destH = cut.h * scaleFactor;
			if (typeof troopSprites !== 'undefined' && troopSprites && troopSprites.width > 0) {
				image(troopSprites, 0, 0, destW, destH, cut.x, cut.y, cut.w, cut.h);
			}
		})
	},
};

// defintions for troop objects
const TROOP_DEFS = {
	// KNIGHT TROOP (IMPERIAL) -----------------------
	basic: {
		name: 'Knight',
		health: 10,
		armor: 1,
		speed: 50,
		// size: 64,
		base: BASES.DEFAULT,
		visual: new Visual(function (cols, frame = 0) {
			const frames = TROOP_OBJECTS['knightWalk']; // use 'wizardWalk' for wizard
			const cut = frames[frame % frames.length];
			const scaleFactor = 2;
			const destW = cut.w * scaleFactor;
			const destH = cut.h * scaleFactor;
			if (typeof troopSprites !== 'undefined' && troopSprites && troopSprites.width > 0) {
				image(troopSprites, 0, 0, destW, destH, cut.x, cut.y, cut.w, cut.h);
			}
		}),
		weapons: [
			{
				weapon: 'sword',
				offset: new Position(26, 1),
				startingAngle: 0,
				turnRange: [-Math.PI, Math.PI]
			}
		]
	},

	spearman: {
		name: 'Spearman',
		health: 8,
		armor: 1,
		speed: 45,
		// size: 64,
		base: BASES.DEFAULT,
		visual: new Visual(function (cols, frame = 0) {
			const frames = TROOP_OBJECTS['crossbowmanWalk'];
			const cut = frames[frame % frames.length];
			const scaleFactor = 2;
			const destW = cut.w * scaleFactor;
			const destH = cut.h * scaleFactor;
			if (typeof troopSprites !== 'undefined' && troopSprites && troopSprites.width > 0) {
				image(troopSprites, 0, 0, destW, destH, cut.x, cut.y, cut.w, cut.h);
			}
		}),
		weapons: [
			{
				weapon: 'spear',
				offset: new Position(18, 8),
				startingAngle: 0,
				turnRange: [-Math.PI, Math.PI]
			}
		]
	},
	// CROSSBOWMAN TROOP (IMPERIAL) -----------------
	crossbowman: {
		name: 'Crossbowman',
		health: 8,
		armor: 1,
		speed: 45,
		// size: 64,
		visual: new Visual(function (cols, frame = 0) {
			const frames = TROOP_OBJECTS['crossbowmanWalk'];
			const cut = frames[frame % frames.length];
			const scaleFactor = 2;
			const destW = cut.w * scaleFactor;
			const destH = cut.h * scaleFactor;
			if (typeof troopSprites !== 'undefined' && troopSprites && troopSprites.width > 0) {
				image(troopSprites, 0, 0, destW, destH, cut.x, cut.y, cut.w, cut.h);
			}
		}),
		weapons: [
			{
				weapon: 'crossbow',
				offset: new Position(37, 10),
				startingAngle: 0,
				turnRange: [-Math.PI, Math.PI]
			}
		]
	},

	// WIZARD TROOP (SPIRIT BOUND) -----------------
	wizard: {
		name: 'Wizard',
		health: 7,
		armor: 0,
		speed: 45,
		// size: 64,
		base: BASES.DEFAULT,
		visual: new Visual(function (cols, frame = 0) {
			const frames = TROOP_OBJECTS['wizardWalk'];
			const cut = frames[frame % frames.length];
			const scaleFactor = 2;
			const destW = cut.w * scaleFactor;
			const destH = cut.h * scaleFactor;
			if (typeof troopSprites !== 'undefined' && troopSprites && troopSprites.width > 0) {
				image(troopSprites, 0, 0, destW, destH, cut.x, cut.y, cut.w, cut.h);
			}
		}),
		weapons: [
			{
				weapon: 'wand',
				offset: new Position(26, 8),
				startingAngle: 0,
				turnRange: [-Math.PI, Math.PI]
			}
		]
	},

	// ELF ARCHERS (SPIRIT BOUND) -----------------
	elf: {
		name: 'Elven Archer',
		health: 6,
		armor: 0,
		speed: 60,
		// size: 64,
		base: BASES.DEFAULT,
		visual: new Visual(function (cols, frame = 0) {
			const frames = TROOP_OBJECTS['elfWalk'];
			const cut = frames[frame % frames.length];
			const scaleFactor = 2;
			const destW = cut.w * scaleFactor;
			const destH = cut.h * scaleFactor;
			if (typeof troopSprites !== 'undefined' && troopSprites && troopSprites.width > 0) {
				image(troopSprites, 0, 0, destW, destH, cut.x, cut.y, cut.w, cut.h);
			}
		}),
		weapons: [
			{
				weapon: 'bow',
				offset: new Position(22, 10),
				startingAngle: 0,
				turnRange: [-Math.PI, Math.PI]
			}
		]
	},
	elf_swordsman: {
		name: 'Elven Swordsman',
		health: 10,
		armor: 1,
		speed: 65,
		// size: 64,
		base: BASES.DEFAULT,
		visual: new Visual(function (cols, frame = 0) {
			const frames = TROOP_OBJECTS['elfWalk'];
			const cut = frames[frame % frames.length];
			const scaleFactor = 2;
			const destW = cut.w * scaleFactor;
			const destH = cut.h * scaleFactor;
			if (typeof troopSprites !== 'undefined' && troopSprites && troopSprites.width > 0) {
				image(troopSprites, 0, 0, destW, destH, cut.x, cut.y, cut.w, cut.h);
			}
		}),
		weapons: [
			{
				weapon: 'sword',
				offset: new Position(28, 4),
				startingAngle: 0,
				turnRange: [-Math.PI, Math.PI]
			}
		]
	},

	//	,
	// RIFLEMAN TROOP (STEAMPUNK) -------------------
	rifleman: {
		name: 'Musketman',
		health: 7,
		armor: 1,
		speed: 50,
		// size: 64,
		visual: new Visual(function (cols, frame = 0) {
			const frames = TROOP_OBJECTS['riflemanWalk'];
			const cut = frames[frame % frames.length];
			const scaleFactor = 2;
			const destW = cut.w * scaleFactor;
			const destH = cut.h * scaleFactor;
			if (typeof troopSprites !== 'undefined' && troopSprites && troopSprites.width > 0) {
				image(troopSprites, 0, 0, destW, destH, cut.x, cut.y, cut.w, cut.h);
			}
		}),
		weapons: [
			{
				weapon: 'steam_musket',
				offset: new Position(35, 10),
				startingAngle: 0,
				turnRange: [-Math.PI, Math.PI]
			}
		]
	},

	machineGunner: {
		name: 'Machine Gunner',
		health: 8,
		armor: 1,
		static: true,
		canTurn: true,
		// size: 64,
		visual: new Visual(function (cols, frame = 0) {
			const cut = TROOP_OBJECTS['rifleman'];
			const scaleFactor = 2;
			const destW = cut.w * scaleFactor;
			const destH = cut.h * scaleFactor;
			if (typeof troopSprites !== 'undefined' && troopSprites && troopSprites.width > 0) {
				image(troopSprites, 0, 0, destW, destH, cut.x, cut.y, cut.w, cut.h);
			}
		}),
		weapons: [
			{
				weapon: 'machine_gun',
				offset: new Position(35, 10),
				startingAngle: 0,
				turnRange: [-Math.PI, Math.PI]
			}
		]
	},

	// BRAWLER TROOP (STEAMPUNK) --------------------
	brawler: {
		name: 'Steam Brawler',
		health: 16,
		armor: 3,
		speed: 35,
		// size: 64,
		visual: new Visual(function (cols, frame = 0) {
			const frames = TROOP_OBJECTS['brawlerWalk'];
			const cut = frames[frame % frames.length];
			const scaleFactor = 2;
			const destW = cut.w * scaleFactor;
			const destH = cut.h * scaleFactor;
			if (typeof troopSprites !== 'undefined' && troopSprites && troopSprites.width > 0) {
				image(troopSprites, 0, 0, destW, destH, cut.x, cut.y, cut.w, cut.h);
			}
		}),
		weapons: [
			{
				weapon: 'steam_wrench',
				offset: new Position(40, 13),
				startingAngle: 0,
				turnRange: [-Math.PI, Math.PI]
			}
		]
	},

	// AXE SOLDIER TROOP (IMPERIAL) --------------------
	axeSoldier: {
		name: 'Axe Soldier',
		health: 15,
		armor: 3,
		speed: 40,
		// size: 64,
		visual: new Visual(function (cols, frame = 0) {
			const frames = TROOP_OBJECTS['axeSoldierWalk'];
			const cut = frames[frame % frames.length];
			const scaleFactor = 2;
			const destW = cut.w * scaleFactor;
			const destH = cut.h * scaleFactor;
			if (typeof troopSprites !== 'undefined' && troopSprites && troopSprites.width > 0) {
				image(troopSprites, 0, 0, destW, destH, cut.x, cut.y, cut.w, cut.h);
			}
		}),
		weapons: [
			{
				weapon: 'axe',
				offset: new Position(25, -5),
				startingAngle: 0,
				turnRange: [-Math.PI, Math.PI]
			}
		]
	},

	// INVENTOR TROOP (STEAMPUNK) --------------------
	inventor: {
		name: 'Inventor Gun-Woman',
		health: 8,
		armor: 0,
		speed: 45,
		// size: 64,
		visual: new Visual(function (cols, frame = 0) {
			const frames = TROOP_OBJECTS['inventorWalk'];
			const cut = frames[frame % frames.length];
			const scaleFactor = 2;
			const destW = cut.w * scaleFactor;
			const destH = cut.h * scaleFactor;
			if (typeof troopSprites !== 'undefined' && troopSprites && troopSprites.width > 0) {
				image(troopSprites, 0, 0, destW, destH, cut.x, cut.y, cut.w, cut.h);
			}
		}),
		weapons: [
			{
				weapon: 'pistol',
				offset: new Position(30, 14),
				startingAngle: 0,
				turnRange: [-Math.PI, Math.PI]
			}
		]
	},

	// DRAGON TROOP (SPIRIT BOUND) --------------------
	dragon: {
		name: 'Dragon',
		health: 30,
		armor: 3,
		speed: 55,
		base: BASES.DRAGON,
		// size: 64,
		visual: new Visual(function (cols, frame = 0) {
			const frames = TROOP_OBJECTS['dragonWalk'];
			const cut = frames[frame % frames.length];
			const scaleFactor = 2;
			const destW = cut.w * scaleFactor;
			const destH = cut.h * scaleFactor;
			if (typeof troopSprites !== 'undefined' && troopSprites && troopSprites.width > 0) {
				image(troopSprites, 0, 0, destW, destH, cut.x, cut.y, cut.w, cut.h);
			}
		}),
		weapons: [
			{
				weapon: 'fire_breath',
				offset: new Position(48, -60),
				startingAngle: 0,
				turnRange: [-Math.PI, Math.PI]
			}
		]
	},

	// ENEMY TROOPS --------------------------------
	// REAPER ENEMY --------------------
	reaper: {
		name: 'Wraith',
		health: 20,
		armor: 4,
		speed: 40,
		base: BASES.DEFAULT_NO_COLLISION,
		// size: 64,
		visual: new Visual(function (cols, frame = 0) {
			const frames = TROOP_OBJECTS['reaperWalk'];
			let frameIndex = Math.min(frame, 2);
			const cut = frames[frameIndex];
			const scaleFactor = 2;
			const destW = cut.w * scaleFactor;
			const destH = cut.h * scaleFactor;
			if (typeof enemySprites !== 'undefined' && enemySprites && enemySprites.width > 0) {
				image(enemySprites, 0, 0, destW, destH, cut.x, cut.y, cut.w, cut.h);
			}
		}),
		weapons: [
			{
				weapon: 'scythe',
				offset: new Position(30, -5),
				startingAngle: 0,
				turnRange: [-Math.PI, Math.PI]
			}
		]
	},

	// GOBLIN ENEMY --------------------
	goblin: {
		name: 'Goblin',
		health: 8,
		armor: 0,
		speed: 40,
		base: BASES.GOBLIN,
		// size: 64,
		visual: new Visual(function (cols, frame = 0) {
			const frames = TROOP_OBJECTS['goblinWalk'];
			const cut = frames[frame % frames.length];
			const scaleFactor = 2;
			const destW = cut.w * scaleFactor;
			const destH = cut.h * scaleFactor;
			if (typeof enemySprites !== 'undefined' && enemySprites && enemySprites.width > 0) {
				image(enemySprites, 0, 0, destW, destH, cut.x, cut.y, cut.w, cut.h);
			}
		}),
		weapons: [
			{
				weapon: 'club',
				offset: new Position(25, 1),
				startingAngle: 0,
				turnRange: [-Math.PI, Math.PI]
			}
		]
	},

	hobgoblin: {
		name: 'Hobgoblin',
		health: 20,
		armor: 2,
		speed: 60,
		base: BASES.HOBGOBLIN,
		// size: 64,
		visual: new Visual(function (cols, frame = 0) {
			const frames = TROOP_OBJECTS['goblinWalk'];
			const cut = frames[frame % frames.length];
			const scaleFactor = 3;
			const destW = cut.w * scaleFactor;
			const destH = cut.h * scaleFactor;
			if (typeof enemySprites !== 'undefined' && enemySprites && enemySprites.width > 0) {
				image(enemySprites, 0, 0, destW, destH, cut.x, cut.y, cut.w, cut.h);
			}
		}),
		weapons: [
			{
				weapon: 'bigEnemySword',
				offset: new Position(40, -12),
				startingAngle: 0,
				turnRange: [-Math.PI, Math.PI]
			}
		]
	},

	goblin_archer: {
		name: 'Goblin',
		health: 8,
		armor: 0,
		speed: 40,
		base: BASES.GOBLIN,
		// size: 64,
		visual: new Visual(function (cols, frame = 0) {
			const frames = TROOP_OBJECTS['goblinWalk'];
			const cut = frames[frame % frames.length];
			const scaleFactor = 2;
			const destW = cut.w * scaleFactor;
			const destH = cut.h * scaleFactor;
			if (typeof enemySprites !== 'undefined' && enemySprites && enemySprites.width > 0) {
				image(enemySprites, 0, 0, destW, destH, cut.x, cut.y, cut.w, cut.h);
			}
		}),
		weapons: [
			{
				weapon: 'shortbow',
				offset: new Position(14, 3),
				startingAngle: 0,
				turnRange: [-Math.PI, Math.PI]
			}
		]
	},

	//

	// SKELETON ENEMY --------------------
	skeleton: {
		name: 'Skeleton',
		health: 15,
		armor: 2,
		speed: 25,
		// size: 64,
		visual: new Visual(function (cols, frame = 0) {
			const frames = TROOP_OBJECTS['skeletonWalk'];
			const cut = frames[frame % frames.length];
			const scaleFactor = 2;
			const destW = cut.w * scaleFactor;
			const destH = cut.h * scaleFactor;
			if (typeof enemySprites !== 'undefined' && enemySprites && enemySprites.width > 0) {
				image(enemySprites, 0, 0, destW, destH, cut.x, cut.y, cut.w, cut.h);
			}
		}),
		weapons: [
			{
				weapon: 'enemySword',
				offset: new Position(28, -5),
				startingAngle: 0,
				turnRange: [-Math.PI, Math.PI]
			}
		]
	},

	skeleton_archer: {
		name: 'Skeleton Archer',
		health: 15,
		armor: 1,
		speed: 30,
		// size: 64,
		visual: new Visual(function (cols, frame = 0) {
			const frames = TROOP_OBJECTS['skeletonWalk'];
			const cut = frames[frame % frames.length];
			const scaleFactor = 2;
			const destW = cut.w * scaleFactor;
			const destH = cut.h * scaleFactor;
			if (typeof enemySprites !== 'undefined' && enemySprites && enemySprites.width > 0) {
				image(enemySprites, 0, 0, destW, destH, cut.x, cut.y, cut.w, cut.h);
			}
		}),
		weapons: [
			{
				weapon: 'bow',
				offset: new Position(22, 10),
				startingAngle: 0,
				turnRange: [-Math.PI, Math.PI]
			}
		]
	},
	archerWoman: {
		name: 'Archer Woman',
		health: 10,
		armor: 0,
		speed: 35,
		base: BASES.DEFAULT,
		// size: 64,
		visual: new Visual(function (cols, frame = 0) {
			const frames = TROOP_OBJECTS['archerWomanWalk'];
			const hasExplicitStop = Boolean(
				cols && (cols.isWalking === false || cols.walking === false || cols.moving === false || cols.state === 'idle' || cols.stopped)
			);
			const hasExplicitWalk = Boolean(
				cols && (cols.isWalking || cols.walking || cols.moving || cols.state === 'walk' || cols.state === 'walking')
			);

			// Cycle 1 -> 2 -> 3 when explicitly walking or when frame advances without an explicit stop flag
			const isWalking = !hasExplicitStop && (hasExplicitWalk || frame > 0);

			let frameIndex;
			if (!isWalking) {
				frameIndex = 0;
			} else {
				const walkCycle = [1, 2, 3];
				const idx = Math.abs(Math.floor(frame)) % walkCycle.length;
				frameIndex = walkCycle[idx];
			}

			const cut = frames[frameIndex];
			const scaleFactor = 2;
			const destW = cut.w * scaleFactor;
			const destH = cut.h * scaleFactor;
			if (typeof troopSprites !== 'undefined' && troopSprites && troopSprites.width > 0) {
				image(troopSprites, 0, 0, destW, destH, cut.x, cut.y, cut.w, cut.h);
			}
		}),
		weapons: [
			{
				weapon: 'bow',
				offset: new Position(12, 10),
				startingAngle: 0,
				turnRange: [-Math.PI, Math.PI]
			}
		]
	},
	bard: {
		name: 'Bard',
		health: 8,
		armor: 0,
		speed: 30,
		// size: 64,
		visual: new Visual(function (cols, frame = 0) {
			const frames = TROOP_OBJECTS['bardWalk'];
			const cut = frames[frame % frames.length];
			const scaleFactor = 2;
			const destW = cut.w * scaleFactor;
			const destH = cut.h * scaleFactor;
			if (typeof troopSprites !== 'undefined' && troopSprites && troopSprites.width > 0) {
				image(troopSprites, 0, 0, destW, destH, cut.x, cut.y, cut.w, cut.h);
			}
		}),
		weapons: [
			{
				weapon: 'mandolin',
				offset: new Position(22, 10),
				startingAngle: 0,
				turnRange: [-Math.PI, Math.PI]
			}
		]
	},
	jetpackGuy: {
		name: 'Jetpack Guy',
		health: 8,
		armor: 1,
		speed: 55,
		base: BASES.DEFAULT,
		visual: new Visual(function (cols, frame = 0) {
			const frames = TROOP_OBJECTS['jetpackGuyWalk'];
			let frameIndex;

			if (cols && cols.landing) {
				frameIndex = Math.min(2 + frame, frames.length - 1);
			} else {
				frameIndex = Math.min(frame, 2);
			}

			const cut = frames[frameIndex];
			const scaleFactor = 2;
			const destW = cut.w * scaleFactor;
			const destH = cut.h * scaleFactor;
			if (typeof troopSprites !== 'undefined' && troopSprites && troopSprites.width > 0) {
				image(troopSprites, 0, 0, destW, destH, cut.x, cut.y, cut.w, cut.h);
			}
		}),
		weapons: [
			{
				weapon: 'musket',
				offset: new Position(22, 30),
				startingAngle: 0,
				turnRange: [-Math.PI, Math.PI]
			}
		]
	},

	// central base
	base: {
		name: 'Central Base',
		health: 500,
		armor: 0,
		speed: 0,
		// size: 128,
		// sizeY: 216,
		base: BASES.TOWER,
		static: true,
		visual: new Visual(function (cols) {
			const cut = MAP_OBJECTS['tower'];
			const scaleFactor = 3;
			const destW = cut.w * scaleFactor;
			const destH = cut.h * scaleFactor;
			if (typeof mapSprites !== 'undefined' && mapSprites && mapSprites.width > 0) {
				image(mapSprites, 0, 0, destW, destH, cut.x, cut.y, cut.w, cut.h);
			}
		}),
		weapons: []
	},
};

const SQUAD_DEFS = {
	base: {
		name: 'Base',
		faction: 'imperial',
		cost: 1000,
		base: true,
		pros: [],
		cons: [],
		startingTroops: [
			{ troop: "base", count: 1 }
		],
		formation: [
			new Position(0, 0)
		]
	},
	// knight squad
	basic_squad: {
		name: 'Knight Squad',
		faction: 'imperial',
		cost: 1000,
		pros: ['Cheap & dependable'],
		cons: ['too basic'],
		startingTroops: [
			{ troop: "basic", count: 6 }
		],
		formation: [
			new Position(45, 0),
			new Position(0, -22.5),
			new Position(0, 22.5),
			new Position(-45, 0),
			new Position(-45, 45),
			new Position(-45, -45)
		]
	},

	// knight squad
	spear_squad: {
		name: 'Spearmen',
		faction: 'imperial',
		cost: 800,
		pros: ['Cheap & dependable'],
		cons: ['too basic'],
		startingTroops: [
			{ troop: "spearman", count: 6 }
		],
		formation: [
			new Position(45, 0),
			new Position(0, -22.5),
			new Position(0, 22.5),
			new Position(-45, 0),
			new Position(-45, 45),
			new Position(-45, -45)
		]
	},

	// imperial crossbow squad
	imperial_squad: {
		name: 'Crossbow Squad',
		faction: 'imperial',
		cost: 1400,
		pros: ['Long range volleys', 'Armored'],
		cons: ['Slow to reload'],
		startingTroops: [
			{ troop: 'crossbowman', count: 4 }
		],
		formation: [
			new Position(22.5, -22.5),
			new Position(22.5, 22.5),
			new Position(-22.5, -22.5),
			new Position(-22.5, 22.5)
		]
	},

	// wizard squad
	wizard_squad: {
		name: 'Wizard Squad',
		faction: 'spiritbound',
		cost: 1300,
		pros: ['Heavy hitting range'],
		cons: ['Slow (they are old)'],
		startingTroops: [
			{ troop: 'wizard', count: 2 }
		],
		formation: [
			new Position(0, -22.5),
			new Position(0, 22.5)
		]
	},

	// elf squad
	elf_squad: {
		name: 'Elven Archers',
		faction: 'spiritbound',
		cost: 1000,
		pros: [],
		cons: [],
		startingTroops: [
			{ troop: 'elf', count: 3 }
		],
		formation: [
			new Position(-20, -20),
			new Position(-20, 20),
			new Position(20, 0),
		]
	},

	// elf squad
	elf_sword_squad: {
		name: 'Elven Swordsmen',
		faction: 'spiritbound',
		cost: 1000,
		pros: [],
		cons: [],
		startingTroops: [
			{ troop: 'elf_swordsman', count: 3 }
		],
		formation: [
			new Position(-20, -20),
			new Position(-20, 20),
			new Position(20, 0),
		]
	},

	// steampunk brawler squad
	steamPunk_melee: {
		name: 'Steam Brawlers',
		faction: 'steampunk',
		cost: 1500,
		pros: ['Very tanky', 'Hits hard up close'],
		cons: ['Slow moving'],
		startingTroops: [
			{ troop: 'brawler', count: 3 }
		],
		formation: [
			new Position(20, 0),
			new Position(-20, -22.5),
			new Position(-20, 22.5)
		]
	},

	// steampunk rifleman squad
	steamPunk_ranged: {
		name: 'Brass Soldiers',
		faction: 'steampunk',
		cost: 1400,
		pros: ['Longest range'],
		cons: ['Fragile', 'Slow firing'],
		startingTroops: [
			{ troop: 'rifleman', count: 4 }
		],
		formation: [
			new Position(20, 22.5),
			new Position(20, -22.5),
			new Position(-20, -22.5),
			new Position(-20, 22.5)
		]
	},

	machine_gun_nest: {
		name: 'Machine Gun Nest',
		faction: 'steampunk',
		cost: 1400,
		base: true,
		pros: ['Rapid fire'],
		cons: ['Fragile', 'Low accuracy'],
		startingTroops: [
			{ troop: 'machineGunner', count: 1 }
		],
		formation: [
			new Position(0, 0)
		]
	},

	// imperial axe soldier squad
	imperial_axe: {
		name: 'Axe Soldiers',
		faction: 'imperial',
		cost: 1500,
		pros: ['High damage', 'Good armor'],
		cons: ['Slow movement'],
		startingTroops: [
			{ troop: 'axeSoldier', count: 4 }
		],
		formation: [
			new Position(35, 0),
			new Position(-35, 0),
			new Position(0, -35),
			new Position(0, 35)
		]
	},
	// steampunk inventor squad
	steampunk_inventor: {
		name: 'Inventors',
		faction: 'steampunk',
		cost: 1300,
		pros: ['High damage', 'Good mobility'],
		cons: ['Low health'],
		startingTroops: [
			{ troop: 'inventor', count: 3 }
		],
		formation: [
			new Position(35, 0),
			new Position(-35, 0),
			new Position(0, -35),
			new Position(0, 35)
		]
	},

	// spirit bound dragon squad
	dragon_squad: {
		name: 'Dragon',
		faction: 'spiritbound',
		cost: 2500,
		pros: ['High damage', 'Good armor', 'Fast movement'],
		cons: ['Expensive', 'Requires special training'],
		startingTroops: [
			{ troop: 'dragon', count: 1 }
		],
		formation: [
			new Position(0, 0),
		]
	},

	// enemy reaper squad
	reaper_squad: {
		name: 'Wraiths',
		faction: 'enemy_faction',
		cost: 1400,
		pros: ['High damage', 'Fast movement'],
		cons: ['Low health'],
		startingTroops: [
			{ troop: 'reaper', count: 3 }
		],
		formation: [
			new Position(20, 0),
			new Position(-20, 22.5),
			new Position(-20, -22.5)
		]
	},
	// enemy goblin squad
	goblin_squad: {
		name: 'Goblins',
		faction: 'enemy_faction',
		cost: 800,
		pros: ['Fast movement', 'Low cost'],
		cons: ['Low health', 'Low damage'],
		startingTroops: [
			{ troop: 'goblin', count: 5 }
		],
		formation: [
			new Position(45, 0),
			new Position(0, -22.5),
			new Position(0, 22.5),
			new Position(-45, 0),
			new Position(-45, 45),
			new Position(-45, -45)
		]
	},
	hobgoblin_squad: {
		name: 'Hobgoblins',
		faction: 'enemy_faction',
		cost: 800,
		pros: ['Fast movement', 'Low cost'],
		cons: ['Low health', 'Low damage'],
		startingTroops: [
			{ troop: 'hobgoblin', count: 3 }
		],
		formation: [
			new Position(30, 0),
			new Position(-30, 33.75),
			new Position(-30, -33.75)
		]
	},
	goblin_archer_squad: {
		name: 'Goblin Archers',
		faction: 'enemy_faction',
		cost: 1000,
		pros: ['Fast movement', 'Ranged'],
		cons: ['Low health'],
		startingTroops: [
			{ troop: 'goblin_archer', count: 5 }
		],
		formation: [
			new Position(45, 0),
			new Position(0, -22.5),
			new Position(0, 22.5),
			new Position(-45, 0),
			new Position(-45, 45),
			new Position(-45, -45)
		]
	},
	// enemy skeleton squad
	skeleton_squad: {
		name: 'Skeletons',
		faction: 'enemy_faction',
		cost: 1000,
		pros: ['High damage', 'Armor'],
		cons: ['Slow movement'],
		startingTroops: [
			{ troop: 'skeleton', count: 4 }
		],
		formation: [
			new Position(35, 0),
			new Position(-35, 0),
			new Position(0, -35),
			new Position(0, 35)
		]
	},
	skeleton_archer_squad: {
		name: 'Skeleton Archers',
		faction: 'enemy_faction',
		cost: 1000,
		pros: ['High damage'],
		cons: ['Slow movement'],
		startingTroops: [
			{ troop: 'skeleton_archer', count: 4 }
		],
		formation: [
			new Position(35, 0),
			new Position(-35, 0),
			new Position(0, -35),
			new Position(0, 35)
		]
	},

	// archer woman squad
	archer_woman_squad: {
		name: 'Archer Women',
		faction: 'imperial',
		cost: 1200,
		pros: ['High damage', 'Ranged'],
		cons: ['Low health'],
		startingTroops: [
			{ troop: 'archerWoman', count: 4 }
		],
		formation: [
			new Position(35, 0),
			new Position(-35, 0),
			new Position(0, -35),
			new Position(0, 35)
		]
	},

	// bard squad
	bard_squad: {
		name: 'Bards',
		faction: 'spiritbound',
		cost: 1000,
		pros: ['High damage', 'Ranged'],
		cons: ['Low health'],
		startingTroops: [
			{ troop: 'bard', count: 4 }
		],
		formation: [
			new Position(35, 0),
			new Position(-35, 0),
			new Position(0, -35),
			new Position(0, 35)
		]
	},

	// jetpack guy squad
	jetpack_guy_squad: {
		name: 'Jetpack Guys',
		faction: 'steampunk',
		cost: 1500,
		pros: ['High damage', 'Ranged'],
		cons: ['Low health'],
		startingTroops: [
			{ troop: 'jetpackGuy', count: 4 }
		],
		formation: [
			new Position(35, 0),
			new Position(-35, 0),
			new Position(0, -35),
			new Position(0, 35)
		]
	},

	//

};

const ABILITY_DEFS = {
	// Imperial
	heal_area: {
		name: "Heal Area",
		heal: 7,
		type: AbilityType.DIRECT,
		team: AbilityTeam.OWN,
		target: AbilityTarget.AREA,
		radius: 100,
		faction: 'imperial',
		cooldown: 8,
		cost: 800,
		icon: new Visual(function (cols) {
            const cut = UNLOCK_OBJECTS.heart;
            const scaleFactor = 24 / cut.w;
            const destW = cut.w * scaleFactor;
            const destH = cut.h * scaleFactor;
            imageMode(CENTER);
            if (typeof unlockSprites !== 'undefined' && unlockSprites && unlockSprites.width > 0) {
                image(unlockSprites, 0, 2, destW, destH, cut.x, cut.y, cut.w, cut.h);
            }
		}),
		visual: new Visual(function (cols, maxtime) {
			fill(0, 255, 0, cols / maxtime * 100);
			strokeWeight(0);
			ellipse(0, 0, 200);
		})
	},
	reinforce_squad: {
		name: "Reinforce Squad",
		type: AbilityType.DIRECT,
		team: AbilityTeam.OWN,
		target: AbilityTarget.SQUAD,
		radius: 100,
		faction: 'imperial',
		cooldown: 10,
		cost: 1500,
		icon: new Visual(function (cols) {
			const cut = TROOP_OBJECTS['knight'];
			const scaleFactor = (32 / cut.w) * 0.8;
			const destW = cut.w * scaleFactor;
			const destH = cut.h * scaleFactor;

			imageMode(CENTER);
			if (typeof troopSprites !== 'undefined' && troopSprites && troopSprites.width > 0) {
				image(troopSprites, -3, -5.4, destW, destH, cut.x, cut.y, cut.w, cut.h);
				image(troopSprites, 9, -3.8, destW, destH, cut.x, cut.y, cut.w, cut.h);
				image(troopSprites, -7, 2.6, destW, destH, cut.x, cut.y, cut.w, cut.h);
				image(troopSprites, 5.4, 4.2, destW, destH, cut.x, cut.y, cut.w, cut.h);
			}
		}),
		visual: new Visual(function (cols, maxtime) {
			fill(0, 255, 0, cols / maxtime * 100);
			strokeWeight(0);
			ellipse(0, 0, 200);
		}),
		function: (troop) => {
			console.log(troop);
			const squad = troop.squad;
			let i = squad.troops.length;
			for (const trp of Object.values(squad.allTroops)) {
				if (trp.count < trp.maxCount) {
					for (let j = trp.count; j < trp.maxCount; j++) {
						const position = squad.getFormationPosition(i++);
						const newTroop = new Troop(position, true, trp.base);
						newTroop.squad = squad;
						squad.troops.push(newTroop);
						mode.registerTroop(newTroop);
					}
					trp.count = trp.maxCount;
				}
			}
		},
		functionDesc: 'Replace all dead troops in squad'
	},
	volley: {
		name: "Volley",
		dot: 8,
		length: 1.5,
		type: AbilityType.DEBUFF,
		team: AbilityTeam.ENEMY,
		target: AbilityTarget.AREA,
		radius: 100,
		faction: 'imperial',
		cooldown: 8,
		cost: 1800,
		visualTime: 2,
		icon: new Visual(function (cols) {
			const cut = TROOP_OBJECTS['arrow'];
			const scaleFactor = (21 / cut.w) * 0.8;
			const destW = cut.w * scaleFactor;
			const destH = cut.h * scaleFactor;
			drawingContext.shadowOffsetX = 0;
			drawingContext.shadowOffsetY = 0;
			drawingContext.shadowBlur = 4;
			drawingContext.shadowColor = "rgba(0, 0, 0, 0.8)";
			imageMode(CENTER);
			rotate(3 * Math.PI / 4);
			if (typeof attackSprites !== 'undefined' && attackSprites && attackSprites.width > 0) {
				image(attackSprites, -6.4, 4.8, destW, destH, cut.x, cut.y, cut.w, cut.h);
				image(attackSprites, 3.2, -4.8, destW, destH, cut.x, cut.y, cut.w, cut.h);
				image(attackSprites, 5.6, 7.2, destW, destH, cut.x, cut.y, cut.w, cut.h);
				image(attackSprites, -4, -6.4, destW, destH, cut.x, cut.y, cut.w, cut.h);
				image(attackSprites, 0, 0.8, destW, destH, cut.x, cut.y, cut.w, cut.h);
			}
			drawingContext.shadowColor = 'transparent';
		}),
		visual: new Visual(function (cols, maxtime) {
			const cut = TROOP_OBJECTS['arrow'];

			if (typeof attackSprites === 'undefined' || !attackSprites || attackSprites.width <= 0)
				return;

			if ((cols === maxtime && mode.timeScale !== 0) || !this.arrowPositions) {
				const count = 35;
				const radius = 100;

				this.arrowPositions = Array.from({ length: count }, () => ({
					x: gameState.random.range(-radius, radius),
					y: gameState.random.range(-radius, radius),
					delay: gameState.random.next(maxtime * 0.35),
					fallDuration: gameState.random.range(maxtime * 0.1, maxtime * 0.2)
				}));

				const min = Math.min(...this.arrowPositions.map(p => p.delay));
				this.arrowPositions.forEach(p => p.delay -= min);
			}

			const elapsed = maxtime - cols;
			const fadeDuration = maxtime * 0.2;
			const travelDistance = 250;
			const angle = 3 * Math.PI / 4;

			imageMode(CENTER);
			noStroke();

			for (const pos of this.arrowPositions) {
				const progress = (elapsed - pos.delay) / pos.fallDuration;

				if (progress < 0)
					continue;

				const landed = progress >= 1;
				const travel = Math.min(progress, 1);

				// Travel from upper-left toward bottom-right
				const x = pos.x + travelDistance * (1 - travel);
				const y = pos.y - travelDistance * (1 - travel);

				const fade = landed
					? Math.max(0, 1 - (elapsed - pos.delay - pos.fallDuration) / fadeDuration)
					: 1;

				if (fade <= 0)
					continue;

				push();
				translate(x, y);
				rotate(angle);
				tint(255, 255 * fade);

				image(attackSprites, 0, 0,
					cut.w * 1.5, cut.h * 1.5,
					cut.x, cut.y, cut.w, cut.h);

				pop();
			}

			noTint();
		})
	},
	// Spiritbound
	grasping_roots: {
		name: "Grasping Roots",
		stun: true,
		length: 3,
		type: AbilityType.DEBUFF,
		team: AbilityTeam.ENEMY,
		target: AbilityTarget.SQUAD,
		faction: 'spiritbound',
		cooldown: 5,
		cost: 1500,
		visualTime: 3,
		icon: new Visual(function (cols) {
			const cut = MAP_OBJECTS.fern;
			const scaleFactor = 30 / cut.h;
			const destW = 0.5 * cut.w * scaleFactor;
			const destH = cut.h * scaleFactor;
			imageMode(CENTER);
			image(mapSprites, -7, 2, destW, destH, cut.x, cut.y, cut.w, cut.h);
			image(mapSprites, 6, 0, destW, destH, cut.x, cut.y, cut.w, cut.h);
			image(mapSprites, 0, 7, destW, destH, cut.x, cut.y, cut.w, cut.h);
		}),
		visual: new Visual(function (cols, maxtime) {
			const cut = MAP_OBJECTS.fern;

			if ((cols === maxtime && mode.timeScale !== 0) || !this.rootPositions) {
				this.rootPositions = this.targets.map(() => ({
					delay: gameState.random.next(maxtime * 0.2)
				}));

				const min = Math.min(...this.rootPositions.map(p => p.delay));
				this.rootPositions.forEach(p => p.delay -= min);
			}

			const rootPause = maxtime * 0.6;
			const rootDuration = maxtime * 0.2;
			const elapsed = maxtime - cols;

			imageMode(CENTER);
			noStroke();

			this.targets.forEach((troop, i) => {
				const pos = this.rootPositions[i];
				if (!pos) return;

				const age = elapsed - pos.delay;

				if (age < 0 || age > rootPause + rootDuration)
					return;

				const progress = Math.max(0, (age - rootPause) / rootDuration);
				const alpha = 255 * (1 - progress);

				tint(255, alpha);
				const sf = troop.baseSize.imageW / cut.w * 0.75;

				image(mapSprites,
					troop.position.x - this.showCenter.x,
					troop.position.y - this.showCenter.y + (troop.baseSize.baseH / 2) - (sf * 16),
					sf * cut.w, sf * 2 * cut.h,
					cut.x, cut.y, cut.w, cut.h
				);
			});

			noTint();
		})
	},
	buff_squad: {
		name: "Buff Squad",
		regen: 0.25,
		toughen: 1,
		speed: 1,
		reload: 0.25,
		length: 4,
		type: AbilityType.BUFF,
		team: AbilityTeam.OWN,
		target: AbilityTarget.SQUAD,
		faction: 'spiritbound',
		cooldown: 15,
		cost: 2000,
		icon: new Visual(function (cols) {
            const cut = UNLOCK_OBJECTS.scroll;
            const scaleFactor = 24 / cut.w;
            const destW = cut.w * scaleFactor;
            const destH = cut.h * scaleFactor;
            imageMode(CENTER);
            if (typeof unlockSprites !== 'undefined' && unlockSprites && unlockSprites.width > 0) {
                image(unlockSprites, 0, 2, destW, destH, cut.x, cut.y, cut.w, cut.h);
            }
		}),
		visual: new Visual(function (cols, maxtime) {
		})
	},
	spawn_dragon: {
		name: "Summon Dragon",
		spawns: 'dragon_squad',
		type: AbilityType.DIRECT,
		team: AbilityTeam.NONE,
		target: AbilityTarget.POINT,
		faction: 'spiritbound',
		cooldown: 20,
		cost: 2500,
		radius: 56,
		radiusY: 28,
		icon: new Visual(function (cols) {
			const cut = TROOP_OBJECTS['dragon'];
			const scaleFactor = 36 / cut.w;
			const destW = cut.w * scaleFactor;
			const destH = cut.h * scaleFactor;
			imageMode(CENTER);
			if (typeof troopSprites !== 'undefined' && troopSprites && troopSprites.width > 0) {
				image(troopSprites, 1, 2, destW, destH, cut.x, cut.y, cut.w, cut.h);
			}
		}),
		visual: new Visual(function (cols, maxtime) {
			fill(255, 0, 0, cols / maxtime * 100);
			strokeWeight(0);
			ellipse(0, 0, 80);
		})
	},
	// Steampunk
	steam_blast: {
		name: "Steam Blast",
		dot: 2,
		slow: 0.5,
		weaken: 1,
		length: 4,
		type: AbilityType.DIRECT,
		team: AbilityTeam.ENEMY,
		target: AbilityTarget.AREA,
		radius: 120,
		faction: 'steampunk',
		cooldown: 8,
		cost: 2000,
		visualTime: 1,
		icon: new Visual(function (cols, maxtime) {
			const cut = TROOP_OBJECTS.blue_flame;
			const scaleFactor = 28 / cut.w;
			const destW = cut.w * scaleFactor;
			const destH = cut.h * scaleFactor;
			tint(255, 128);
			imageMode(CENTER);
			rotate(Math.PI / 2);
			if (typeof attackSprites !== 'undefined' && attackSprites && attackSprites.width > 0) {
				image(attackSprites, 0, 0, destW, destH, cut.x, cut.y, cut.w, cut.h);
			}
			noTint();
		}),
		visual: new Visual(function (cols, maxtime) {
			const elapsed = maxtime - cols;
			const cut = TROOP_OBJECTS.blue_flame;
			const scaleFactor = (30 * (elapsed / maxtime) / cut.w) * 0.8 + 15;
			const destW = cut.w * scaleFactor;
			const destH = cut.h * scaleFactor;
			tint(255, 128 * cols / maxtime);
			imageMode(CENTER);
			rotate(Math.PI / 2);
			if (typeof attackSprites !== 'undefined' && attackSprites && attackSprites.width > 0) {
				image(attackSprites, -30, 0, destW, destH, cut.x, cut.y, cut.w, cut.h);
			}
			noTint();
		})
	},
	artillery_barrage: {
		name: "Artillery Barrage",
		dot: 10,
		length: 2,
		type: AbilityType.DIRECT,
		team: AbilityTeam.NONE,
		target: AbilityTarget.AREA,
		radius: 100,
		faction: 'steampunk',
		cooldown: 8,
		cost: 2500,
		visualTime: 2,
		icon: new Visual(function (cols) {
			const cut = TROOP_OBJECTS['fireball'];
			const scaleFactor = (21 / cut.w) * 0.8;
			const destW = cut.w * scaleFactor;
			const destH = cut.h * scaleFactor;
			drawingContext.shadowOffsetX = 0;
			drawingContext.shadowOffsetY = 0;
			drawingContext.shadowBlur = 4;
			drawingContext.shadowColor = "rgba(0, 0, 0, 0.8)";
			imageMode(CENTER);
			if (typeof attackSprites !== 'undefined' && attackSprites && attackSprites.width > 0) {
				image(attackSprites, 6.4, -4.8, destW, destH, cut.x, cut.y, cut.w, cut.h);
				image(attackSprites, -3.2, 4.8, destW, destH, cut.x, cut.y, cut.w, cut.h);
				image(attackSprites, -5.6, -7.2, destW, destH, cut.x, cut.y, cut.w, cut.h);
				image(attackSprites, 4, 6.4, destW, destH, cut.x, cut.y, cut.w, cut.h);
				image(attackSprites, 0, -0.8, destW, destH, cut.x, cut.y, cut.w, cut.h);
			}
			drawingContext.shadowColor = 'transparent';
		}),
		visual: new Visual(function (cols, maxtime) {
			const cut = TROOP_OBJECTS['fireball'];

			if (typeof attackSprites === 'undefined' || !attackSprites || attackSprites.width <= 0)
				return;

			// Generate positions once at the beginning of the animation
			if ((cols === maxtime && mode.timeScale !== 0) || !this.fireballPositions) {
				const count = 5;
				const radius = 50;

				this.fireballPositions = Array.from({ length: count }, () => {
					let angle = gameState.random.next(TWO_PI);
					let distance = gameState.random.range(radius * 0.3, radius);

					return {
						x: Math.cos(angle) * distance,
						y: Math.sin(angle) * distance,
						delay: gameState.random.next(maxtime * 0.5)
					};
				});
				const min = this.fireballPositions.reduce((min, p) => p.delay < min ? p.delay : min, Infinity);
				this.fireballPositions.forEach(p => p.delay -= min)
			}

			const fireballDuration = maxtime * 0.4;
			const elapsed = maxtime - cols;

			imageMode(CENTER);
			noStroke();

			for (const pos of this.fireballPositions) {
				let progress = (elapsed - pos.delay) / fireballDuration;

				if (progress < 0 || progress > 1)
					continue;

				let scale = 10 * (0.4 + progress * 0.8);
				let alpha = 255 * (1 - progress);

				push();
				translate(pos.x, pos.y);
				tint(255, alpha);
				image(attackSprites, 0, 0,
					cut.w * scale, cut.h * scale,
					cut.x, cut.y, cut.w, cut.h);
				pop();
			}

			noTint();
		})
	},
	sentry: {
		name: "Machine Gun Nest",
		spawns: 'machine_gun_nest',
		type: AbilityType.DIRECT,
		team: AbilityTeam.NONE,
		target: AbilityTarget.POINT,
		faction: 'steampunk',
		cooldown: 20,
		cost: 2500,
		radius: 56,
		radiusY: 28,
		icon: new Visual(function (cols) {
			const cut = TROOP_OBJECTS['bullet'];
			const scaleFactor = 21 / cut.w;
			const destW = cut.w * scaleFactor;
			const destH = cut.h * scaleFactor;
			imageMode(CENTER);
			// rotate(3 * Math.PI / 4);
			if (typeof attackSprites !== 'undefined' && attackSprites && attackSprites.width > 0) {
				image(attackSprites, 6, -6, destW, destH, cut.x, cut.y, cut.w, cut.h);
				image(attackSprites, 9, 9, destW, destH, cut.x, cut.y, cut.w, cut.h);
				image(attackSprites, -8, 6, destW, destH, cut.x, cut.y, cut.w, cut.h);
				image(attackSprites, -5, -8, destW, destH, cut.x, cut.y, cut.w, cut.h);
				image(attackSprites, 0, 1, destW, destH, cut.x, cut.y, cut.w, cut.h);
			}
		}),
		visual: new Visual(function (cols, maxtime) {
			fill(255, 0, 0, cols / maxtime * 100);
			strokeWeight(0);
			ellipse(0, 0, 80);
		})
	},
}
