const troopBases = {};

class TroopBase {
	constructor(id, data) {
		this.id = id;
		this.name = data.name;
		this.health = data.health ?? 10;
		this.armor = data.armor ?? 0;
		this.speed = data.speed ?? 50;
		this.moveTo = data.moveTo ?? null;
		this.weapons = data.weapons ?? [];
		this.visual = data.visual ?? null;
		this.static = data.static ?? false;
		this.timer = 0;
		this.baseSize = data.base ?? BASES.DEFAULT;
		this.size = data.size ?? this.baseSize.imageW;
		this.sizeY = data.sizeY ?? this.baseSize.imageH;
		this.maxSize = Math.max(this.size, this.sizeY);
		troopBases[id] = this;
	}

	draw(size=this.size) {
		push();
        imageMode(CENTER);
		scale(size / this.maxSize);
		this.visual.draw([255, 0, 0], 0);
		// this.visual.draw(this.team.colors);
		for (const wep of this.weapons) {
			push()
			translate(wep.offset.x, wep.offset.y);
			wep.weapon.visual.draw([255, 0, 0]);
			pop();
		}
		pop();
	}

    getDirectionalRadius(angle) {
        if (this.size == this.sizeY)
            return this.size / 2;
        const cos = Math.cos(angle);
        const sin = Math.sin(angle);

        return Math.sqrt(
            this.size * this.size * cos * cos +
            this.sizeY * this.sizeY * sin * sin
        ) / 2;
    }

	getBaseDirectionalRadius(angle) {
		const w = this.baseSize.baseW / 2;
		const h = this.baseSize.baseH / 2;

		const cos = Math.cos(angle);
		const sin = Math.sin(angle);

		// Just in case we divide by 0, do Infinity instead of NaN
		return Math.min(
			Math.abs(cos) > 0.000001 ? w / Math.abs(cos) : Infinity,
			Math.abs(sin) > 0.000001 ? h / Math.abs(sin) : Infinity
		);
	}

	get mass() {
		return this.baseSize.baseW * this.baseSize.baseH;
	}

	get invMass() {
		return this.static ? 0 : 1 / this.mass;
	}
}

let ei = 0;
let pi = 0;

class Troop {
	constructor(position, team, base) {
		this.base = base;
		this.health = base.health;
		this.position = position;
		this.team = team;
		this.visual = base.visual;
		this.weapons = base.weapons.map(w => ({
			mount: w,
			angle: w.startingAngle,
			reload: 0,
			target: null
		}));
		this.moveTo = base.moveTo;
		this.moveBack = null;
		this.moveBackTime = 0;
		this.velocity = new Position(0, 0);
		this.statusEffects = [];
		this.id = `${base.id}_${team ? (pi++) : (ei++)}`;

		// walking animation
		this.animTimer = 0;
		this.animFrame = 0;
		// for status effects
		this.calcArmor = base.armor;
		this.calcSpeed = base.speed;
		this.calcReload = 1;
	}

	get mass() {
		return this.base.mass;
	}

	get invMass() {
		return this.base.invMass;
	}

	get baseSize() {
		return this.base.baseSize;
	}

	orderMove(position) {
		if (this.base.static)
			return;
		this.moveTo = new Position(position.x, position.y, position.angle);
	}

	updateMovement(dt) {
		if (this.base.static)
			return;
		this.moveBackTime -= dt;
		if (this.moveTo === null) {
			if (this.moveBack && this.moveBackTime <= 0) {
				this.moveTo = this.moveBack;
				this.moveBack = null;
				this.moveBackTime = 0;
			} else {
				this.animTimer = 0;
				this.animFrame = 0;
				return;
			}
		} else {
			this.moveBack = null;
			this.moveBackTime = 0;
		}

		const dx = this.moveTo.x - this.position.x;
		const dy = this.moveTo.y - this.position.y;
		const distance = Math.hypot(dx, dy);

		// Stop when destination is reached
		if (distance <= 1) {
			this.position.x = this.moveTo.x;
			this.position.y = this.moveTo.y;
			this.position.angle = this.moveTo.angle;
			this.moveTo = null;
			// stops walking animation
			this.animTimer = 0;
			this.animFrame = 0;
			return;
		}

		// Advance walk animation (8 frames per second)
		this.animTimer += dt;
		const frameDuration = 1 / 8;
		if (this.animTimer >= frameDuration) {
			this.animTimer -= frameDuration;
			this.animFrame++;
		}

		// Calculate distance to move this frame
		const step = Math.min(this.base.speed * dt, distance);
		this.velocity.x += (dx / distance) * step;
		this.velocity.y += (dy / distance) * step;
		this.velocity.angle = Math.atan2(dy, dx);
		// this.position.x += (dx / distance) * step;
		// this.position.y += (dy / distance) * step;

		// // Face movement direction
		// this.position.angle = Math.atan2(dy, dx);
	}

	finishMovement() {
		if (this.moveTo === null && this.velocity.distance > 0 && !this.moveBack) {
			this.moveBack = new Position(
				this.position.x,
				this.position.y,
				this.position.angle
			);
			this.moveBackTime = 0.5;
		}
		this.position = this.position.add(this.velocity);
		this.position.angle = this.velocity.angle;
		this.velocity.x = 0;
		this.velocity.y = 0;
	}

	draw() {
		const facingLeft = Math.abs(this.position.angle) > Math.PI / 2;
		const bOffset = this.base.baseSize.baseOffset;
		push();
        imageMode(CENTER);
		translate(this.position.x, this.position.y);
		if (facingLeft) {
			scale(-1, 1);
		}
		translate(-bOffset.x, -bOffset.y)
		this.visual.draw([255, 0, 0], this.animFrame);
		// this.visual.draw(this.team.colors);
		for (const wep of this.weapons) {
			push()
			translate(wep.mount.offset.x, wep.mount.offset.y);
			rotate(wep.angle);
			wep.mount.weapon.visual.draw([255, 0, 0]);
			pop();
		}
		pop();
	}

	/**
	 * DO STUFF
	 * @param {number} dt change since last time function called
	 * @param {Troop[]} troops troops to search for a target
	 */
	tick(dt) {
		const stunned = this.processStatusEffects(dt);
		if (stunned)
			return;
		// Targeting
		let target = this.weapons[0]?.target;
		if (target == null) {
			target = this.getNearestEnemy(troops);
		}
		for (const weapon of this.weapons) {
			weapon.target = target;
		}

		// TODO Implement Movement
		if (target != null) {
			if (this.weapons[0].range >= this.position.distanceTo(target.position)) {
				this.moveTo = null;
			} else {
				this.moveTo = target.position;
			}
		}

		// Attack
		this.timer += dt * this.calcReload;
		if (this.timer >= 60 / this.weapons[0].attackSpeed) {
			this.timer -= 60 / this.weapons[0].attackSpeed;
			this.attack(target);
		}
	}

	/**
	 * Process status effects
	 * @param {number} dt delta time
	 * @returns {boolean} true if stunned and can't act
	 */
	processStatusEffects(dt) {
		let result = false;
		this.calcSpeed = this.base.speed;
		this.calcArmor = this.base.armor;
		this.calcReload = 1;
		for (const effect of this.statusEffects) {
			switch (effect.type) {
				case 'dmg':
					this.health -= effect.value;
					break;
				case 'heal':
					this.health += effect.value;
					break;
				case 'regen':
					this.health += effect.value * dt;
					break;
				case 'speed':
					this.calcSpeed *= (1 + effect.value);
					break;
				case 'toughen':
					this.calcArmor *= (1 + effect.value);
					break;
				case 'reload':
					this.calcReload *= (1 + effect.value);
					break;
				case 'slow':
					this.calcSpeed *= (1 - effect.value);
					break;
				case 'weaken':
					this.calcArmor *= (1 - effect.value);
					break;
				case 'stun':
					result = true;
					break;
			}
			effect.length -= dt;
			if (effect.length <= 0) {
				this.statusEffects.splice(this.statusEffects.indexOf(effect), 1);
			}
		}
		return result;
	}

	getNearestEnemy(troops) {
		let nearestEnemy = null;
		let nearestDistance = Infinity;

		for (const troop of troops) {
			if (troop === this || troop.team === this.team || troop.health <= 0) {
				continue;
			}

			const distance = this.position.distanceTo(troop.position);
			if (distance < nearestDistance) {
				nearestEnemy = troop;
				nearestDistance = distance;
			}
		}
		return nearestEnemy;
	}

	damage(amount) {
		this.health -= (amount - this.armor);
	}

	attack(target) {
		if (target != null && this.weapons[0].range >= this.position.distanceTo(target.position)) {
			if (this.weapons[0].type === 'melee') {
				target.damage(this.weapons[0].damage);
			} else if (this.weapons[0].type === 'projectile') {
				// TODO Implement projectile attack logic
			}

		}
	}

    getDirectionalRadius(pos) {
		return this.base.getDirectionalRadius(pos.angleTo(this.position));
    }

    getBaseDirectionalRadius(pos) {
		return this.base.getBaseDirectionalRadius(pos.angleTo(this.position));
    }
}

function defineItems() {
	for (const [id, data] of Object.entries(WEAPON_DEFS)) {
		for (const [id, data] of Object.entries(WEAPON_DEFS)) {
			new WeaponBase(id, data);
		}
	}
	for (const [id, data] of Object.entries(TROOP_DEFS)) {
		const troop = new TroopBase(id, data);
		troop.weapons = troop.weapons.map(w => ({
			weapon: weaponBases[w.weapon],
			offset: w.offset,
			startingAngle: w.startingAngle,
			turnRange: w.turnRange
		}));
	}
	// SQUADS
	for (const [id, config] of Object.entries(SQUAD_DEFS)) {
		const squad = new SquadBase(
			id,
			config.name,
			config
		);
		squad.startingTroops = config.startingTroops.map(
			troopId => {
				const trp = troopId;
				trp.troop = troopBases[trp.troop]
				return trp;
			}
		);
		let totalCount = 0;
		let count = -1;
		let highest = null;
		for (const troop of squad.startingTroops) {
			if (troop.count > count) {
				highest = troop;
				count = troop.count;
			}
			totalCount += troop.count;
		}
		squad.curPer = squad.cost / totalCount;
		squad.iconicTroop = squad.iconicTroop ? troopBases[squad.iconicTroop] : highest.troop;
	}
	// SQUADS
	for (const faction of Object.values(factions)) {
		faction.base = squadBases[faction.base];
		faction.squads = faction.squads.map(s => squadBases[s]);
	}
	for (const [id, config] of Object.entries(ABILITY_DEFS)) {
		new Ability(id, config);
	}
}
