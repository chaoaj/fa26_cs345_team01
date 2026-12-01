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
        if (troop.velocity.x === 0 && troop.velocity.y === 0 && troop.velocity.angle === 0)
            continue;
        if (!troop.baseSize.collides)
            continue;
        for (const collider of mode.colliders) {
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

    const angleA = normalizeAngle(bAdd.angleTo(aAdd) - aAdd.angle);
    const angleB = normalizeAngle(aAdd.angleTo(bAdd) - bAdd.angle);
    const radiusA = a.base.getBaseDirectionalRadius(angleA);

    const compB = b.base ?? b;
    const radiusB = compB.getBaseDirectionalRadius(angleB) * (!(b instanceof MapObject) && a.squad === b.squad ? 0.75 : 1);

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
    // for (const contact of contacts)
    //     correctContact(contact);
}