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
        this.maxLifespan = this.lifespan;
        this.hits = new Set();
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
        this.baseProj.visual.draw(1 - this.lifespan / this.maxLifespan, this.maxLifespan);
        pop();
    }

    tick(dt) {
        if (this.lifespan <= 0 || (this.toRemove && this.continueOn <= 0)) {
            this.remove();
            return;
        }
        this.lifespan -= dt;
        const nPos = this.position.addOffset(this.continueOn <= 1 ? 0 : this.baseProj.speed * dt, 0, 0);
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
            const radius = getSpatialRadius(this, true);

            const candidates = [
                ...mode.dynamicGrid.query(this.position, radius, true),
                ...mode.spatialTree.query(this.position, radius, true)
            ];
            for (const trp of candidates) {
                if ((trp instanceof Troop && (trp.team === this.team || trp.health <= 0)) || (trp instanceof ProjectileInstance))
                    continue;
                if (this.hits.has(trp))
                    continue;
                if (getProjContact(trp, this)) {
                    if (trp.baseSize.hitValue < 1) {
                        const hit = gameState.random.next();
                        if (hit > trp.baseSize.hitValue) {
                            this.hits.add(trp);
                            continue;
                        }
                    }
                    if (trp instanceof Troop)
                        damageTroop(this.shooter, trp, this.weapon.damage, this.weapon.ap);
                    this.toRemove = true;
                    this.continueOn = 2;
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

/**
 * Checks if there's a troop contact
 * @param {Troop} a              troop
 * @param {ProjectileInstance} b projectile
 * @returns {bolean}             if collides
 */
function getProjContact(a, b) {
    const aPos = a.position.add(a.velocity);
    const bPos = b.position.add(b.velocity);

    const aBase = a.base ?? a;

    function getCorners(obj, pos) {
        const base = obj.baseSize;
        const leftFacing = obj instanceof Troop && obj.facingLeft;

        const ox = base.hitOffset.x - base.baseOffset.x;
        const oy = base.hitOffset.y - base.baseOffset.y;

        const offsetX = ox * (leftFacing ? -1 : 1);
        const offsetY = oy;

        const hw = base.hitW / 2;
        const hh = base.hitH / 2;

        const cos = Math.cos(pos.angle);
        const sin = Math.sin(pos.angle);

        const cx = pos.x + offsetX * cos - offsetY * sin;
        const cy = pos.y + offsetX * sin + offsetY * cos;

        return [
            [-hw, -hh],
            [hw, -hh],
            [hw, hh],
            [-hw, hh]
        ].map(([x, y]) => ({
            x: cx + x * cos - y * sin,
            y: cy + x * sin + y * cos
        }));
    }

    const cornersA = getCorners(a, aPos);
    const cornersB = getCorners(b, bPos);

    function overlaps(corners1, corners2) {
        for (let i = 0; i < 4; i++) {
            const p1 = corners1[i];
            const p2 = corners1[(i + 1) % 4];

            const axisX = -(p2.y - p1.y);
            const axisY = p2.x - p1.x;

            let minA = Infinity, maxA = -Infinity;
            let minB = Infinity, maxB = -Infinity;

            for (const p of corners1) {
                const projection = p.x * axisX + p.y * axisY;
                minA = Math.min(minA, projection);
                maxA = Math.max(maxA, projection);
            }

            for (const p of corners2) {
                const projection = p.x * axisX + p.y * axisY;
                minB = Math.min(minB, projection);
                maxB = Math.max(maxB, projection);
            }

            if (maxA < minB || maxB < minA)
                return false;
        }

        return true;
    }

    return overlaps(cornersA, cornersB) &&
           overlaps(cornersB, cornersA);
}