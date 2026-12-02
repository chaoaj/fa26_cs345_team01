const abilities = {};

const AbilityType = Object.freeze({
    DIRECT: 0,  // One-time
    BUFF: 1,    // Strengthen for time
    DEBUFF: 2   // Weaken for time
});

const AbilityTeam = Object.freeze({
    OWN: 0,      // Target own team
    ENEMY: 1,    // Target enemy team
    NONE: 2      // Hit all teams/hit no teams
})

const AbilityTarget = Object.freeze({
    SQUAD: 0,   // One squad only
    AREA: 1,    // Area effect
    POINT: 2    // Summons only
})

/**
 * Defines an ability.
 */
class Ability {
    constructor(id, data) {
        this.id = id;
        this.name = data.name;
        this.visual = data.visual;
        this.icon = data.icon;
        this.faction = factions[data.faction];
        this.cooldown = data.cooldown ?? 0;
        this.activeCooldown = 0;
        this.cost = data.cost ?? 0;
        this.visualTime = data.visualTime ?? 1;

        this.type = data.type;
        this.team = data.team;
        this.target = data.target;
        const eb = [];
        function addEffect(at, type, value) {
            eb.push({
                type,
                value,
                length: at === AbilityType.DIRECT ? 0 : data.length
            })
        };

        switch (this.type) {
            case AbilityType.DIRECT:
                if ('dmg' in data)
                    addEffect(this.type, 'dmg', data.dmg);
                if ('heal' in data)
                    addEffect(this.type, 'heal', data.heal);
                if ('spawns' in data)
                    addEffect(this.type, 'spawns', squadBases[data.spawns]);
                break;

            case AbilityType.BUFF:
                if ('regen' in data)
                    addEffect(this.type, 'regen', data.regen);
                if ('speed' in data)
                    addEffect(this.type, 'speed', data.speed);
                if ('reload' in data)
                    addEffect(this.type, 'reload', data.reload);
                if ('toughen' in data)
                    addEffect(this.type, 'toughen', data.toughen);
                break;

            case AbilityType.DEBUFF:
                if ('slow' in data)
                    addEffect(this.type, 'slow', data.slow);
                if ('weaken' in data)
                    addEffect(this.type, 'weaken', data.weaken);
                if ('stun' in data)
                    addEffect(this.type, 'stun', data.stun);
                break;
        }

        this.effectBundle = eb;
        switch (this.target) {
            case AbilityTarget.SQUAD:
                break;
            case AbilityTarget.AREA:
                this.radius = data.radius ?? 64;
                this.radiusY = data.radiusY ?? data.radius ?? 32;
                break;
            case AbilityTarget.POINT:
                this.radius = data.radius ?? 32;
                this.radiusY = data.radiusY ?? data.radius ?? 32;
                break;
        }
        abilities[id] = this;
    }

    get canActivate() {
        return this.activeCooldown <= 0 && mode.currency >= this.cost;
    }

    get iconText() {
        let string = '';
        if (this.cost > 0) {
            string += this.cost;
            string += this.activeCooldown <= 0 ? '' : ` (${(Math.ceil(this.activeCooldown * 10) / 10).toFixed(1)}s)`;
        } else {
            string += this.activeCooldown <= 0 ? 'Ready' : `${(Math.ceil(this.activeCooldown * 10) / 10).toFixed(1)}s`;
        }
        return string;
    }

    /**
     * Tick
     * @param {number} dt delta time
     */
    tick(dt) {
        if (this.activeCooldown > 0)
            this.activeCooldown -= dt;
        if (this.activeCooldown < 0)
            this.activeCooldown = 0;
        if (this.show > 0) {
            push();
            translate(this.showCenter.x, this.showCenter.y);
            this.visual.draw(this.show, this.visualTime);
            pop();
            this.show -= dt;
        }
    }

    /**
     * Get potential targets from position
     * @param {Position} center place where ability is hovering
     * @returns {Troop[]}       targets
     */
    getTargets(center) {
        switch (this.target) {
            case AbilityTarget.SQUAD:
                let hovered = null;
                let maxDst = Infinity;
                for (const trp of mode.troops) {
                    if (this.team === AbilityTeam.OWN && !trp.team
                        || this.team === AbilityTeam.ENEMY && trp.team) {
                        continue;
                    }
                    const dst = trp.position.distanceTo(center);
                    const sizeBase = trp.getDirectionalRadius(center);
                    if (dst > sizeBase * 1.25) {
                        continue;
                    }
                    const cDst = dst - sizeBase;
                    if (cDst < maxDst) {
                        maxDst = cDst;
                        hovered = trp;
                    }
                    if (cDst < 0) {
                        break;
                    }
                }
                if (hovered) {
                    return hovered.squad.troops;
                }
                return [];
            case AbilityTarget.AREA:
                const results = [];
                for (const trp of mode.troops) {
                    if (this.team === AbilityTeam.OWN && !trp.team
                        || this.team === AbilityTeam.ENEMY && trp.team) {
                        continue;
                    }
                    const dst = trp.position.distanceTo(center) - (trp.getDirectionalRadius(center) / 2); // I want it to be more than just grazing them, needs to overlap a bit
                    if (dst > this.radius) {
                        continue;
                    }
                    results.push(trp);
                }
                return results;
            case AbilityTarget.POINT:
                return [];
        }
    }

    /**
     * Activate at location
     * @param {Position} center center
     */
    activate(center) {
        const targets = this.getTargets(center);
        const eb = this.effectBundle.filter(i => i.type !== 'spawns');
        for (const target of targets) {
            // Clones object entries so we can decrement time for them separately from this
            const effects = eb.map(item => ({ ...item }));
            target.statusEffects.push(...effects);
        }
        const seb = this.effectBundle.filter(i => i.type === 'spawns');
        if (seb.length > 0) {
            for (const spawn of seb) {
                new Squad(center.x, center.y, center.angle, spawn.value, true, mode);
            }
        }
        this.activeCooldown = this.cooldown;
        this.show = this.visualTime;
        this.showCenter = center;
        mode.currency -= this.cost;
    }
}