/**
 * Collision contact data used by the sequential impulse solver.
 * @typedef {Object} Collision
 * @property {Troop} a First colliding body.
 * @property {Troop} b Second colliding body.
 * @property {number} nx                    X component of the collision normal (from A toward B).
 * @property {number} ny                    Y component of the collision normal (from A toward B).
 * @property {number} separation            Signed distance between the bodies (negative when penetrating).
 * @property {number} penetration           Depth of overlap, zero when not penetrating.
 * @property {number} invMass               Combined inverse mass of both bodies.
 * @property {number} accumulatedImpulse    Total normal impulse accumulated during solver iterations.
 */


/**
 * Troops
 * @param {Troop[]} troops  troops
 * @returns {Collision[]}   all collisions
 */
function generateContacts(troops) {
    const collisions = [];
    const pairs = new Set();
    for (const troop of troops) {
        if (troop.velocity.x === 0 && troop.velocity.y === 0)
            continue;
        if (!troop.baseSize.collides)
            continue;
        const radius = getSpatialRadius(troop, false);
        const position = troop.position.add(troop.velocity);

        // Query moving troops.
        const dynamicCandidates = mode.dynamicGrid.query(
            position,
            radius,
            false
        );

        // Query static map objects.
        const staticCandidates = mode.spatialTree.query(
            position,
            radius,
            false
        );

        for (const collider of [...dynamicCandidates, ...staticCandidates]) {
            if (collider === troop)
                continue;
            if (!collider.baseSize.collides)
                continue;
            const key = troop.id < collider.id
                ? `${troop.id}:${collider.id}`
                : `${collider.id}:${troop.id}`;
            if (pairs.has(key))
                continue;
            pairs.add(key);
            const contact = getTroopContact(troop, collider);
            if (contact !== null) {
                collisions.push(contact);
            }
        }
    }

    return collisions;
}

/**
 * Checks if there's a troop contact
 * @param {Troop} a             troop moving into other
 * @param {Troop} b             troop or map object being collided with
 * @returns {Collision|null}    collision data
 */
function getTroopContact(a, b) {
    const aAdd = a.position.add(a.velocity);
    const bAdd = b.position.add(b.velocity);
    const dx = bAdd.x - aAdd.x;
    const dy = bAdd.y - aAdd.y;

    const distanceSq = dx * dx + dy * dy;
    const distance = Math.sqrt(distanceSq);

    const nx = distance > 0.0001 ? dx / distance : 1;
    const ny = distance > 0.0001 ? dy / distance : 0;

    const angleA = aAdd.angleTo(bAdd);
    const angleB = bAdd.angleTo(aAdd);
    const radiusA = a.base.getBaseDirectionalRadius(angleA);

    const compB = b.base ?? b;
    const radiusB = compB.getBaseDirectionalRadius(angleB) * ((b instanceof Troop) && a.squad === b.squad ? 0.75 : 1);

    const separation = distance - radiusA - radiusB;

    if (separation > 0)
        return null;

    const tx = -ny;
    const ty = nx;

    const rvx = b.velocity.x - a.velocity.x;
    const rvy = b.velocity.y - a.velocity.y;

    const tangentVelocity = rvx * tx + rvy * ty;

    const flowDirection = Math.abs(tangentVelocity) > 0.001
        ? Math.sign(tangentVelocity)
        : (a.id < b.id ? 1 : -1);

    return {
        a,
        b,
        nx,
        ny,
        separation,
        penetration: -separation,
        invMass: a.invMass + b.invMass,
        accumulatedImpulse: 0,
        accumulatedFlowImpulse: 0,
        flowDirection
    };
}

/**
 * Resolves a collision using a sequential accumulated impulse.
 * @param {Collision} contact
 */
function solveContact(contact) {
    const { a, b, nx, ny, invMass } = contact;

    if (invMass === 0)
        return;

    // Relative velocity
    const rvx = b.velocity.x - a.velocity.x;
    const rvy = b.velocity.y - a.velocity.y;

    // Normal impulse
    const velocityAlongNormal = rvx * nx + rvy * ny;

    if (velocityAlongNormal < -0.5) {
        const j = -velocityAlongNormal / invMass;

        const oldImpulse = contact.accumulatedImpulse;
        contact.accumulatedImpulse = Math.max(oldImpulse + j, 0);

        const deltaImpulse = contact.accumulatedImpulse - oldImpulse;

        const impulseX = deltaImpulse * nx;
        const impulseY = deltaImpulse * ny;

        a.velocity.x -= impulseX * a.invMass;
        a.velocity.y -= impulseY * a.invMass;

        b.velocity.x += impulseX * b.invMass;
        b.velocity.y += impulseY * b.invMass;
    }

    // Tangential flow
    const tx = -ny;
    const ty = nx;

    const flowFactor = 0.3;

    // Desired accumulated flow impulse
    const targetFlowImpulse =
        contact.accumulatedImpulse *
        flowFactor *
        contact.flowDirection;

    // Apply only the difference
    const deltaFlowImpulse =
        targetFlowImpulse - contact.accumulatedFlowImpulse;

    contact.accumulatedFlowImpulse = targetFlowImpulse;

    const flowX = deltaFlowImpulse * tx;
    const flowY = deltaFlowImpulse * ty;

    a.velocity.x -= flowX * a.invMass;
    a.velocity.y -= flowY * a.invMass;

    b.velocity.x += flowX * b.invMass;
    b.velocity.y += flowY * b.invMass;
}

/**
 * Corrects positional overlap between two bodies.
 * @param {Collision} contact
 */
function correctContact(contact) {
    const { a, b, nx, ny, penetration, invMass } = contact;

    if (invMass === 0)
        return;

    const slop = 0.1;
    const percent = 0.8;

    const correction = Math.max(penetration - slop, 0) * percent / invMass;

    const cx = correction * nx;
    const cy = correction * ny;

    a.velocity.x -= cx * a.invMass;
    a.velocity.y -= cy * a.invMass;

    b.velocity.x += cx * b.invMass;
    b.velocity.y += cy * b.invMass;
}

function solveCollisions(contacts, iterations = 6) {
    // Resolve velocities
    for (let i = 0; i < iterations; i++) {
        for (const contact of contacts)
            solveContact(contact);
    }

    // Correct positions once, after velocities are finalized
    for (const contact of contacts)
        correctContact(contact);
}

/**
 * Static 2D k-d tree for objects that do not move.
 * Build once after map generation, then query repeatedly.
 */
class StaticKDTree {
    constructor(items = []) {
        this.root = null;
        this.maxRadius = 0;
        this.rebuild(items);
    }

    rebuild(items) {
        this.maxRadius = 0;

        items = items.filter(item =>
            item.baseSize &&
            (item.baseSize.collides || item.baseSize.hittable)
        );

        for (const item of items) {
            const base = item.baseSize;

            this.maxRadius = Math.max(
                this.maxRadius,
                Math.hypot(base.baseW, base.baseH) / 2,
                Math.hypot(base.hitW, base.hitH) / 2 +
                Math.hypot(
                    base.hitOffset.x - base.baseOffset.x,
                    base.hitOffset.y - base.baseOffset.y
                )
            );
        }

        this.root = this.#build(items.slice(), 0);
    }

    #build(items, depth) {
        if (!items.length) return null;

        const axis = depth % 2 === 0 ? "x" : "y";

        items.sort((a, b) =>
            a.position[axis] - b.position[axis]
        );

        const mid = Math.floor(items.length / 2);

        return {
            item: items[mid],
            axis,
            left: this.#build(items.slice(0, mid), depth + 1),
            right: this.#build(items.slice(mid + 1), depth + 1)
        };
    }

    query(position, radius, hittable = false) {
        const range = radius + this.maxRadius;
        const result = [];

        this.#query(
            this.root,
            position.x - range,
            position.y - range,
            position.x + range,
            position.y + range,
            hittable,
            result
        );

        return result;
    }

    #query(node, minX, minY, maxX, maxY, hittable, result) {
        if (!node) return;

        const { item, axis, left, right } = node;
        const bounds = getSpatialBounds(item, hittable);

        if (
            item.baseSize[hittable ? "hittable" : "collides"] &&
            bounds.maxX >= minX && bounds.minX <= maxX &&
            bounds.maxY >= minY && bounds.minY <= maxY
        ) {
            result.push(item);
        }

        const split = item.position[axis];
        const min = axis === "x" ? minX : minY;
        const max = axis === "x" ? maxX : maxY;

        if (min <= split)
            this.#query(left, minX, minY, maxX, maxY, hittable, result);

        if (max >= split)
            this.#query(right, minX, minY, maxX, maxY, hittable, result);
    }
}

class SpatialHashGrid {
    constructor(cellSize = 128) {
        this.cellSize = cellSize;
        this.cells = new Map();
        this.maxRadius = 0;
    }

    getKey(x, y) {
        return `${x},${y}`;
    }

    rebuild(items) {
        this.cells.clear();
        this.maxRadius = 0;

        for (const item of items) {
            if (!item.baseSize || item.dead)
                continue;

            const base = item.baseSize;

            if (!base.collides && !base.hittable)
                continue;

            this.maxRadius = Math.max(
                this.maxRadius,
                Math.hypot(base.baseW, base.baseH) / 2,
                Math.hypot(base.hitW, base.hitH) / 2 +
                Math.hypot(
                    base.hitOffset.x - base.baseOffset.x,
                    base.hitOffset.y - base.baseOffset.y
                )
            );

            // Insert into every cell occupied by the maximum bounds.
            const range = this.maxRadius;
            const minX = Math.floor((item.position.x - range) / this.cellSize);
            const maxX = Math.floor((item.position.x + range) / this.cellSize);
            const minY = Math.floor((item.position.y - range) / this.cellSize);
            const maxY = Math.floor((item.position.y + range) / this.cellSize);

            for (let x = minX; x <= maxX; x++) {
                for (let y = minY; y <= maxY; y++) {
                    const key = this.getKey(x, y);

                    if (!this.cells.has(key))
                        this.cells.set(key, []);

                    this.cells.get(key).push(item);
                }
            }
        }
    }

    insert(item, bounds) {
        const minX = Math.floor(bounds.left / this.cellSize);
        const maxX = Math.floor(bounds.right / this.cellSize);
        const minY = Math.floor(bounds.top / this.cellSize);
        const maxY = Math.floor(bounds.bottom / this.cellSize);

        for (let x = minX; x <= maxX; x++) {
            for (let y = minY; y <= maxY; y++) {
                const key = `${x},${y}`;

                if (!this.cells.has(key)) {
                    this.cells.set(key, []);
                }

                this.cells.get(key).push(item);
            }
        }
    }

    query(position, radius, hittable = false) {
        const minX = Math.floor((position.x - radius) / this.cellSize);
        const maxX = Math.floor((position.x + radius) / this.cellSize);
        const minY = Math.floor((position.y - radius) / this.cellSize);
        const maxY = Math.floor((position.y + radius) / this.cellSize);

        const result = new Set();
        const flag = hittable ? "hittable" : "collides";

        for (let x = minX; x <= maxX; x++) {
            for (let y = minY; y <= maxY; y++) {
                const cell = this.cells.get(this.getKey(x, y));

                if (!cell) continue;

                for (const item of cell) {
                    if (item.baseSize[flag] && !item.dead) {
                        result.add(item);
                    }
                }
            }
        }

        return [...result];
    }
}

function getSpatialBounds(item, hittable = false) {
    const base = item.baseSize;
    const left = item instanceof Troop && item.facingLeft;

    const w = (hittable ? base.hitW : base.baseW) / 2;
    const h = (hittable ? base.hitH : base.baseH) / 2;

    const ox = hittable
        ? base.hitOffset.x - base.baseOffset.x
        : 0;

    const oy = hittable
        ? base.hitOffset.y - base.baseOffset.y
        : 0;

    const offsetX = ox * (left ? -1 : 1);

    const cos = Math.cos(item.position.angle);
    const sin = Math.sin(item.position.angle);

    const cx = item.position.x + offsetX * cos - oy * sin;
    const cy = item.position.y + offsetX * sin + oy * cos;

    const extentX = Math.abs(w * cos) + Math.abs(h * sin);
    const extentY = Math.abs(w * sin) + Math.abs(h * cos);

    return {
        minX: cx - extentX,
        maxX: cx + extentX,
        minY: cy - extentY,
        maxY: cy + extentY
    };
}

function getSpatialRadius(item, hittable = false) {
    const bounds = getSpatialBounds(item, hittable);

    return Math.max(
        Math.abs(bounds.minX - item.position.x),
        Math.abs(bounds.maxX - item.position.x),
        Math.abs(bounds.minY - item.position.y),
        Math.abs(bounds.maxY - item.position.y)
    );
}