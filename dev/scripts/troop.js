const troopBases = {};

class TroopBase {
	constructor(id, data) {
		this.id = id;
		this.name = data.name;
		this.health = data.health ?? 10;
		this.armor = data.armor ?? 0;
		this.ap = 0;
		this.accuracy = 0;
		this.regen = data.regen ?? 0;
		this.reloadSpeed = 1;
		this.range = 1;
		this.speed = data.speed ?? 50;
		this.moveTo = data.moveTo ?? null;
		this.weapons = data.weapons ?? [];
		this.visual = data.visual ?? null;
		this.static = data.static ?? false;
		if (this.static)
			this.canTurn = data.canTurn ?? false;
		this.baseSize = data.base ?? BASES.DEFAULT;
		this.size = this.baseSize.imageW;
		this.sizeY = this.baseSize.imageH;
		this.maxSize = Math.max(this.size, this.sizeY);
		troopBases[id] = this;
	}

	draw(size = this.maxSize) {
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
		this.minRange = this.weapons.length > 0 ? this.weapons.reduce((min, r) => r.mount.weapon.range < min ? r.mount.weapon.range : min, Infinity) : 1;
		this.minRange *= base.range;
		this.effectiveRange = this.minRange * 0.9;
		this.moveTo = null;
		this.moveToTarget = false;
		this.moveBack = null;
		this.moveBackTime = 0;
		this.velocity = new Position(0, 0);
		this.dead = false;
		this.statusEffects = [];
		this.id = `${base.id}_${team ? (pi++) : (ei++)}`;

		// walking animation
		this.animTimer = 0;
		this.animFrame = 0;

		// for status effects
		this.calcArmor = base.armor;
		this.calcSpeed = base.speed;
		this.calcReload = base.reloadSpeed;
		this.stunned = false;

		// attack status
		this.attacking = false;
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

	get facingLeft() {
		return Math.cos(this.position.angle) < 0;
	}

	get hitPos() {
		return new Position(
			this.position.x + (this.facingLeft ? -1 : 1) *
			(this.baseSize.hitOffset.x - this.baseSize.baseOffset.x),
			this.position.y + this.baseSize.hitOffset.y - this.baseSize.baseOffset.y
		);
	}

	getHitDirectionalRadius(pos) {
		const w = this.baseSize.hitW / 2;
		const h = this.baseSize.hitH / 2;

		// Hitbox center relative to the troop's position
		const ox = (this.baseSize.hitOffset.x - this.baseSize.baseOffset.x)
			* (this.facingLeft ? -1 : 1);
		const oy = this.baseSize.hitOffset.y - this.baseSize.baseOffset.y;

		// Direction from this troop toward the other position
		const angle = this.position.angleTo(pos);
		const dx = Math.cos(angle);
		const dy = Math.sin(angle);

		const tx1 = (ox - w) / dx;
		const tx2 = (ox + w) / dx;
		const ty1 = (oy - h) / dy;
		const ty2 = (oy + h) / dy;

		const tMin = Math.max(
			Math.min(tx1, tx2),
			Math.min(ty1, ty2)
		);
		const tMax = Math.min(
			Math.max(tx1, tx2),
			Math.max(ty1, ty2)
		);

		if (tMin > tMax || tMax < 0)
			return 0;

		return tMin >= 0 ? tMin : tMax;
	}

	orderMove(position) {
		if (this.base.static)
			return;
		this.moveTo = new Position(position.x, position.y, position.angle);
		this.moveToTarget = false;
	}

	updateAttackState() {
		this.attacking = this.weapons.some(w => w.target && this.checkTarget(w, w.target));
	}

	updateMovement(dt) {
		if (this.base.static || this.stunned)
			return;
		this.moveBackTime -= dt;
		if (this.moveTo === null) {
			if (this.moveBack && this.moveBackTime <= 0) {
				this.moveTo = this.moveBack;
				this.moveToTarget = true;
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

		// Advance walk animation (8 frames per second)
		this.animTimer += dt;
		const frameDuration = 1 / 8;
		if (this.animTimer >= frameDuration) {
			this.animTimer -= frameDuration;
			this.animFrame++;
		}
		if (distance <= 0.1) {
			this.position.x = this.moveTo.x;
			this.position.y = this.moveTo.y;
			this.position.angle = this.moveTo.angle;
			this.moveTo = null;
			this.moveToTarget = false;
			this.animTimer = 0;
			this.animFrame = 0;
			return;
		}

		// Calculate distance to move this frame
		const step = Math.min(this.calcSpeed * dt, distance);
		this.velocity.x += (dx / distance) * step;
		this.velocity.y += (dy / distance) * step;
		this.velocity.angle = Math.atan2(dy, dx);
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
		this.position.x += this.velocity.x;
		this.position.y += this.velocity.y;
		this.position.angle = this.velocity.angle;
		this.velocity.x = 0;
		this.velocity.y = 0;
		if (this.moveTo && this.position.distanceTo(this.moveTo) < 0.1) {
			this.animTimer = 0;
			this.animFrame = 0;
			this.moveTo = null;
			this.moveToTarget = false;
		}
	}

	draw() {
		const facingLeft = this.facingLeft;
		const bOffset = this.baseSize.baseOffset;
		push();
		imageMode(CENTER);
		translate(this.position.x, this.position.y);
		if (facingLeft) {
			scale(-1, 1);
		}
		translate(-bOffset.x, -bOffset.y);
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
		this.stunned = this.processStatusEffects(dt);
		if (this.stunned)
			return;
		if (this.isInRiver()) {
			this.calcSpeed *= 0.5;
		}
		if (this.base.regen) {
			this.health += this.base.regen * dt;
			this.health = Math.min(this.health, this.base.health);
		}
		let target = null;
		const attackSquad = this.squad?.attack;
		const hasAtkSquad = this.squad.attack !== null;
		const currentTarget = this.target;
		if (
			currentTarget &&
			currentTarget.health > 0 &&
			currentTarget.team !== this.team &&
			(!attackSquad || currentTarget.squad === attackSquad) &&
			(!this.weapons[0] || this.checkTarget(this.weapons[0], currentTarget))
		) {
			target = currentTarget;
		} else if (currentTarget && currentTarget.health <= 0 && this.moveToTarget) {
			this.moveTo = null;
			this.moveBack = this.squad.getFormationPosition(this.squad.troops.indexOf(this));
			this.moveBackTime = 0.25;
		}

		if (!target) {
			const frontTarget = this.getNearestEnemy(mode.troops, this.facingLeft);
			const backTarget = this.getNearestEnemy(mode.troops, !this.facingLeft);

			if (hasAtkSquad) {
				const frontValid = frontTarget?.squad === attackSquad;
				const backValid = backTarget?.squad === attackSquad && (!this.moveTo || this.moveToTarget);
				if (frontValid && backValid) {
					target = this.position.distanceTo(frontTarget.position) <
						this.position.distanceTo(backTarget.position)
						? frontTarget
						: backTarget;
				} else if (frontValid) {
					target = frontTarget;
				} else if (backValid) {
					target = backTarget;
				} else if (frontTarget && backTarget) {
					target = this.position.distanceTo(frontTarget.position) <
						this.position.distanceTo(backTarget.position) ? frontTarget : backTarget;
				} else {
					target = frontTarget ?? backTarget;
				}
			} else {
				if (this.moveTo && !this.moveToTarget) {
					target = frontTarget;
				} else if (frontTarget && backTarget) {
					target = this.position.distanceTo(frontTarget.position) <
						this.position.distanceTo(backTarget.position) ? frontTarget : backTarget;
				} else {
					target = frontTarget ?? backTarget;
				}
			}
		}
		if (target && (!this.moveTo || this.moveToTarget) && (!this.base.static || this.base.canTurn)) {
			const angle = this.position.angleTo(target.position);
			this.position.angle = Math.cos(angle) < 0 ? Math.PI : 0;
		}
		this.target = target;

		// Update weapon targets and attack
		for (const weapon of this.weapons) {
			let nve = this.getNearestValidEnemy(weapon, mode.troops, this.facingLeft);
			weapon.reload = Math.max(0, weapon.reload - (dt * this.calcReload));

			if (!this.checkTarget(weapon, weapon.target)) {
				weapon.target = nve;
			}

			if (weapon.reload <= 0 && weapon.target &&
				this.checkTarget(weapon, weapon.target)) {
				this.attack(weapon, weapon.target);
			}
		}

		// Advance toward the target's effective attack position
		if (target && (!this.moveTo || this.moveToTarget) && !this.base.static) {
			const cPos = target.base.static ? target.position : target.hitPos;
			const rPos = new Position(
				this.position.x,
				this.position.y,
				this.position.angleTo(cPos)
			);

			let dst = 0;

			if (target.base.static) {
				dst = this.effectiveRange +
					target.getBaseDirectionalRadius(rPos) +
					this.getBaseDirectionalRadius(rPos.addOffset(1, 0))
			} else {
				dst = this.effectiveRange +
					target.getHitDirectionalRadius(rPos) +
					this.getBaseDirectionalRadius(rPos.addOffset(1, 0))
			}

			const distance = this.position.distanceTo(cPos);
			// Effective range is less than minRange, but minRange is valid. So as long as they're in min range they're good, otherwise they move to effective range
			const remaining = distance - dst;
			const far = remaining + this.effectiveRange - this.minRange;
			if (far > 0 && (target.squad === this.squad.attack || remaining < this.minRange / 2)) {
				const offset = this.squad.troops.indexOf(this);
				const spacing = this.baseSize.baseW * 0.8;
				const sideOffset = (offset % 2 === 0 ? 1 : -1)
					* Math.ceil(offset / 2) * spacing;
				const destination = new Position(
					this.position.x,
					this.position.y,
					this.position.angleTo(cPos)
				);

				this.moveTo = destination.addOffset(remaining, sideOffset, 0);
				this.moveToTarget = true;
			}
		}

		this.updateAttackState();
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
		this.calcReload = this.base.reloadSpeed;
		for (const effect of this.statusEffects) {
			switch (effect.type) {
				case 'dmg':
					this.health -= effect.value;
					if (this.health <= 0) {
						this.die();
						return true;
					}
					break;
				case 'heal':
					this.health += effect.value;
					if (this.health > this.base.health)
						this.health = this.base.health;
					break;
				case 'regen':
					this.health += effect.value * dt;
					if (this.health > this.base.health)
						this.health = this.base.health;
					break;
				case 'dot':
					this.health -= effect.value * dt;
					if (this.health <= 0) {
						this.die();
						return true;
					}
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

	isInRiver(buffer = 16) {
		const index = Math.floor((this.position.y + 20) / 8);
		const p1 = mode.river[index];
		const p2 = mode.river[index + 1];

		if (!p1 || !p2)
			return false;

		const t = constrain((this.position.y - p1.y) / (p2.y - p1.y), 0, 1);
		const riverX = lerp(p1.x, p2.x, t);

		return Math.abs(this.position.x - riverX) < buffer + this.baseSize.baseW / 2;
	}

	/**
	 * Get nearest enemy in direction. True for to left, false for to right
	 * @param {Troop[]} troops 	troops
	 * @param {boolean} dir 	true for closest on left, false for closest on right
	 * @returns {Troop}			target
	 */
	getNearestEnemy(troops, dir) {
		let nearestEnemy = null;
		let nearestDistance = Infinity;

		for (const troop of troops) {
			if (troop === this || troop.team === this.team || troop.health <= 0 || troop.dead) {
				continue;
			}
			if ((Math.cos(this.position.angleTo(troop.position)) < 0) !== dir)
				continue;
			const distance = this.position.distanceTo(troop.position);
			if ((distance < nearestDistance && (troop.squad === this.squad.attack || !nearestEnemy || nearestEnemy.squad !== this.squad.attack)) || (troop.squad === this.squad.attack && nearestEnemy && nearestEnemy.squad !== this.squad.attack)) {
				nearestEnemy = troop;
				nearestDistance = distance;
			}
		}
		return nearestEnemy;
	}

	/**
	 * Get nearest enemy in direction. True for to left, false for to right
	 * @param {Object} weapon
	 * @param {Troop[]} troops 	troops
	 * @param {boolean} dir 	true for closest on left, false for closest on right
	 * @returns {Troop}			target
	 */
	getNearestValidEnemy(weapon, troops, dir) {
		let nearestEnemy = null;
		let nearestDistance = Infinity;

		for (const troop of troops) {
			if (troop === this || troop.team === this.team || troop.health <= 0 || troop.dead) {
				continue;
			}
			const wPos = new Position(this.position.x, this.position.y);
			wPos.y += weapon.mount.offset.y;
			wPos.x += (this.facingLeft ? -1 : 1) * weapon.mount.offset.x;
			if ((Math.cos(wPos.angleTo(troop.position)) < 0) !== dir)
				continue;
			const distance = this.position.distanceTo(troop.position);
			if ((distance < nearestDistance && (troop.squad === this.squad.attack || !nearestEnemy || nearestEnemy.squad !== this.squad.attack)) || (troop.squad === this.squad.attack && nearestEnemy && nearestEnemy.squad !== this.squad.attack)) {
				nearestEnemy = troop;
				nearestDistance = distance;
			}
		}
		return nearestEnemy;
	}

	checkTarget(weapon, target) {
		if (!target || target.health <= 0 || target.team === this.team) {
			return false;
		}
		const wPos = new Position(this.position.x, this.position.y);
		wPos.y += weapon.mount.offset.y;
		wPos.x += (this.facingLeft ? -1 : 1) * weapon.mount.offset.x;
		const facing = this.facingLeft;
		const wFacing = Math.cos(wPos.angleTo(target.position)) < 0;
		if (facing !== wFacing)
			return false;
		const dst = wPos.distanceTo(target.position) - target.getBaseDirectionalRadius(wPos);
		return dst <= weapon.mount.weapon.range * this.base.range;
	}

	die() {
		const isEnemy = !this.playerOwned && !this.squad?.playerOwned;
		if (isEnemy && !this._countedKill && typeof mode !== "undefined" && typeof mode.enemiesKilled === "number") {
			this._countedKill = true;
			mode.enemiesKilled += 1;
		}
		this.dead = true;
		mode.removeTroop(this);
		this.squad.troops.splice(this.squad.troops.indexOf(this), 1);
		this.squad.allTroops[this.base.id].count--;
		if (this.squad.troops.length === 0) {
			this.squad.dead = true;
		} else {
			const cP = this.squad.currentPos;
			if (cP && this.squad.troops.length <= Math.floor(this.squad.lastChange / 2)) {
				if (!this.squad.attack)
					this.squad.move(cP.x, cP.y);
				this.squad.lastChange = this.squad.troops.length;
			}
		}
		if (!this.playerOwned) {
			mode.ui.currency += this.squad.base.curPer * gameState.earningMultiplier;
		}
	}

	attack(weapon) {
		if (!this.checkTarget(weapon, weapon.target))
			return;
		const target = weapon.target;
		const baseWeapon = weapon.mount.weapon;
		const wPos = new Position(this.position.x, this.position.y);
		wPos.y += weapon.mount.offset.y;
		wPos.x += (this.facingLeft ? -1 : 1) * weapon.mount.offset.x;
		switch (baseWeapon.type) {
			case 'melee':
				damageTroop(this, target, baseWeapon.damage, baseWeapon.ap);
				break;
			case 'projectile':
				const lOffset = new Position(baseWeapon.projectile.offset.x * (this.facingLeft ? -1 : 1), baseWeapon.projectile.offset.y);
				const pPos = wPos.addOffsetPos(lOffset);
				const accuracy = Math.min(baseWeapon.projectile.accuracy + this.base.accuracy, 100);
				const variance = (1 - accuracy / 100) * Math.PI / 4;
				const randomAngle = gameState.random.range(-variance, variance);
				const tPos = target.hitPos;
				const calcDir = pPos.angleTo(tPos) + randomAngle;
				const dir = Math.atan2(Math.sin(calcDir), Math.cos(calcDir))
				new ProjectileInstance(pPos, dir, this, baseWeapon)
				break;
		}
		weapon.reload = baseWeapon.attackSpeed;
	}

	getDirectionalRadius(pos) {
		return this.base.getDirectionalRadius(pos.angleTo(this.position));
	}

	getBaseDirectionalRadius(pos) {
		return this.base.getBaseDirectionalRadius(pos.angleTo(this.position));
	}
}

function damageTroop(dealer, target, dmg, ap) {
	const effectiveArmor = target.calcArmor - (ap + dealer.base.ap);
	const effectiveDMG = dmg * Math.max(1 - (effectiveArmor * 0.1), 0.05);
	target.health -= effectiveDMG;
	if (target.health <= 0) {
		target.die();
		dealer.squad.allTroops[dealer.base.id].kills++;
		if (target.squad.dead) {
			dealer.squad.attack = null;
			const sPos = dealer.squad.currentPos;
			dealer.squad.move(sPos.x, sPos.y);
		}
		if (dealer.target === target && dealer.moveToTarget) {
			dealer.moveTo = null;
			dealer.moveBack = dealer.squad.getFormationPosition(dealer.squad.troops.indexOf(dealer));
			dealer.moveBackTime = 0.25;
		}
	}
}

function defineItems() {
	// Clear runtime registries.
	for (const db of [weaponBases, troopBases, squadBases, abilities]) {
		for (const key of Object.keys(db)) {
			delete db[key];
		}
	}

	// WEAPONS
	for (const [id, data] of Object.entries(WEAPON_DEFS)) {
		new WeaponBase(id, { ...data });
	}

	// TROOPS
	for (const [id, data] of Object.entries(TROOP_DEFS)) {
		const troop = new TroopBase(id, {
			...data,
			weapons: data.weapons.map(w => ({ ...w }))
		});

		troop.weapons = troop.weapons.map(w => ({
			...w,
			weapon: weaponBases[w.weapon]
		}));
	}

	// SQUADS
	for (const [id, config] of Object.entries(SQUAD_DEFS)) {
		const squad = new SquadBase(id, config.name, {
			...config,
			startingTroops: config.startingTroops.map(t => ({ ...t }))
		});

		squad.startingTroops = config.startingTroops.map(t => ({
			...t,
			troop: troopBases[t.troop]
		}));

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
		squad.iconicTroop = squad.iconicTroop
			? troopBases[squad.iconicTroop]
			: highest?.troop ?? null;
	}

	// FACTIONS
	for (const faction of Object.values(factions)) {
		faction.base = squadBases[faction.base];
		faction.squads = faction.squads.map(id => squadBases[id]);
	}

	// ABILITIES
	for (const [id, config] of Object.entries(ABILITY_DEFS)) {
		new Ability(id, { ...config });
	}
}
