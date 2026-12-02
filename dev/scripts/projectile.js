class ProjectileInstance {
    constructor(position, angle, shooter, weapon) {
        this.position = new Position(position.x, position.y, angle);
        this.team = shooter.team;
        this.shooter = shooter;
        this.weapon = weapon;
        this.baseProj = weapon.projectile;
        this.id = gameState.random.nextInt(100000000);
        this.baseSize = this.baseProj.base;
        this.toRemove = false;
        this.continueOn = 2;
        this.lifespan = weapon.range / this.baseProj.speed;
        mode.registerProjectile(this);
    }

    get mass() {
        return 1;
    }

    get invMass() {
        return 1;
    }

    draw() {
        push();
        translate(this.position.x, this.position.y);
        rotate(this.position.angle);
        imageMode(CENTER);
        this.baseProj.visual.draw([255, 0, 0]);
        pop();
    }

    tick(dt) {
        if (this.lifespan <= 0 || (this.toRemove && this.continueOn <= 0)) {
            this.remove();
            return;
        }
        this.lifespan -= dt;
        const nPos = this.position.addOffset(this.baseProj.speed * dt, 0, 0);
		const dx = nPos.x - this.position.x;
		const dy = nPos.y - this.position.y;
        this.velocity = new Position(dx, dy);
        if (this.position.x < 0 || this.position.x > MAP_W || this.position.y < 0 || this.position.y > MAP_H) {
            mode.removeProjectile(this);
            return;
        }
        if (this.toRemove) {
            this.continueOn--;
        } else {
            for (const trp of mode.troops) {
                if (trp.team === this.team || trp.health <= 0)
                    continue;
                if (getTroopContact(trp, this)) {
                    damageTroop(this.shooter, trp, this.weapon.damage, this.weapon.ap);
                    this.toRemove = true;
                    this.position = nPos;
                    return;
                }
            }
        }
        this.position = nPos;
    }

    remove() {
        mode.removeProjectile(this);
    }

    getBaseDirectionalRadius(oAngle) {
        const angle = oAngle - this.position.angle;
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
}