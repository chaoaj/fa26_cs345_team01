const progressNodes = {};
const trees = {};
const treeEntries = [];

const saveData = {
    abilityUnlocks: new Set(),
    squadUnlocks: new Set(),
    upgradeUnlocks: new Set(),
    factionUnlocks: new Set(),
    startingCurrency: {},
    blockedNodes: new Set()
};

class ProgressNode {
    constructor(id, data) {
        this.id = id;
        this.name = data.name;
        progressNodes[id] = this;
        if (!data.parentNode) {
            trees[id] = this;
            this.treeName = data.treeName;
            this.treeIcon = data.treeIcon;
            this.treeColor = data.treeColor;
            this.parentNode = null;
        } else {
            this.parentNode = data.parentNode;
        }
this.icon = typeof data.icon === 'string'
    ? PROGRESS_DEFS[data.icon]?.icon
    : data.icon;
        this.bgColor = data.bgColor ?? null;
        this.hvrColor = data.hvrColor ?? this.bgColor;
        this.effects = data.effects;
        this.unlocked = false;
        this.cost = data.cost ?? 1;
        this.children = []
    }

    get root() {
        let node = this;
        while (node.parentNode) {
            node = node.parentNode
        }
        return node;
    }

    get unlockable() {
        return !this.unlocked
            && (!this.parentNode
                || this.parentNode.unlocked)
            && this.root.victoryPoints >= this.cost
            && !saveData.blockedNodes.has(this.id);
    }

    get blocked() {
        let node = this;
        while (node) {
            if (saveData.blockedNodes.has(node.id))
                return true;
            node = node.parentNode;
        }
        return false;
    }

    get maxTreeCost() {
        const root = this.root;
        const nodes = Object.values(progressNodes)
            .filter(node => node.root === root);

        const blockedPairs = new Set();
        let total = nodes.reduce((sum, node) => sum + node.cost, 0);

        for (const node of nodes) {
            for (const effect of node.effects) {
                if (effect.type !== 'block') continue;

                const other = progressNodes[effect.value];
                if (!other || other.root !== root) continue;

                const pair = [node.id, other.id].sort().join('|');

                if (blockedPairs.has(pair)) continue;
                blockedPairs.add(pair);

                total -= Math.min(node.cost, other.cost);
            }
        }

        return total;
    }

    get effectStrings() {
        let result = [];
        for (const effect of this.effects) {
            if (effect.hidden)
                continue;
            switch (effect.type) {
                case 'unlockAbility':
                    result.push(['Unlock Ability', abilities[effect.value].name]);
                    break;
                case 'unlockSquad':
                    result.push(['Unlock Squad', squadBases[effect.value].name]);
                    break;
                case 'unlockUpgrade':
                    result.push(['Unlock Upgrade', upgrades[effect.value]?.name ?? 'N/A']);
                    break;
                case 'unlockFaction':
                    result.push(['Unlock Faction', factions[effect.value]?.name ?? 'N/A']);
                    break;
                case 'currency':
                    result.push([`${factions[effect.faction].name} Starting Currency`, effect.value]);
                    break;
                case 'buff':
                    let buffName = '';
                    let percent = false;
                    let round = true;
                    switch (effect.buffType) {
                        case 'armor':
                            buffName = 'Armor';
                            break;
                        case 'health':
                            buffName = 'Health';
                            break;
                        case 'speed':
                            buffName = 'Speed';
                            percent = true;
                            break;
                        case 'attackSpeed':
                            buffName = 'Attack Speed';
                            percent = true;
                            break;
                        case 'range':
                            buffName = 'Range';
                            percent = true;
                            break;
                        case 'ap':
                            buffName = 'Armor Piercing';
                            break;
                        case 'accuracy':
                            buffName = 'Accuracy';
                            break;
                        case 'regen':
                            round = false;
                            buffName = 'Regen';
                            break;
                    }
                    result.push([`${troopBases[effect.troop].name} ${buffName}`, `${effect.value > 0 ? '+' : ''}${round ? Math.round(effect.value * (percent ? 100 : 1)) : effect.value + '/s'}${percent ? '%' : ''}`]);
                    break;
                case 'squadCost':
                    const percentReduction = effect.percent ?? false;
                    result.push([`${squadBases[effect.squad].name} Cost`, `${effect.value > 0 ? '+' : ''}${Math.round(effect.value * (percentReduction ? 100 : 1))}${percentReduction ? '%' : ''}`]);
                    break;
                case 'abilityCost':
                    const percentRed = effect.percent ?? false;
                    result.push([`${abilities[effect.ability].name} Cost`, `${effect.value > 0 ? '+' : ''}${Math.round(effect.value * (percentRed ? 100 : 1))}${percentRed ? '%' : ''}`]);
                    break;
                case 'abilityCooldown':
                    const percentCd = effect.percent ?? false;
                    result.push([`${abilities[effect.ability].name} Cooldown`, `${effect.value > 0 ? '+' : ''}${Math.round(effect.value * (percentCd ? 100 : 1))}${percentCd ? '%' : 's'}`]);
                    break;
                case 'abilityIntensity':
                    const ab = abilities[effect.ability];
                    result.push([`${ab.name} Effectiveness`, `${effect.value > 0 ? '+' : ''}${Math.round(effect.value * 100)}%`]);
                    break;
                case 'weapon':
                    let wepString = '\n';
                    const troopBase = troopBases[effect.troop];
                    console.log(result);
                    if (!troopBase)
                        break;
                    const w = weaponBases[effect.value.weapon];
                    if (effect.index < 0 || effect.index >= troopBase.weapons.length) {
                        wepString += 'Gain Weapon';
                    } else {
                        wepString += `Replace ${troopBase.weapons[effect.index].weapon.name}`;
                    }
                    result.push([`${troopBases[effect.troop].name}${wepString}`, w.name]);
                    break;
                case 'block':
                    result.push(['Block Unlock', progressNodes[effect.value].name]);
                    break;
                case 'rename':
                    let db = null;
                    switch (effect.renameType) {
                        case 'troop':
                            db = troopBases;
                            break;
                        case 'squad':
                            db = squadBases;
                            break;
                        case 'ability':
                            db = abilities;
                            break;
                        case 'upgrade':
                            // db = troopBases;
                            break;
                    }
                    if (db) {
                        result.push([`Rename ${db[effect.id].name} to`, effect.value]);
                    }
                    break;
                default:
                    break;
            }
        }
        return result;
    }

    effectUnlock() {
        for (const effect of this.effects) {
            switch (effect.type) {
                case 'unlockAbility':
                    saveData.abilityUnlocks.add(effect.value)
                    break;
                case 'unlockSquad':
                    saveData.squadUnlocks.add(effect.value)
                    break;
                case 'unlockUpgrade':
                    saveData.upgradeUnlocks.add(effect.value)
                    break;
                case 'currency':
                    saveData.startingCurrency[effect.faction ?? 'imperial'] += effect.value;
                    break;
                case 'unlockFaction':
                    saveData.factionUnlocks.add(effect.value);
                    break;
                case 'buff':
                    const troop = troopBases[effect.troop];
                    if (!troop) break;
                    switch (effect.buffType) {
                        case 'armor':
                            troop.armor += effect.value;
                            break;
                        case 'health':
                            troop.health += effect.value;
                            break;
                        case 'speed':
                            troop.speed *= (1 + effect.value);
                            break;
                        case 'attackSpeed':
                            troop.reloadSpeed *= (1 + effect.value);
                            break;
                        case 'range':
                            troop.range *= (1 + effect.value);
                            break;
                        case 'ap':
                            troop.ap += effect.value;
                            break;
                        case 'accuracy':
                            troop.accuracy += effect.value;
                            break;
                        case 'regen':
                            troop.regen += effect.value;
                            break;
                    }
                    break;
                case 'squadCost':
                    const squadBase = squadBases[effect.squad];
                    const percent = effect.percent ?? false;
                    const val = percent ? effect.value * squadBase.cost : effect.value;
                    squadBase.cost += Math.round(val);
                    break;
                case 'abilityCost':
                    const ability = abilities[effect.ability];
                    const percentReduction = effect.percent ?? false;
                    const costVal = percentReduction ? effect.value * ability.cost : effect.value;
                    ability.cost += Math.round(costVal);
                    break;
                case 'abilityCooldown':
                    const abilityS = abilities[effect.ability];
                    const percentCooldownReduction = effect.percent ?? false;
                    const cooldownVal = percentCooldownReduction ? effect.value * abilityS.cooldown : effect.value;
                    abilityS.cooldown += Math.round(cooldownVal * 10) / 10;
                    break;
                case 'abilityIntensity':
                    const aI = abilities[effect.ability];
                    aI.intensity *= (1 + effect.value);
                    break;
                case 'rename':
                    let db = null;
                    switch (effect.renameType) {
                        case 'troop':
                            db = troopBases;
                            break;
                        case 'squad':
                            db = squadBases;
                            break;
                        case 'ability':
                            db = abilities;
                            break;
                        case 'upgrade':
                            // db = troopBases;
                            break;
                    }
                    if (db) {
                        db[effect.id].name = effect.value;
                    }
                    break;
                case 'weapon':
                    const troopBase = troopBases[effect.troop];
                    if (!troopBase)
                        break;
                    const w = effect.value;
                    const wep = {
                        weapon: weaponBases[w.weapon],
                        offset: w.offset,
                        startingAngle: w.startingAngle,
                        turnRange: w.turnRange
                    };
                    if (effect.index < 0 || effect.index >= troopBase.weapons.length) {
                        troopBase.weapons.push(wep);
                    } else {
                        troopBase.weapons[effect.index] = wep;
                    }
                    break;
                case 'block':
                    saveData.blockedNodes.add(effect.value)
                    break;
                default:
                    break;
            }
        }
        this.unlocked = true;
        console.log(saveData);
    }

    unlock() {
        if (this.unlocked || !this.unlockable)
            return;
        this.root.victoryPoints -= this.cost;
        this.effectUnlock();
    }
}

const PROGRESS_DEFS = {
    // IMPERIAL
    // lvl 0
    unlockImperial: {
        name: 'Unlock Imperial Faction',
        cost: 0,
        icon: new Visual(function (cols) {
            if (typeof buttonSprites !== 'undefined' && buttonSprites) {
                let gemDef = BUTTON_OBJECTS.imperialGem;
                imageMode(CENTER);
                if (gemDef) {
                    let drawH = 42;
                    let drawW = (gemDef.w / gemDef.h) * drawH; // scale to fit nicely in card slot
                    image(buttonSprites,
                        0, 0, drawW, drawH,
                        gemDef.x, gemDef.y, gemDef.w, gemDef.h);
                }
            }
        }),
        treeIcon: new Visual(function (cols) {
            if (typeof buttonSprites !== 'undefined' && buttonSprites) {
                let gemDef = BUTTON_OBJECTS.imperialGem;
                imageMode(CENTER);
                if (gemDef) {
                    let drawH = 48;
                    let drawW = (gemDef.w / gemDef.h) * drawH; // scale to fit nicely in card slot
                    image(buttonSprites,
                        0, 0, drawW, drawH,
                        gemDef.x, gemDef.y, gemDef.w, gemDef.h);
                }
            }
        }),
        treeColor: [155, 45, 45],
        treeName: 'Imperial',
        effects: [
            {
                type: 'unlockFaction',
                value: 'imperial'
            },
            {
                type: 'unlockSquad',
                value: 'basic_squad'
            },
            {
                type: 'unlockSquad',
                value: 'spear_squad'
            }
        ]
    },
    // lvl 1
    conscription: {
        name: 'Conscription',
        cost: 3,
        parentNode: 'unlockImperial',
        // bgColor: [80, 120, 70],
        // hvrColor: [120, 170, 100],
        icon: new Visual(function (cols) {
            const cut = TROOP_OBJECTS['knight'];
            let scaleFactor = 32 / cut.w;
            let destW = cut.w * scaleFactor;
            let destH = cut.h * scaleFactor;
            imageMode(CENTER);
            if (typeof troopSprites !== 'undefined' && troopSprites && troopSprites.width > 0) {
                image(troopSprites, -3.75, -8, destW, destH, cut.x, cut.y, cut.w, cut.h);
                image(troopSprites, 11.25, -6, destW, destH, cut.x, cut.y, cut.w, cut.h);
                image(troopSprites, -8.75, 2, destW, destH, cut.x, cut.y, cut.w, cut.h);
                image(troopSprites, 6.75, 4, destW, destH, cut.x, cut.y, cut.w, cut.h);
            }
        }),
        effects: [
            {
                type: 'unlockAbility',
                value: 'reinforce_squad'
            }
        ]
    },
    healArea: {
        name: 'Heal Area',
        cost: 3,
        parentNode: 'unlockImperial',
        // bgColor: [80, 120, 70],
        // hvrColor: [120, 170, 100],
        icon: new Visual(function (cols) {
            const cut = TROOP_OBJECTS['wand'];
            let scaleFactor = 60 / cut.w;
            let destW = cut.w * scaleFactor;
            let destH = cut.h * scaleFactor;
            imageMode(CENTER);
            if (typeof troopSprites !== 'undefined' && troopSprites && troopSprites.width > 0) {
                image(troopSprites, 0, 2, destW, destH, cut.x, cut.y, cut.w, cut.h);
            }
        }),
        effects: [
            {
                type: 'unlockAbility',
                value: 'heal_area'
            },
        ]
    },
    buffKnights: {
        name: 'Knightly Training',
        cost: 3,
        parentNode: 'unlockImperial',
        // bgColor: [80, 120, 70],
        // hvrColor: [120, 170, 100],
        icon: new Visual(function (cols) {
            const cut = TROOP_OBJECTS['knight'];
            let scaleFactor = 42 / cut.w;
            let destW = cut.w * scaleFactor;
            let destH = cut.h * scaleFactor;
            imageMode(CENTER);
            if (typeof troopSprites !== 'undefined' && troopSprites && troopSprites.width > 0) {
                image(troopSprites, 0, -2, destW, destH, cut.x, cut.y, cut.w, cut.h);
            }
        }),
        effects: [
            {
                type: 'buff',
                buffType: 'armor',
                troop: 'basic',
                value: 2
            }
        ]
    },
    unlockAxemen: {
        name: 'Axe Soldiers',
        cost: 3,
        parentNode: 'unlockImperial',
        // bgColor: [80, 120, 70],
        // hvrColor: [120, 170, 100],
        icon: new Visual(function (cols) {
            const cut = TROOP_OBJECTS['axeSoldier'];
            let scaleFactor = 38 / cut.w;
            let destW = cut.w * scaleFactor;
            let destH = cut.h * scaleFactor;
            imageMode(CENTER);
            if (typeof troopSprites !== 'undefined' && troopSprites && troopSprites.width > 0) {
                image(troopSprites, 0, -2, destW, destH, cut.x, cut.y, cut.w, cut.h);
            }
        }),
        effects: [
            {
                type: 'unlockSquad',
                value: 'imperial_axe'
            },
        ]
    },
    unlockCrossbowmen: {
        name: 'Crossbowmen',
        cost: 3,
        parentNode: 'unlockImperial',
        icon: new Visual(function (cols) {
            const cut = TROOP_OBJECTS['crossbowman'];
            let scaleFactor = 52 / cut.w;
            let destW = cut.w * scaleFactor;
            let destH = cut.h * scaleFactor;
            imageMode(CENTER);
            if (typeof troopSprites !== 'undefined' && troopSprites && troopSprites.width > 0) {
                image(troopSprites, 0, -4, destW, destH, cut.x, cut.y, cut.w, cut.h);
            }
        }),
        effects: [
            {
                type: 'unlockSquad',
                value: 'imperial_squad'
            },
        ]
    },
    // lvl 2
    veterans: {
        name: 'Veteran Soldiers',
        cost: 2,
        parentNode: 'conscription',
        // bgColor: [80, 120, 70],
        // hvrColor: [120, 170, 100],
        icon: new Visual(function (cols) {
			const cut = TROOP_OBJECTS.crossbow;
			const cut2 = TROOP_OBJECTS.spear;
            const scaleFactor = 56 / cut.w;
            const scaleFactor2 = 42 / cut2.h;
            const destW = cut.w * scaleFactor;
            const destH = cut.h * scaleFactor;
            const dest2W = cut2.w * scaleFactor2;
            const dest2H = cut2.h * scaleFactor2;
            imageMode(CENTER);
            rotate(-Math.PI / 4);
            if (typeof troopSprites !== 'undefined' && troopSprites && troopSprites.width > 0) {
                image(troopSprites, 0, -1, dest2W, dest2H, cut2.x, cut2.y, cut2.w, cut2.h);
            }
            if (typeof attackSprites !== 'undefined' && attackSprites && attackSprites.width > 0) {
                image(attackSprites, 8, -1, destW, destH, cut.x, cut.y, cut.w, cut.h);
            }
        }),
        effects: [
            {
                type: 'buff',
                buffType: 'health',
                troop: 'spearman',
                value: 3
            },
            {
                type: 'buff',
                buffType: 'health',
                troop: 'crossbowman',
                value: 3
            }
        ]
    },
    rations: {
        name: 'Rations',
        cost: 4,
        parentNode: 'healArea',
        // bgColor: [80, 120, 70],
        // hvrColor: [120, 170, 100],
        icon: new Visual(function (cols) {
            const cut = TROOP_OBJECTS['crossbowman'];
            let scaleFactor = 52 / cut.w;
            let destW = cut.w * scaleFactor;
            let destH = cut.h * scaleFactor;
            imageMode(CENTER);
            if (typeof troopSprites !== 'undefined' && troopSprites && troopSprites.width > 0) {
                image(troopSprites, 0, -4, destW, destH, cut.x, cut.y, cut.w, cut.h);
            }
        }),
        effects: [
            {
                type: 'squadCost',
                squad: 'basic_squad',
                value: -0.05,
                percent: true
            },
            {
                type: 'squadCost',
                squad: 'spear_squad',
                value: -0.05,
                percent: true
            },
            {
                type: 'squadCost',
                squad: 'imperial_squad',
                value: -0.05,
                percent: true
            },
            {
                type: 'squadCost',
                squad: 'imperial_axe',
                value: -0.05,
                percent: true
            }
        ]
    },
    heaterShields: {
        name: 'Heater Shields',
        cost: 3,
        parentNode: 'buffKnights',
        // bgColor: [80, 120, 70],
        // hvrColor: [120, 170, 100],
        icon: new Visual(function (cols) {
            const cut = BUTTON_OBJECTS.shieldEmblem;
            let scaleFactor = 24 / cut.w;
            let destW = cut.w * scaleFactor;
            let destH = cut.h * scaleFactor;
            imageMode(CENTER);
            if (typeof buttonSprites !== 'undefined' && buttonSprites && buttonSprites.width > 0) {
                image(buttonSprites, 0, 0, destW, destH, cut.x, cut.y, cut.w, cut.h);
            }
        }),
        effects: [
            {
                type: 'buff',
                buffType: 'armor',
                troop: 'basic',
                value: 1
            },
            {
                type: 'buff',
                buffType: 'armor',
                troop: 'spearman',
                value: 1
            }
        ]
    },
    heavyInfantry: {
        name: 'Heavy Infantry',
        cost: 2,
        parentNode: 'unlockAxemen',
        // bgColor: [80, 120, 70],
        // hvrColor: [120, 170, 100],
        icon: new Visual(function (cols) {
            const cut = TROOP_OBJECTS['axeSoldier'];
            let scaleFactor = 38 / cut.w;
            let destW = cut.w * scaleFactor;
            let destH = cut.h * scaleFactor;
            imageMode(CENTER);
            if (typeof troopSprites !== 'undefined' && troopSprites && troopSprites.width > 0) {
                image(troopSprites, 0, -2, destW, destH, cut.x, cut.y, cut.w, cut.h);
            }
        }),
        effects: [
            {
                type: 'buff',
                buffType: 'health',
                troop: 'basic',
                value: 3
            },
            {
                type: 'buff',
                buffType: 'health',
                troop: 'axeSoldier',
                value: 3
            }
        ]
    },
    bolts: {
        name: 'Improved Bolts',
        cost: 3,
        parentNode: 'unlockCrossbowmen',
        // bgColor: [80, 120, 70],
        // hvrColor: [120, 170, 100],
        icon: new Visual(function (cols) {
			const cut = TROOP_OBJECTS['bolt'];
            let scaleFactor = 42 / cut.w;
            let destW = cut.w * scaleFactor;
            let destH = cut.h * scaleFactor;
            imageMode(CENTER);
            if (typeof attackSprites !== 'undefined' && attackSprites && attackSprites.width > 0) {
                image(attackSprites, 0, -1, destW, destH, cut.x, cut.y, cut.w, cut.h);
            }
        }),
        effects: [
            {
                type: 'buff',
                buffType: 'ap',
                troop: 'crossbowman',
                value: 1
            }
        ]
    }, 
    // lvl 3
    drills: {
        name: 'Regular Drills',
        cost: 4,
        parentNode: 'veterans',
        // bgColor: [80, 120, 70],
        // hvrColor: [120, 170, 100],
        icon: new Visual(function (cols) {
			const cut = TROOP_OBJECTS.crossbow;
			const cut2 = TROOP_OBJECTS.spear;
            const scaleFactor = 56 / cut.w;
            const scaleFactor2 = 42 / cut2.h;
            const destW = cut.w * scaleFactor;
            const destH = cut.h * scaleFactor;
            const dest2W = cut2.w * scaleFactor2;
            const dest2H = cut2.h * scaleFactor2;
            imageMode(CENTER);
            rotate(-Math.PI / 4);
            if (typeof troopSprites !== 'undefined' && troopSprites && troopSprites.width > 0) {
                image(troopSprites, 0, -1, dest2W, dest2H, cut2.x, cut2.y, cut2.w, cut2.h);
            }
            if (typeof attackSprites !== 'undefined' && attackSprites && attackSprites.width > 0) {
                image(attackSprites, 8, -1, destW, destH, cut.x, cut.y, cut.w, cut.h);
            }
        }),
        effects: [
            {
                type: 'buff',
                buffType: 'attackSpeed',
                troop: 'crossbowman',
                value: 0.05
            },
            {
                type: 'buff',
                buffType: 'accuracy',
                troop: 'crossbowman',
                value: 5
            },
            {
                type: 'buff',
                buffType: 'attackSpeed',
                troop: 'spearman',
                value: 0.05
            }
        ]
    },
    salarium: {
        name: 'Salarium',
        cost: 2,
        parentNode: 'rations',
        // bgColor: [80, 120, 70],
        // hvrColor: [120, 170, 100],
        icon: new Visual(function (cols) {
            const cut = TROOP_OBJECTS['crossbowman'];
            let scaleFactor = 42 / cut.w;
            let destW = cut.w * scaleFactor;
            let destH = cut.h * scaleFactor;
            imageMode(CENTER);
            if (typeof troopSprites !== 'undefined' && troopSprites && troopSprites.width > 0) {
                image(troopSprites, 2.5, -9, destW, destH, cut.x, cut.y, cut.w, cut.h);
                image(troopSprites, -2, 1, destW, destH, cut.x, cut.y, cut.w, cut.h);
            }
        }),
        effects: [
            {
                type: 'currency',
                faction: 'imperial',
                value: 500
            }
        ]
    },
    shieldWall: {
        name: 'Shield Wall',
        cost: 4,
        parentNode: 'heaterShields',
        // bgColor: [80, 120, 70],
        // hvrColor: [120, 170, 100],
        icon: new Visual(function (cols) {
            const cut = BUTTON_OBJECTS.shieldEmblem;
            const scaleFactor = 24 / cut.w;
            const smallScaleFactor = 16 / cut.w;
            const destW = cut.w * scaleFactor;
            const destH = cut.h * scaleFactor;
            const sDestW = cut.w * smallScaleFactor;
            const sDestH = cut.h * smallScaleFactor;
            imageMode(CENTER);
            if (typeof buttonSprites !== 'undefined' && buttonSprites && buttonSprites.width > 0) {
                image(buttonSprites, -14, -1, sDestW, sDestH, cut.x, cut.y, cut.w, cut.h);
                image(buttonSprites, 14, -1, sDestW, sDestH, cut.x, cut.y, cut.w, cut.h);
                image(buttonSprites, 0, 0, destW, destH, cut.x, cut.y, cut.w, cut.h);
            }
        }),
        effects: [
            {
                type: 'buff',
                buffType: 'armor',
                troop: 'basic',
                value: 1
            },
            {
                type: 'buff',
                buffType: 'armor',
                troop: 'spearman',
                value: 1
            },
            {
                type: 'buff',
                buffType: 'speed',
                troop: 'spearman',
                value: -0.1
            },
            {
                type: 'buff',
                buffType: 'speed',
                troop: 'basic',
                value: -0.1
            }
        ]
    },
    plateArmor: {
        name: 'Plate Armor',
        cost: 4,
        parentNode: 'heavyInfantry',
        // bgColor: [80, 120, 70],
        // hvrColor: [120, 170, 100],
        icon: new Visual(function (cols) {
            const cut = TROOP_OBJECTS['axeSoldier'];
            let scaleFactor = 38 / cut.w;
            let destW = cut.w * scaleFactor;
            let destH = cut.h * scaleFactor;
            imageMode(CENTER);
            if (typeof troopSprites !== 'undefined' && troopSprites && troopSprites.width > 0) {
                image(troopSprites, 0, -2, destW, destH, cut.x, cut.y, cut.w, cut.h);
            }
        }),
        effects: [
            {
                type: 'buff',
                buffType: 'health',
                troop: 'axeSoldier',
                value: 5
            },
            {
                type: 'buff',
                buffType: 'armor',
                troop: 'axeSoldier',
                value: 1
            },
            {
                type: 'buff',
                buffType: 'speed',
                troop: 'axeSoldier',
                value: -0.1
            }
        ]
    },
    volley: {
        name: 'Volley Fire',
        cost: 4,
        parentNode: 'bolts',
        icon: new Visual(function (cols) {
			const cut = TROOP_OBJECTS['arrow'];
            let scaleFactor = 21 / cut.w;
            let destW = cut.w * scaleFactor;
            let destH = cut.h * scaleFactor;
            imageMode(CENTER);
            rotate(3 * Math.PI / 4);
            if (typeof attackSprites !== 'undefined' && attackSprites && attackSprites.width > 0) {
                image(attackSprites, -8, 6, destW, destH, cut.x, cut.y, cut.w, cut.h);
                image(attackSprites, 4, -6, destW, destH, cut.x, cut.y, cut.w, cut.h);
                image(attackSprites, 7, 9, destW, destH, cut.x, cut.y, cut.w, cut.h);
                image(attackSprites, -5, -8, destW, destH, cut.x, cut.y, cut.w, cut.h);
                image(attackSprites, 0, 1, destW, destH, cut.x, cut.y, cut.w, cut.h);
            }
        }),
        effects: [
            {
                type: 'unlockAbility',
                value: 'volley'
            },
            {
                type: 'buff',
                buffType: 'range',
                troop: 'crossbowman',
                value: 0.1
            },
        ]
    },
    // lvl 4
    ncos: {
        name: 'NCOs',
        cost: 5,
        parentNode: 'drills',
        // bgColor: [80, 120, 70],
        // hvrColor: [120, 170, 100],
        icon: new Visual(function (cols) {
			const cut = TROOP_OBJECTS.crossbow;
			const cut2 = TROOP_OBJECTS.sword;
            const scaleFactor = 56 / cut.w;
            const scaleFactor2 = 48 / cut2.w;
            const destW = cut.w * scaleFactor;
            const destH = cut.h * scaleFactor;
            const dest2W = cut2.w * scaleFactor2;
            const dest2H = cut2.h * scaleFactor2;
            imageMode(CENTER);
            rotate(-Math.PI / 4);
            if (typeof attackSprites !== 'undefined' && attackSprites && attackSprites.width > 0) {
                image(attackSprites, 8, -1, destW, destH, cut.x, cut.y, cut.w, cut.h);
            }
            rotate(-Math.PI / 4);
            if (typeof troopSprites !== 'undefined' && troopSprites && troopSprites.width > 0) {
                image(troopSprites, 0, -1, dest2W, dest2H, cut2.x, cut2.y, cut2.w, cut2.h);
            }

        }),
        effects: [
            {
                type: 'buff',
                buffType: 'armor',
                troop: 'basic',
                value: 1
            },
            {
                type: 'buff',
                buffType: 'armor',
                troop: 'spearman',
                value: 1
            },
            {
                type: 'buff',
                buffType: 'health',
                troop: 'spearman',
                value: 3
            },
            {
                type: 'buff',
                buffType: 'armor',
                troop: 'crossbowman',
                value: 1
            },
            {
                type: 'buff',
                buffType: 'health',
                troop: 'crossbowman',
                value: 2
            }
        ]
    },
    logistics: {
        name: 'Standing Army',
        cost: 5,
        parentNode: 'salarium',
        // bgColor: [80, 120, 70],
        // hvrColor: [120, 170, 100],
        icon: new Visual(function (cols) {
            const cut = TROOP_OBJECTS['crossbowman'];
            let scaleFactor = 42 / cut.w;
            let destW = cut.w * scaleFactor;
            let destH = cut.h * scaleFactor;
            imageMode(CENTER);
            if (typeof troopSprites !== 'undefined' && troopSprites && troopSprites.width > 0) {
                image(troopSprites, -5.5, -9, destW, destH, cut.x, cut.y, cut.w, cut.h);
                image(troopSprites, 9.5, -7, destW, destH, cut.x, cut.y, cut.w, cut.h);
                image(troopSprites, -9.5, 1, destW, destH, cut.x, cut.y, cut.w, cut.h);
                image(troopSprites, 5, 3, destW, destH, cut.x, cut.y, cut.w, cut.h);
            }
        }),
        effects: [
            {
                type: 'squadCost',
                squad: 'basic_squad',
                value: -0.05,
                percent: true
            },
            {
                type: 'squadCost',
                squad: 'spear_squad',
                value: -0.1,
                percent: true
            },
            {
                type: 'squadCost',
                squad: 'imperial_squad',
                value: -0.1,
                percent: true
            },
            {
                type: 'squadCost',
                squad: 'imperial_axe',
                value: -0.05,
                percent: true
            },
            {
                type: 'abilityCost',
                ability: 'heal_area',
                value: -0.05,
                percent: true
            },
            {
                type: 'abilityCost',
                ability: 'reinforce_squad',
                value: -0.05,
                percent: true
            },
            {
                type: 'abilityCost',
                ability: 'volley',
                value: -0.05,
                percent: true
            }
        ]
    },
    squires: {
        name: 'Squires',
        cost: 5,
        parentNode: 'shieldWall',
        // bgColor: [80, 120, 70],
        // hvrColor: [120, 170, 100],
        icon: new Visual(function (cols) {
            const cut = TROOP_OBJECTS['knight'];
			const cut2 = TROOP_OBJECTS.sword;
            let scaleFactor = 42 / cut.w;
            let destW = cut.w * scaleFactor;
            let destH = cut.h * scaleFactor;
            imageMode(CENTER);
            if (typeof troopSprites !== 'undefined' && troopSprites && troopSprites.width > 0) {
                image(troopSprites, 0, -2, destW, destH, cut.x, cut.y, cut.w, cut.h);
                rotate(-Math.PI / 2)
                image(troopSprites, 2, -2, destW, destH, cut2.x, cut2.y, cut2.w, cut2.h);
            }
        }),
        effects: [
            {
                type: 'buff',
                buffType: 'armor',
                troop: 'basic',
                value: 3
            },
            {
                type: 'buff',
                buffType: 'ap',
                troop: 'basic',
                value: 1
            },
            {
                type: 'buff',
                buffType: 'speed',
                troop: 'basic',
                value: 0.05
            }
        ]
    },
    greatWeapons: {
        name: 'Great Weapons',
        cost: 5,
        parentNode: 'plateArmor',
        // bgColor: [80, 120, 70],
        // hvrColor: [120, 170, 100],
        icon: new Visual(function (cols) {
            noStroke();
            for (let i = 0; i < 5; i++) {
                fill(255, 215, 0, 25 - i * 4);
                circle(0, 0, 9 * i);
            }
            const cut = TROOP_OBJECTS['axe'];
			const cut2 = TROOP_OBJECTS.sword;
            const scaleFactor = 28 / cut.w;
            const scaleFactor2 = 28 / cut.w;
            const destW = cut.w * scaleFactor;
            const destH = cut.h * scaleFactor;
            const dest2W = cut2.w * scaleFactor2;
            const dest2H = cut2.h * scaleFactor2;
            imageMode(CENTER);
            if (typeof troopSprites !== 'undefined' && troopSprites && troopSprites.width > 0) {
                rotate(-Math.PI / 2);
                image(troopSprites, 2, -2, dest2W, dest2H, cut2.x, cut2.y, cut2.w, cut2.h);
                rotate(Math.PI / 2);
                image(troopSprites, 2, -2, destW, destH, cut.x, cut.y, cut.w, cut.h);
            }
        }),
        effects: [
            {
                type: 'weapon',
                index: 0,
                troop: 'axeSoldier',
                value: {
                    weapon: 'battleaxe',
                    offset: new Position(25, -5),
                    startingAngle: 0,
                    turnRange: [-Math.PI, Math.PI]
                }
            },
            {
                type: 'weapon',
                index: 0,
                troop: 'basic',
                value: {
                    weapon: 'longsword',
                    offset: new Position(26, 1),
                    startingAngle: 0,
                    turnRange: [-Math.PI, Math.PI]
                }
            },
        ]
    },
    repeatingCrossbows: {
        name: 'Repeating Crossbows',
        cost: 4,
        parentNode: 'volley',
        icon: new Visual(function (cols) {
			const cut = TROOP_OBJECTS['bolt'];
            let scaleFactor = 21 / cut.w;
            let destW = cut.w * scaleFactor;
            let destH = cut.h * scaleFactor;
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
        effects: [
            {
                type: 'abilityIntensity',
                ability: 'volley',
                value: 0.25
            },
            {
                type: 'buff',
                buffType: 'attackSpeed',
                troop: 'crossbowman',
                value: 1.25
            },
            {
                type: 'buff',
                buffType: 'range',
                troop: 'crossbowman',
                value: -0.25
            },
            {
                type: 'buff',
                buffType: 'ap',
                troop: 'crossbowman',
                value: -1
            },
        ]
    },
    // lvl 5
    imperialArsenal: {
        name: 'Imperial Arsenal',
        cost: 5,
        parentNode: 'logistics',
        icon: new Visual(function (cols) {
            const cut = BUTTON_OBJECTS.shieldEmblem;
            const scaleFactor = 24 / cut.w;
            const destW = cut.w * scaleFactor;
            const destH = cut.h * scaleFactor;
            imageMode(CENTER);
            if (typeof buttonSprites !== 'undefined' && buttonSprites && buttonSprites.width > 0) {
                image(buttonSprites, 0, 0, destW, destH, cut.x, cut.y, cut.w, cut.h);
            }

			const cutA = TROOP_OBJECTS.crossbow;
			const cutA2 = TROOP_OBJECTS.spear;
            const scaleFactorA = 42 / cutA.w;
            const scaleFactorA2 = 36 / cutA2.h;
            const destAW = cutA.w * scaleFactorA;
            const destAH = cutA.h * scaleFactorA;
            const dest2W = cutA2.w * scaleFactorA2;
            const dest2H = cutA2.h * scaleFactorA2;
            imageMode(CENTER);
            if (typeof troopSprites !== 'undefined' && troopSprites && troopSprites.width > 0) {
                image(troopSprites, 8, -1, dest2W, dest2H, cutA2.x, cutA2.y, cutA2.w, cutA2.h);
            }
            rotate(-Math.PI / 2)
            if (typeof attackSprites !== 'undefined' && attackSprites && attackSprites.width > 0) {
                image(attackSprites, 4, -8, destAW, destAH, cutA.x, cutA.y, cutA.w, cutA.h);
            }
        }),
        effects: [
            {
                type: 'abilityIntensity',
                ability: 'heal_area',
                value: 0.428
            },
            {
                type: 'abilityCost',
                ability: 'heal_area',
                value: -0.25,
                percent: true
            },
            {
                type: 'abilityCost',
                ability: 'reinforce_squad',
                value: -0.5,
                percent: true
            },
            {
                type: 'abilityCooldown',
                ability: 'reinforce_squad',
                value: -0.2,
                percent: true
            },
            {
                type: 'abilityCost',
                ability: 'volley',
                value: -0.25,
                percent: true
            },
            {
                type: 'abilityCooldown',
                ability: 'volley',
                value: -0.2,
                percent: true
            }
        ]
    },

    // SPIRITBOUND
    // lvl 0
    unlockSpiritbound: {
        name: 'Unlock Spiritbound Faction',
        cost: 0,
        icon: new Visual(function (cols) {
            if (typeof buttonSprites !== 'undefined' && buttonSprites) {
                let gemDef = BUTTON_OBJECTS.spiritGem;
                imageMode(CENTER);
                if (gemDef) {
                    let drawH = 42;
                    let drawW = (gemDef.w / gemDef.h) * drawH; // scale to fit nicely in card slot
                    image(buttonSprites,
                        0, 0, drawW, drawH,
                        gemDef.x, gemDef.y, gemDef.w, gemDef.h);
                }
            }
        }),
        treeIcon: new Visual(function (cols) {
            if (typeof buttonSprites !== 'undefined' && buttonSprites) {
                let gemDef = BUTTON_OBJECTS.spiritGem;
                imageMode(CENTER);
                if (gemDef) {
                    let drawH = 48;
                    let drawW = (gemDef.w / gemDef.h) * drawH; // scale to fit nicely in card slot
                    image(buttonSprites,
                        0, 0, drawW, drawH,
                        gemDef.x, gemDef.y, gemDef.w, gemDef.h);
                }
            }
        }),
        treeColor: [45, 125, 85],
        treeName: 'Spiritbound',
        effects: [
            {
                type: 'unlockFaction',
                value: 'spiritbound'
            },
            {
                type: 'unlockSquad',
                value: 'elf_squad'
            },
            {
                type: 'unlockSquad',
                value: 'elf_sword_squad'
            }
        ]
    },
    // lvl 1
    // woodlandTraining: {
    //     name: 'Woodland Training',
    //     cost: 1,
    //     parentNode: 'unlockSpiritbound',
    //     // bgColor: [80, 120, 70],
    //     // hvrColor: [120, 170, 100],
    //     icon: new Visual(function (cols) {
    //         const cut = TROOP_OBJECTS['elf'];
    //         let scaleFactor = 42 / cut.w;
    //         let destW = cut.w * scaleFactor;
    //         let destH = cut.h * scaleFactor;
    //         imageMode(CENTER);
    //         if (typeof troopSprites !== 'undefined' && troopSprites && troopSprites.width > 0) {
    //             image(troopSprites, 0, -2, destW, destH, cut.x, cut.y, cut.w, cut.h);
    //         }
    //     }),
    //     effects: [
    //         {
    //             type: 'buff',
    //             buffType: 'speed',
    //             troop: 'elf',
    //             value: 0.05
    //         },
    //         {
    //             type: 'buff',
    //             buffType: 'speed',
    //             troop: 'elf_swordsman',
    //             value: 0.05
    //         }
    //     ]
    // },
    keenEyes: {
        name: 'Keen Eyes',
        cost: 3,
        parentNode: 'unlockSpiritbound',
        // bgColor: [80, 120, 70],
        // hvrColor: [120, 170, 100],
        icon: new Visual(function (cols) {
            const cut = TROOP_OBJECTS['bow'];
            let scaleFactor = 52 / cut.w;
            let destW = cut.w * scaleFactor;
            let destH = cut.h * scaleFactor;
            imageMode(CENTER);
            if (typeof troopSprites !== 'undefined' && troopSprites && troopSprites.width > 0) {
                image(troopSprites, 0, 0, destW, destH, cut.x, cut.y, cut.w, cut.h);
            }
        }),
        effects: [
            {
                type: 'buff',
                buffType: 'range',
                troop: 'elf',
                value: 0.25
            },
            {
                type: 'buff',
                buffType: 'accuracy',
                troop: 'elf',
                value: 5
            }
        ]
    },
    naturalResilience: {
        name: 'Resilience',
        cost: 2,
        parentNode: 'unlockSpiritbound',
        // bgColor: [80, 120, 70],
        // hvrColor: [120, 170, 100],
        icon: new Visual(function (cols) {
            const cut = TROOP_OBJECTS['elf'];
            let scaleFactor = 42 / cut.w;
            let destW = cut.w * scaleFactor;
            let destH = cut.h * scaleFactor;
            imageMode(CENTER);
            if (typeof troopSprites !== 'undefined' && troopSprites && troopSprites.width > 0) {
                image(troopSprites, 0, -2, destW, destH, cut.x, cut.y, cut.w, cut.h);
            }
        }),
        effects: [
            {
                type: 'buff',
                buffType: 'health',
                troop: 'elf',
                value: 3
            },
            {
                type: 'buff',
                buffType: 'health',
                troop: 'elf_swordsman',
                value: 3
            }
        ]
    },
    unlockWizard: {
        name: 'Wizards',
        cost: 3,
        parentNode: 'unlockSpiritbound',
        // bgColor: [80, 120, 70],
        // hvrColor: [120, 170, 100],
        icon: new Visual(function (cols) {
            const cut = TROOP_OBJECTS['wizard'];
            let scaleFactor = 42 / cut.w;
            let destW = cut.w * scaleFactor;
            let destH = cut.h * scaleFactor;
            imageMode(CENTER);
            if (typeof troopSprites !== 'undefined' && troopSprites && troopSprites.width > 0) {
                image(troopSprites, 0, -2, destW, destH, cut.x, cut.y, cut.w, cut.h);
            }
        }),
        effects: [
            {
                type: 'unlockSquad',
                value: 'wizard_squad'
            },
        ]
    },
    // lvl 2
    // forestRunners: {
    //     name: 'Forest Runners',
    //     cost: 1,
    //     parentNode: 'woodlandTraining',
    //     // bgColor: [80, 120, 70],
    //     // hvrColor: [120, 170, 100],
    //     icon: new Visual(function (cols) {
    //         const cut = TROOP_OBJECTS['elf'];
    //         let scaleFactor = 42 / cut.w;
    //         let destW = cut.w * scaleFactor;
    //         let destH = cut.h * scaleFactor;
    //         imageMode(CENTER);
    //         if (typeof troopSprites !== 'undefined' && troopSprites && troopSprites.width > 0) {
    //             image(troopSprites, 0, -2, destW, destH, cut.x, cut.y, cut.w, cut.h);
    //         }
    //     }),
    //     effects: [
    //         {
    //             type: 'buff',
    //             buffType: 'speed',
    //             troop: 'elf',
    //             value: 0.1
    //         },
    //         {
    //             type: 'buff',
    //             buffType: 'speed',
    //             troop: 'elf_swordsman',
    //             value: 0.1
    //         }
    //     ]
    // },
    yewWeapons: {
        name: 'Yew Weapons',
        cost: 4,
        parentNode: 'keenEyes',
        // bgColor: [80, 120, 70],
        // hvrColor: [120, 170, 100],
        icon: new Visual(function (cols) {
            const cut = TROOP_OBJECTS.bow;
            const cut2 = TROOP_OBJECTS.sword;
            const scaleFactor = 52 / cut.w;
            const scaleFactor2 = 56 / cut.w;
            const destW = cut.w * scaleFactor;
            const destH = cut.h * scaleFactor;
            imageMode(CENTER);
            if (typeof troopSprites !== 'undefined' && troopSprites && troopSprites.width > 0) {
                rotate(-Math.PI / 4);
                image(troopSprites, 2, -2, cut2.w * scaleFactor2, cut2.h * scaleFactor2, cut.x, cut.y, cut.w, cut.h);
                rotate(Math.PI / 4);
                image(troopSprites, 0, 0, destW, destH, cut2.x, cut2.y, cut2.w, cut2.h);
            }
        }),
        effects: [
            {
                type: 'buff',
                buffType: 'ap',
                troop: 'elf',
                value: 1
            },
            {
                type: 'buff',
                buffType: 'accuracy',
                troop: 'elf',
                value: 5
            },
            {
                type: 'buff',
                buffType: 'ap',
                troop: 'elf_swordsman',
                value: 1
            }
        ]
    },
    woodlandCamouflage: {
        name: 'Woodland Camouflage',
        cost: 3,
        parentNode: 'naturalResilience',
        // bgColor: [80, 120, 70],
        // hvrColor: [120, 170, 100],
        icon: new Visual(function (cols) {
            const cut = TROOP_OBJECTS['elf'];
            let scaleFactor = 42 / cut.w;
            let destW = cut.w * scaleFactor;
            let destH = cut.h * scaleFactor;
            imageMode(CENTER);
            tint(255, 196);
            if (typeof troopSprites !== 'undefined' && troopSprites && troopSprites.width > 0) {
                image(troopSprites, 0, -2, destW, destH, cut.x, cut.y, cut.w, cut.h);
            }
        }),
        effects: [
            {
                type: 'buff',
                buffType: 'armor',
                troop: 'elf',
                value: 1
            },
            {
                type: 'buff',
                buffType: 'armor',
                troop: 'elf_swordsman',
                value: 1
            }
        ]
    },
    arcaneStudies: {
        name: 'Arcane Studies',
        cost: 4,
        parentNode: 'unlockWizard',
        // bgColor: [80, 120, 70],
        // hvrColor: [120, 170, 100],
        icon: new Visual(function (cols) {
            const cut = TROOP_OBJECTS['wand'];
            let scaleFactor = 60 / cut.w;
            let destW = cut.w * scaleFactor;
            let destH = cut.h * scaleFactor;
            imageMode(CENTER);
            if (typeof troopSprites !== 'undefined' && troopSprites && troopSprites.width > 0) {
                image(troopSprites, 0, 2, destW, destH, cut.x, cut.y, cut.w, cut.h);
            }
        }),
        effects: [
            {
                type: 'unlockAbility',
                value: 'buff_squad'
            },
            {
                type: 'buff',
                buffType: 'range',
                troop: 'wizard',
                value: 0.05
            }
        ]
    },
    unlockDragon: {
        name: 'Dragon',
        cost: 4,
        parentNode: 'unlockWizard',
        // bgColor: [80, 120, 70],
        // hvrColor: [120, 170, 100],
        icon: new Visual(function (cols) {
            const cut = TROOP_OBJECTS['dragon'];
            let scaleFactor = 42 / cut.w;
            let destW = cut.w * scaleFactor;
            let destH = cut.h * scaleFactor;
            imageMode(CENTER);
            if (typeof troopSprites !== 'undefined' && troopSprites && troopSprites.width > 0) {
                image(troopSprites, 2, 0, destW, destH, cut.x, cut.y, cut.w, cut.h);
            }
        }),
        effects: [
            {
                type: 'unlockSquad',
                value: 'dragon_squad'
            },
        ]
    },
    // lvl 3
    enchantedArrows: {
        name: 'Enchanted Arrows',
        cost: 5,
        parentNode: 'yewWeapons',
        // bgColor: [80, 120, 70],
        // hvrColor: [120, 170, 100],
        icon: new Visual(function (cols) {
            noStroke();
            for (let i = 0; i < 5; i++) {
                fill(62, 139, 170, 35 - i * 4);
                circle(8.5, 1, 5 * i);
            }
			const cut = TROOP_OBJECTS.arrow;
            let scaleFactor = 36 / cut.w;
            let destW = cut.w * scaleFactor;
            let destH = cut.h * scaleFactor;
            imageMode(CENTER);
            if (typeof attackSprites !== 'undefined' && attackSprites && attackSprites.width > 0) {
                image(attackSprites, 0, -1, destW, destH, cut.x, cut.y, cut.w, cut.h);
            }
        }),
        effects: [
            {
                type: 'buff',
                buffType: 'range',
                troop: 'elf',
                value: 0.1
            },
            {
                type: 'buff',
                buffType: 'accuracy',
                troop: 'elf',
                value: 5
            },
            {
                type: 'buff',
                buffType: 'ap',
                troop: 'elf',
                value: 1
            },
            {
                type: 'buff',
                buffType: 'attackSpeed',
                troop: 'elf',
                value: 0.05
            },
        ]
    },
    scaleArmor: {
        name: 'Scale Armor',
        cost: 3,
        parentNode: 'woodlandCamouflage',
        // bgColor: [80, 120, 70],
        // hvrColor: [120, 170, 100],
        icon: new Visual(function (cols) {
            const cut = TROOP_OBJECTS['elf'];
            let scaleFactor = 42 / cut.w;
            let destW = cut.w * scaleFactor;
            let destH = cut.h * scaleFactor;
            imageMode(CENTER);
            if (typeof troopSprites !== 'undefined' && troopSprites && troopSprites.width > 0) {
                image(troopSprites, 0, -2, destW, destH, cut.x, cut.y, cut.w, cut.h);
            }
        }),
        effects: [
            {
                type: 'buff',
                buffType: 'armor',
                troop: 'elf_swordsman',
                value: 1
            },
            {
                type: 'buff',
                buffType: 'health',
                troop: 'elf_swordsman',
                value: 4
            }
        ]
    },
    spiritualFocus: {
        name: 'Spiritual Focus',
        cost: 3,
        parentNode: 'arcaneStudies',
        // bgColor: [80, 120, 70],
        // hvrColor: [120, 170, 100],
        icon: new Visual(function (cols) {
            noStroke();
            for (let i = 0; i < 5; i++) {
                fill(62, 139, 170, 35 - i * 4);
                circle(0, -9, 5 * i);
            }
            const cut = TROOP_OBJECTS['wand'];
            let scaleFactor = 60 / cut.w;
            let destW = cut.w * scaleFactor;
            let destH = cut.h * scaleFactor;
            imageMode(CENTER);
            if (typeof troopSprites !== 'undefined' && troopSprites && troopSprites.width > 0) {
                image(troopSprites, 0, 2, destW, destH, cut.x, cut.y, cut.w, cut.h);
            }
        }),
        effects: [
            {
                type: 'buff',
                buffType: 'range',
                troop: 'wizard',
                value: 0.05
            },
            {
                type: 'buff',
                buffType: 'attackSpeed',
                troop: 'wizard',
                value: 0.05
            }
        ]
    },
    supportMagic: {
        name: 'Support Magic',
        cost: 2,
        parentNode: 'arcaneStudies',
        // bgColor: [80, 120, 70],
        // hvrColor: [120, 170, 100],
        icon: new Visual(function (cols) {
            noStroke();
            for (let i = 0; i < 5; i++) {
                fill(117, 159, 43, 35 - i * 4);
                circle(0, -9, 5 * i);
            }
            const cut = TROOP_OBJECTS['wand'];
            let scaleFactor = 60 / cut.w;
            let destW = cut.w * scaleFactor;
            let destH = cut.h * scaleFactor;
            imageMode(CENTER);
            if (typeof troopSprites !== 'undefined' && troopSprites && troopSprites.width > 0) {
                image(troopSprites, 0, 2, destW, destH, cut.x, cut.y, cut.w, cut.h);
            }
        }),
        effects: [
            {
                type: 'currency',
                faction: 'spiritbound',
                value: 500
            }
        ]
    },
    ironScales: {
        name: 'Iron Scales',
        cost: 3,
        parentNode: 'unlockDragon',
        // bgColor: [80, 120, 70],
        // hvrColor: [120, 170, 100],
        icon: new Visual(function (cols) {
            const cut = TROOP_OBJECTS['dragon'];
            let scaleFactor = 42 / cut.w;
            let destW = cut.w * scaleFactor;
            let destH = cut.h * scaleFactor;
            imageMode(CENTER);
            if (typeof troopSprites !== 'undefined' && troopSprites && troopSprites.width > 0) {
                image(troopSprites, 2, 0, destW, destH, cut.x, cut.y, cut.w, cut.h);
            }
        }),
        effects: [
            {
                type: 'buff',
                buffType: 'armor',
                troop: 'dragon',
                value: 2
            }
        ]
    },
    // lvl 4
    masterSkirmishers: {
        name: 'Master Skirmishers',
        cost: 4,
        parentNode: 'enchantedArrows',
        // bgColor: [80, 120, 70],
        // hvrColor: [120, 170, 100],
        icon: new Visual(function (cols) {
            const cut = TROOP_OBJECTS['bow'];
            let scaleFactor = 52 / cut.w;
            let destW = cut.w * scaleFactor;
            let destH = cut.h * scaleFactor;
            imageMode(CENTER);
            if (typeof troopSprites !== 'undefined' && troopSprites && troopSprites.width > 0) {
                image(troopSprites, 0, 0, destW, destH, cut.x, cut.y, cut.w, cut.h);
            }
        }),
        effects: [
            {
                type: 'buff',
                buffType: 'attackSpeed',
                troop: 'elf',
                value: 0.25
            },
            {
                type: 'buff',
                buffType: 'speed',
                troop: 'elf',
                value: 0.15
            },
        ]
    },
    masterSwordsmen: {
        name: 'Master Swordsmen',
        cost: 4,
        parentNode: 'scaleArmor',
        // bgColor: [80, 120, 70],
        // hvrColor: [120, 170, 100],
        icon: new Visual(function (cols) {
            const cut = TROOP_OBJECTS.sword;
            const scaleFactor = 52 / cut.w;
            const destW = cut.w * scaleFactor;
            const destH = cut.h * scaleFactor;
            imageMode(CENTER);
            if (typeof troopSprites !== 'undefined' && troopSprites && troopSprites.width > 0) {
                image(troopSprites, 0, 0, destW, destH, cut.x, cut.y, cut.w, cut.h);
                scale(-1, 1);
                image(troopSprites, 0, 0, destW, destH, cut.x, cut.y, cut.w, cut.h);
            }
        }),
        effects: [
            {
                type: 'weapon',
                index: -1,
                troop: 'elf_swordsman',
                value: {
                    weapon: 'sword',
				    offset: new Position(10, 6),
                    startingAngle: 0,
                    turnRange: [-Math.PI, Math.PI]
                }
            },
            {
                type: 'buff',
                buffType: 'range',
                troop: 'elf_swordsman',
                value: 0.1
            },
        ]
    },
    preparedSpells: {
        name: 'Prepared Spells',
        cost: 4,
        parentNode: 'spiritualFocus',
        // bgColor: [80, 120, 70],
        // hvrColor: [120, 170, 100],
        icon: new Visual(function (cols) {
            noStroke();
            for (let i = 0; i < 5; i++) {
                fill(62, 139, 170, 35 - i * 4);
                circle(0, -9, 5 * i);
            }
            const cut = TROOP_OBJECTS['wand'];
            let scaleFactor = 60 / cut.w;
            let destW = cut.w * scaleFactor;
            let destH = cut.h * scaleFactor;
            imageMode(CENTER);
            if (typeof troopSprites !== 'undefined' && troopSprites && troopSprites.width > 0) {
                image(troopSprites, 0, 2, destW, destH, cut.x, cut.y, cut.w, cut.h);
            }
        }),
        effects: [
            {
                type: 'buff',
                buffType: 'ap',
                troop: 'wizard',
                value: 1
            },
            {
                type: 'buff',
                buffType: 'attackSpeed',
                troop: 'wizard',
                value: 0.1
            }
        ]
    },
    plantMagic: {
        name: 'Plant Magic',
        cost: 4,
        parentNode: 'supportMagic',
        icon: new Visual(function (cols) {
            noStroke();
            for (let i = 0; i < 5; i++) {
                fill(117, 159, 43, 35 - i * 4);
                circle(0, -9, 5 * i);
            }
            const cut = TROOP_OBJECTS['wand'];
            let scaleFactor = 60 / cut.w;
            let destW = cut.w * scaleFactor;
            let destH = cut.h * scaleFactor;
            imageMode(CENTER);
            if (typeof troopSprites !== 'undefined' && troopSprites && troopSprites.width > 0) {
                image(troopSprites, 0, 2, destW, destH, cut.x, cut.y, cut.w, cut.h);
            }
        }),
        effects: [
            {
                type: 'unlockAbility',
                value: 'grasping_roots'
            },
            {
                type: 'buff',
                buffType: 'regen',
                troop: 'wizard',
                value: 0.05
            }
        ]
    },
    summonDragon: {
        name: 'Dragon Calling Horn',
        cost: 4,
        parentNode: 'ironScales',
        // bgColor: [80, 120, 70],
        // hvrColor: [120, 170, 100],
        icon: new Visual(function (cols) {
            const cut = TROOP_OBJECTS['dragon'];
            let scaleFactor = 42 / cut.w;
            let destW = cut.w * scaleFactor;
            let destH = cut.h * scaleFactor;
            imageMode(CENTER);
            if (typeof troopSprites !== 'undefined' && troopSprites && troopSprites.width > 0) {
                image(troopSprites, 2, 0, destW, destH, cut.x, cut.y, cut.w, cut.h);
            }
        }),
        effects: [
            {
                type: 'unlockAbility',
                value: 'spawn_dragon'
            },
        ]
    },
    // lvl 5
    spiritualGuardians: {
        name: 'Spiritual Guardians',
        cost: 5,
        parentNode: 'masterSkirmishers',
        // bgColor: [80, 120, 70],
        // hvrColor: [120, 170, 100],
        icon: new Visual(function (cols) {
            noStroke();
            for (let i = 0; i < 5; i++) {
                fill(117, 159, 43, 25 - i * 4);
                circle(0, 0, 9 * i);
            }
            const cut = TROOP_OBJECTS.bow;
            const cut2 = TROOP_OBJECTS.sword;
            const scaleFactor = 52 / cut.w;
            const scaleFactor2 = 56 / cut.w;
            const destW = cut.w * scaleFactor;
            const destH = cut.h * scaleFactor;
            imageMode(CENTER);
            if (typeof troopSprites !== 'undefined' && troopSprites && troopSprites.width > 0) {
                rotate(-Math.PI / 4);
                image(troopSprites, 2, -2, cut2.w * scaleFactor2, cut2.h * scaleFactor2, cut.x, cut.y, cut.w, cut.h);
                rotate(Math.PI / 4);
                image(troopSprites, 0, 0, destW, destH, cut2.x, cut2.y, cut2.w, cut2.h);
            }
        }),
        effects: [
            {
                type: 'block',
                value: 'spiritualWarriors'
            },
            {
                type: 'buff',
                buffType: 'armor',
                troop: 'elf',
                value: 1
            },
            {
                type: 'buff',
                buffType: 'health',
                troop: 'elf',
                value: 2
            },
            {
                type: 'buff',
                buffType: 'regen',
                troop: 'elf',
                value: 0.2
            },
            {
                type: 'buff',
                buffType: 'armor',
                troop: 'elf_swordsman',
                value: 1
            },
            {
                type: 'buff',
                buffType: 'health',
                troop: 'elf_swordsman',
                value: 2
            },
            {
                type: 'buff',
                buffType: 'regen',
                troop: 'elf_swordsman',
                value: 0.2
            },
        ]
    },
    spiritualWarriors: {
        name: 'Spiritual Warriors',
        cost: 5,
        parentNode: 'masterSwordsmen',
        // bgColor: [80, 120, 70],
        // hvrColor: [120, 170, 100],
        icon: new Visual(function (cols) {
            noStroke();
            for (let i = 0; i < 5; i++) {
                fill(120, 6, 6, 25 - i * 4);
                circle(0, 0, 9 * i);
            }
            const cut = TROOP_OBJECTS.bow;
            const cut2 = TROOP_OBJECTS.sword;
            const scaleFactor = 52 / cut.w;
            const scaleFactor2 = 56 / cut.w;
            const destW = cut.w * scaleFactor;
            const destH = cut.h * scaleFactor;
            imageMode(CENTER);
            if (typeof troopSprites !== 'undefined' && troopSprites && troopSprites.width > 0) {
                rotate(-Math.PI / 4);
                image(troopSprites, 2, -2, cut2.w * scaleFactor2, cut2.h * scaleFactor2, cut.x, cut.y, cut.w, cut.h);
                rotate(Math.PI / 4);
                image(troopSprites, 0, 0, destW, destH, cut2.x, cut2.y, cut2.w, cut2.h);
            }
        }),
        effects: [
            {
                type: 'block',
                value: 'spiritualGuardians'
            },
            {
                type: 'buff',
                buffType: 'attackSpeed',
                troop: 'elf',
                value: 0.25
            },
            {
                type: 'buff',
                buffType: 'speed',
                troop: 'elf',
                value: 0.25
            },
            {
                type: 'buff',
                buffType: 'ap',
                troop: 'elf',
                value: 1
            },
            {
                type: 'buff',
                buffType: 'attackSpeed',
                troop: 'elf_swordsman',
                value: 0.25
            },
            {
                type: 'buff',
                buffType: 'speed',
                troop: 'elf_swordsman',
                value: 0.25
            },
            {
                type: 'buff',
                buffType: 'ap',
                troop: 'elf_swordsman',
                value: 2
            },
        ]
    },
    archmagi: {
        name: 'Archmagi',
        cost: 5,
        parentNode: 'preparedSpells',
        // bgColor: [80, 120, 70],
        // hvrColor: [120, 170, 100],
        icon: new Visual(function (cols) {
            noStroke();
            for (let i = 0; i < 5; i++) {
                fill(255, 255, 255, 35 - i * 4);
                circle(0, -9, 5 * i);
            }
            const cut = TROOP_OBJECTS['wand'];
            let scaleFactor = 60 / cut.w;
            let destW = cut.w * scaleFactor;
            let destH = cut.h * scaleFactor;
            imageMode(CENTER);
            if (typeof troopSprites !== 'undefined' && troopSprites && troopSprites.width > 0) {
                image(troopSprites, 0, 2, destW, destH, cut.x, cut.y, cut.w, cut.h);
            }
        }),
        effects: [
            {
                type: 'rename',
                renameType: 'troop',
                id: 'wizard',
                value: 'Archwizard',
                hidden: true
            },
            {
                type: 'rename',
                renameType: 'squad',
                id: 'wizard_squad',
                value: 'Archwizards',
                hidden: true
            },
            {
                type: 'squadCost',
                squad: 'wizard_squad',
                value: 0.2,
                percent: true
            },
            {
                type: 'buff',
                buffType: 'ap',
                troop: 'wizard',
                value: 5
            },
            {
                type: 'buff',
                buffType: 'attackSpeed',
                troop: 'wizard',
                value: 0.15
            },
            {
                type: 'buff',
                buffType: 'range',
                troop: 'wizard',
                value: 0.1
            },
            {
                type: 'buff',
                buffType: 'health',
                troop: 'wizard',
                value: 10
            }
        ]
    },
    ancientDragon: {
        name: 'Ancient Dragon',
        cost: 6,
        parentNode: 'summonDragon',
        // bgColor: [80, 120, 70],
        // hvrColor: [120, 170, 100],
        icon: new Visual(function (cols) {
            const cut = TROOP_OBJECTS['dragon'];
            let scaleFactor = 42 / cut.w;
            let destW = cut.w * scaleFactor;
            let destH = cut.h * scaleFactor;
            imageMode(CENTER);
            if (typeof troopSprites !== 'undefined' && troopSprites && troopSprites.width > 0) {
                image(troopSprites, 2, 0, destW, destH, cut.x, cut.y, cut.w, cut.h);
            }
        }),
        effects: [
            {
                type: 'rename',
                renameType: 'troop',
                id: 'dragon',
                value: 'Ancient Dragon',
                hidden: true
            },
            {
                type: 'rename',
                renameType: 'squad',
                id: 'dragon_squad',
                value: 'Ancient Dragon',
                hidden: true
            },
            {
                type: 'squadCost',
                squad: 'dragon_squad',
                value: 0.1,
                percent: true
            },
            {
                type: 'buff',
                buffType: 'armor',
                troop: 'dragon',
                value: 4
            },
            {
                type: 'buff',
                buffType: 'health',
                troop: 'dragon',
                value: 30
            },
            {
                type: 'buff',
                buffType: 'regen',
                troop: 'dragon',
                value: 0.25
            },
            {
                type: 'buff',
                buffType: 'speed',
                troop: 'dragon',
                value: 0.75
            },
            {
                type: 'weapon',
                index: 0,
                troop: 'dragon',
                value: {
                    weapon: 'ancient_breath',
                    offset: new Position(48, -60),
                    startingAngle: 0,
                    turnRange: [-Math.PI, Math.PI]
                }
            }
            // 
        ]
    },

    // STEAMPUNK
    // lvl 0
    unlockSteampunk: {
        name: 'Unlock Steampunk Faction',
        cost: 0,
        icon: new Visual(function (cols) {
            if (typeof buttonSprites !== 'undefined' && buttonSprites) {
                let gemDef = BUTTON_OBJECTS.steamGem;
                imageMode(CENTER);
                if (gemDef) {
                    let drawH = 42;
                    let drawW = (gemDef.w / gemDef.h) * drawH; // scale to fit nicely in card slot
                    image(buttonSprites,
                        0, 0, drawW, drawH,
                        gemDef.x, gemDef.y, gemDef.w, gemDef.h);
                }
            }
        }),
        treeIcon: new Visual(function (cols) {
            if (typeof buttonSprites !== 'undefined' && buttonSprites) {
                let gemDef = BUTTON_OBJECTS.steamGem;
                imageMode(CENTER);
                if (gemDef) {
                    let drawH = 48;
                    let drawW = (gemDef.w / gemDef.h) * drawH; // scale to fit nicely in card slot
                    image(buttonSprites,
                        0, 0, drawW, drawH,
                        gemDef.x, gemDef.y, gemDef.w, gemDef.h);
                }
            }
        }),
        treeColor: [45, 95, 155],
        treeName: 'Steampunk',
        effects: [
            {
                type: 'unlockFaction',
                value: 'steampunk'
            },
            {
                type: 'unlockSquad',
                value: 'steamPunk_melee'
            }
        ]
    },
    // lvl 1
    tougherBrawlers: {
        name: 'Tougher Brawlers',
        cost: 3,
        parentNode: 'unlockSteampunk',
        // bgColor: [80, 120, 70],
        // hvrColor: [120, 170, 100],
        icon: new Visual(function (cols) {
            const cut = TROOP_OBJECTS['brawler'];
            let scaleFactor = 48 / cut.w;
            let destW = cut.w * scaleFactor;
            let destH = cut.h * scaleFactor;
            imageMode(CENTER);
            if (typeof troopSprites !== 'undefined' && troopSprites && troopSprites.width > 0) {
                image(troopSprites, 0, -6, destW, destH, cut.x, cut.y, cut.w, cut.h);
            }
        }),
        effects: [
            {
                type: 'buff',
                buffType: 'health',
                troop: 'brawler',
                value: 7
            }
        ]
    },
    reinforcedGloves: {
        name: 'Reinforced Gloves',
        cost: 2,
        parentNode: 'unlockSteampunk',
        // bgColor: [80, 120, 70],
        // hvrColor: [120, 170, 100],
        icon: new Visual(function (cols) {
            const cut = TROOP_OBJECTS['brawler'];
            let scaleFactor = 48 / cut.w;
            let destW = cut.w * scaleFactor;
            let destH = cut.h * scaleFactor;
            imageMode(CENTER);
            if (typeof troopSprites !== 'undefined' && troopSprites && troopSprites.width > 0) {
                image(troopSprites, 0, -6, destW, destH, cut.x, cut.y, cut.w, cut.h);
            }
        }),
        effects: [
            {
                type: 'buff',
                buffType: 'armor',
                troop: 'brawler',
                value: 1
            }
        ]
    },
    metallurgy: {
        name: 'Metallurgy',
        cost: 4,
        parentNode: 'unlockSteampunk',
        // bgColor: [80, 120, 70],
        // hvrColor: [120, 170, 100],
        icon: new Visual(function (cols) {
            const cut = TROOP_OBJECTS['brawler'];
            let scaleFactor = 48 / cut.w;
            let destW = cut.w * scaleFactor;
            let destH = cut.h * scaleFactor;
            imageMode(CENTER);
            if (typeof troopSprites !== 'undefined' && troopSprites && troopSprites.width > 0) {
                image(troopSprites, 0, -6, destW, destH, cut.x, cut.y, cut.w, cut.h);
            }
        }),
        effects: [
            {
                type: 'squadCost',
                squad: 'steamPunk_melee',
                value: -0.1,
                percent: true
            },
            {
                type: 'squadCost',
                squad: 'steamPunk_ranged',
                value: -0.1,
                percent: true
            }
        ]
    },
    unlockRifleman: {
        name: 'Brass Soldiers',
        cost: 3,
        parentNode: 'unlockSteampunk',
        // bgColor: [80, 120, 70],
        // hvrColor: [120, 170, 100],
        icon: new Visual(function (cols) {
            const cut = TROOP_OBJECTS['rifleman'];
            let scaleFactor = 50 / cut.w;
            let destW = cut.w * scaleFactor;
            let destH = cut.h * scaleFactor;
            imageMode(CENTER);
            if (typeof troopSprites !== 'undefined' && troopSprites && troopSprites.width > 0) {
                image(troopSprites, 0, -4, destW, destH, cut.x, cut.y, cut.w, cut.h);
            }
        }),
        effects: [
            {
                type: 'unlockSquad',
                value: 'steamPunk_ranged'
            },
        ]
    },
    // lvl 2
    armedBrawlers: {
        name: 'Proper Weaponry',
        cost: 4,
        parentNode: 'tougherBrawlers',
        // bgColor: [80, 120, 70],
        // hvrColor: [120, 170, 100],
        icon: new Visual(function (cols) {
            const cut = TROOP_OBJECTS['sword'];
            const cut2 = TROOP_OBJECTS['pistol'];
            let scaleFactor = 56 / cut.w;
            let destW = cut.w * scaleFactor;
            let destH = cut.h * scaleFactor;
            imageMode(CENTER);
            if (typeof troopSprites !== 'undefined' && troopSprites && troopSprites.width > 0) {
                image(troopSprites, 4, 0, destW, destH, cut.x, cut.y, cut.w, cut.h);
                image(troopSprites, 0, 0, destW / 2, destH / 2, cut2.x, cut2.y, cut2.w, cut2.h);
            }
        }),
        effects: [
            {
                type: 'weapon',
                index: 0,
                troop: 'brawler',
                value: {
                    weapon: 'sword',
                    offset: new Position(30, 1),
                    startingAngle: 0,
                    turnRange: [-Math.PI, Math.PI]
                }
            },
            {
                type: 'weapon',
                index: -1,
                troop: 'brawler',
                value: {
                    weapon: 'weak_pistol',
                    offset: new Position(-2, 16),
                    startingAngle: 0,
                    turnRange: [-Math.PI, Math.PI]
                }
            }
        ]
    },
    weldingMasks: {
        name: 'Welding Masks',
        cost: 4,
        parentNode: 'reinforcedGloves',
        // bgColor: [80, 120, 70],
        // hvrColor: [120, 170, 100],
        icon: new Visual(function (cols) {
            const cut = TROOP_OBJECTS['brawler'];
            let scaleFactor = 48 / cut.w;
            let destW = cut.w * scaleFactor;
            let destH = cut.h * scaleFactor;
            imageMode(CENTER);
            if (typeof troopSprites !== 'undefined' && troopSprites && troopSprites.width > 0) {
                image(troopSprites, 0, -6, destW, destH, cut.x, cut.y, cut.w, cut.h);
            }
        }),
        effects: [
            {
                type: 'buff',
                buffType: 'armor',
                troop: 'brawler',
                value: 2
            },
            {
                type: 'buff',
                buffType: 'armor',
                troop: 'rifleman',
                value: 1
            },
        ]
    },
    steamEngine: {
        name: 'Steam Engine',
        cost: 3,
        parentNode: 'metallurgy',
        icon: new Visual(function (cols) {
			const cut = TROOP_OBJECTS.blue_flame;
			const scaleFactor = 24 / cut.w;
			const destW = cut.w * scaleFactor;
			const destH = cut.h * scaleFactor;
			tint(255, 192);
			imageMode(CENTER);
			rotate(Math.PI / 2);
			if (typeof attackSprites !== 'undefined' && attackSprites && attackSprites.width > 0) {
				image(attackSprites, 0, 0, destW, destH, cut.x, cut.y, cut.w, cut.h);
			}
			noTint();
        }),
        effects: [
            {
                type: 'unlockAbility',
                value: 'steam_blast'
            },
        ]
    },
    percussionCaps: {
        name: 'Percussion Caps',
        cost: 4,
        parentNode: 'unlockRifleman',
        // bgColor: [80, 120, 70],
        // hvrColor: [120, 170, 100],
        icon: new Visual(function (cols) {
			const cut = TROOP_OBJECTS['bullet'];
            let scaleFactor = 36 / cut.w;
            let destW = cut.w * scaleFactor;
            let destH = cut.h * scaleFactor;
            imageMode(CENTER);
            if (typeof attackSprites !== 'undefined' && attackSprites && attackSprites.width > 0) {
                image(attackSprites, 0, -1, destW, destH, cut.x, cut.y, cut.w, cut.h);
            }
        }),
        effects: [
            {
                type: 'buff',
                buffType: 'ap',
                troop: 'rifleman',
                value: 1
            },
            {
                type: 'buff',
                buffType: 'ap',
                troop: 'brawler',
                value: 1
            }
        ]
    },
    unlockInventors: {
        name: 'Inventor Gunwomen',
        cost: 3,
        parentNode: 'unlockRifleman',
        // bgColor: [80, 120, 70],
        // hvrColor: [120, 170, 100],
        icon: new Visual(function (cols) {
            const cut = TROOP_OBJECTS['inventor'];
            let scaleFactor = 46 / cut.w;
            let destW = cut.w * scaleFactor;
            let destH = cut.h * scaleFactor;
            imageMode(CENTER);
            if (typeof troopSprites !== 'undefined' && troopSprites && troopSprites.width > 0) {
                image(troopSprites, 0, -3, destW, destH, cut.x, cut.y, cut.w, cut.h);
            }
        }),
        effects: [
            {
                type: 'unlockSquad',
                value: 'steampunk_inventor'
            },
        ]
    },
    // lvl 3
    industrialTraining: {
        name: 'Industrial Training',
        cost: 4,
        parentNode: 'armedBrawlers',
        // bgColor: [80, 120, 70],
        // hvrColor: [120, 170, 100],
        icon: new Visual(function (cols) {
            const cut = TROOP_OBJECTS['sword'];
            const cut2 = TROOP_OBJECTS['pistol'];
            let scaleFactor = 56 / cut.w;
            let destW = cut.w * scaleFactor;
            let destH = cut.h * scaleFactor;
            imageMode(CENTER);
            if (typeof troopSprites !== 'undefined' && troopSprites && troopSprites.width > 0) {
                image(troopSprites, 4, 0, destW, destH, cut.x, cut.y, cut.w, cut.h);
                image(troopSprites, 0, 0, destW / 2, destH / 2, cut2.x, cut2.y, cut2.w, cut2.h);
            }
        }),
        effects: [
            {
                type: 'buff',
                buffType: 'health',
                troop: 'brawler',
                value: 7
            },
            {
                type: 'buff',
                buffType: 'speed',
                troop: 'brawler',
                value: 0.15
            },
        ]
    },
    factories: {
        name: 'Factories',
        cost: 2,
        parentNode: 'weldingMasks',
        // bgColor: [80, 120, 70],
        // hvrColor: [120, 170, 100],
        icon: new Visual(function (cols) {
			const cut = TROOP_OBJECTS['steam_wrench'];
            let scaleFactor = 56 / cut.w;
            let destW = cut.w * scaleFactor;
            let destH = cut.h * scaleFactor;
            imageMode(CENTER);
            if (typeof attackSprites !== 'undefined' && attackSprites && attackSprites.width > 0) {
                image(attackSprites, 1, 4, destW, destH, cut.x, cut.y, cut.w, cut.h);
            }
        }),
        effects: [
            {
                type: 'currency',
                faction: 'steampunk',
                value: 500
            }
        ]
    },
    artilleryBarrage: {
        name: 'Howitzers',
        cost: 4,
        parentNode: 'steamEngine',
        icon: new Visual(function (cols) {
			const cut = TROOP_OBJECTS['fireball'];
            let scaleFactor = 21 / cut.w;
            let destW = cut.w * scaleFactor;
            let destH = cut.h * scaleFactor;
            imageMode(CENTER);
            if (typeof attackSprites !== 'undefined' && attackSprites && attackSprites.width > 0) {
                image(attackSprites, 8, -6, destW, destH, cut.x, cut.y, cut.w, cut.h);
                image(attackSprites, -4, 6, destW, destH, cut.x, cut.y, cut.w, cut.h);
                image(attackSprites, -7, -9, destW, destH, cut.x, cut.y, cut.w, cut.h);
                image(attackSprites, 5, 8, destW, destH, cut.x, cut.y, cut.w, cut.h);
                image(attackSprites, 0, -1, destW, destH, cut.x, cut.y, cut.w, cut.h);
            }
        }),
        effects: [
            {
                type: 'unlockAbility',
                value: 'artillery_barrage'
            },
        ]
    },
    rifles: {
        name: 'Rifles',
        cost: 5,
        parentNode: 'percussionCaps',
        // bgColor: [80, 120, 70],
        // hvrColor: [120, 170, 100],
        icon: new Visual(function (cols) {
            const cut = TROOP_OBJECTS['steam_rifle'];
            let scaleFactor = 48 / cut.w;
            let destW = cut.w * scaleFactor;
            let destH = cut.h * scaleFactor;
            imageMode(CENTER);
            if (typeof troopSprites !== 'undefined' && troopSprites && troopSprites.width > 0) {
                image(troopSprites, 2, 0, destW, destH, cut.x, cut.y, cut.w, cut.h);
            }
        }),
        effects: [
            {
                type: 'rename',
                renameType: 'troop',
                id: 'rifleman',
                value: 'Rifleman',
                hidden: true
            },
            {
                type: 'rename',
                renameType: 'squad',
                id: 'steamPunk_ranged',
                value: 'Brass Riflemen',
                hidden: true
            },
            {
                type: 'weapon',
                index: 0,
                troop: 'rifleman',
                value: {
                    weapon: 'steam_rifle',
                    offset: new Position(35, 10),
                    startingAngle: 0,
                    turnRange: [-Math.PI, Math.PI]
                }
            },
            {
                type: 'weapon',
                index: 0,
                troop: 'inventor',
                value: {
                    weapon: 'rifled_pistol',
                    offset: new Position(30, 14),
                    startingAngle: 0,
                    turnRange: [-Math.PI, Math.PI]
                }
            },
        ]
    },
    fieldEngineers: {
        name: 'Field Engineers',
        cost: 4,
        parentNode: 'unlockInventors',
        // bgColor: [80, 120, 70],
        // hvrColor: [120, 170, 100],
        icon: new Visual(function (cols) {
            const cut = TROOP_OBJECTS['inventor'];
            let scaleFactor = 46 / cut.w;
            let destW = cut.w * scaleFactor;
            let destH = cut.h * scaleFactor;
            imageMode(CENTER);
            if (typeof troopSprites !== 'undefined' && troopSprites && troopSprites.width > 0) {
                image(troopSprites, 0, -3, destW, destH, cut.x, cut.y, cut.w, cut.h);
            }
        }),
        effects: [
            {
                type: 'buff',
                buffType: 'health',
                troop: 'inventor',
                value: 4
            },
            {
                type: 'buff',
                buffType: 'armor',
                troop: 'inventor',
                value: 2
            },
            {
                type: 'buff',
                buffType: 'speed',
                troop: 'inventor',
                value: 0.2
            }
        ]
    },
    // lvl 4
    exoskeletons: {
        name: 'Powered Exoskeletons',
        cost: 5,
        parentNode: 'industrialTraining',
        // bgColor: [80, 120, 70],
        // hvrColor: [120, 170, 100],
        icon: new Visual(function (cols) {
            const cut = TROOP_OBJECTS['brawler'];
            let scaleFactor = 48 / cut.w;
            let destW = cut.w * scaleFactor;
            let destH = cut.h * scaleFactor;
            imageMode(CENTER);
            if (typeof troopSprites !== 'undefined' && troopSprites && troopSprites.width > 0) {
                image(troopSprites, 0, -6, destW, destH, cut.x, cut.y, cut.w, cut.h);
            }
        }),
        effects: [
            {
                type: 'buff',
                buffType: 'armor',
                troop: 'brawler',
                value: 2
            },
            {
                type: 'buff',
                buffType: 'speed',
                troop: 'brawler',
                value: 0.5
            },
            {
                type: 'buff',
                buffType: 'health',
                troop: 'brawler',
                value: 5
            },
            {
                type: 'buff',
                buffType: 'armor',
                troop: 'rifleman',
                value: 2
            },
            {
                type: 'buff',
                buffType: 'speed',
                troop: 'rifleman',
                value: 0.5
            },
            {
                type: 'buff',
                buffType: 'range',
                troop: 'rifleman',
                value: 0.25
            },
            {
                type: 'buff',
                buffType: 'speed',
                troop: 'inventor',
                value: 0.5
            },
            {
                type: 'buff',
                buffType: 'range',
                troop: 'inventor',
                value: 0.25
            },
        ]
    },
    divisionOfLabor: {
        name: 'Division of Labor',
        cost: 4,
        parentNode: 'factories',
        // bgColor: [80, 120, 70],
        // hvrColor: [120, 170, 100],
        icon: new Visual(function (cols) {
			const cut = TROOP_OBJECTS['steam_wrench'];
            let scaleFactor = 56 / cut.w;
            let destW = cut.w * scaleFactor;
            let destH = cut.h * scaleFactor;
            imageMode(CENTER);
            if (typeof attackSprites !== 'undefined' && attackSprites && attackSprites.width > 0) {
                image(attackSprites, 1, 4, destW, destH, cut.x, cut.y, cut.w, cut.h);
            }
        }),
        effects: [
            {
                type: 'currency',
                faction: 'steampunk',
                value: 250
            },
            {
                type: 'abilityCost',
                ability: 'sentry',
                value: -0.1,
                percent: true
            },
            {
                type: 'abilityCost',
                ability: 'steam_blast',
                value: -0.1,
                percent: true
            }
        ]
    },
    spotting: {
        name: 'Spotting',
        cost: 4,
        parentNode: 'artilleryBarrage',
        icon: new Visual(function (cols) {
			const cut = TROOP_OBJECTS['fireball'];
            let scaleFactor = 21 / cut.w;
            let destW = cut.w * scaleFactor;
            let destH = cut.h * scaleFactor;
            imageMode(CENTER);
            if (typeof attackSprites !== 'undefined' && attackSprites && attackSprites.width > 0) {
                image(attackSprites, 8, -6, destW, destH, cut.x, cut.y, cut.w, cut.h);
                image(attackSprites, -4, 6, destW, destH, cut.x, cut.y, cut.w, cut.h);
                image(attackSprites, -7, -9, destW, destH, cut.x, cut.y, cut.w, cut.h);
                image(attackSprites, 5, 8, destW, destH, cut.x, cut.y, cut.w, cut.h);
                image(attackSprites, 0, -1, destW, destH, cut.x, cut.y, cut.w, cut.h);
            }
        }),
        effects: [
            {
                type: 'buff',
                buffType: 'range',
                troop: 'rifleman',
                value: 0.2
            },
            {
                type: 'buff',
                buffType: 'range',
                troop: 'inventor',
                value: 0.2
            },
            {
                type: 'buff',
                buffType: 'range',
                troop: 'brawler',
                value: 0.1
            }
        ]
    },
    machineGun: {
        name: 'Machine Gun',
        cost: 4,
        parentNode: 'rifles',
        // bgColor: [80, 120, 70],
        // hvrColor: [120, 170, 100],
        icon: new Visual(function (cols) {
			const cut = TROOP_OBJECTS['bullet'];
            let scaleFactor = 21 / cut.w;
            let destW = cut.w * scaleFactor;
            let destH = cut.h * scaleFactor;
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
        effects: [
            {
                type: 'unlockAbility',
                value: 'sentry'
            }
        ]
    },
    revolvers: {
        name: 'Revolvers',
        cost: 5,
        parentNode: 'fieldEngineers',
        // bgColor: [80, 120, 70],
        // hvrColor: [120, 170, 100],
        icon: new Visual(function (cols) {
            const cut = TROOP_OBJECTS['inventor'];
            let scaleFactor = 46 / cut.w;
            let destW = cut.w * scaleFactor;
            let destH = cut.h * scaleFactor;
            imageMode(CENTER);
            if (typeof troopSprites !== 'undefined' && troopSprites && troopSprites.width > 0) {
                image(troopSprites, 0, -3, destW, destH, cut.x, cut.y, cut.w, cut.h);
            }
        }),
        effects: [
            {
                type: 'buff',
                buffType: 'attackSpeed',
                troop: 'inventor',
                value: 1
            },
            {
                type: 'buff',
                buffType: 'attackSpeed',
                troop: 'brawler',
                value: 0.5
            },
        ]
    },
    // lvl 5
    breechloaders: {
        name: 'Breechloaders',
        cost: 5,
        parentNode: 'spotting',
        icon: new Visual(function (cols) {
			const cut = TROOP_OBJECTS['bullet'];
            let scaleFactor = 21 / cut.w;
            let destW = cut.w * scaleFactor;
            let destH = cut.h * scaleFactor;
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
        effects: [
            {
                type: 'abilityCooldown',
                ability: 'steam_blast',
                value: -0.5,
                percent: true
            },
            {
                type: 'abilityCooldown',
                ability: 'artillery_barrage',
                value: -0.5,
                percent: true
            },
            {
                type: 'abilityCooldown',
                ability: 'sentry',
                value: -0.5,
                percent: true
            },
            {
                type: 'buff',
                buffType: 'attackSpeed',
                troop: 'rifleman',
                value: 0.25
            }
        ]
    },
};

function defineProgress() {
    for (const [id, data] of Object.entries(PROGRESS_DEFS)) {
        new ProgressNode(id, data);
    }
    for (const value of Object.values(progressNodes)) {
        if (value.parentNode) {
            value.parentNode = progressNodes[value.parentNode]
            value.parentNode.children.push(value);
        }
    }
    const le = Object.values(trees).length;
    const gap = 10;
    const padding = 50;
    const we = (BASE_RES_X - padding * 2 - gap * 2) / 3;
    const spacing = we + gap;

    const totalWidth = le * we + (le - 1) * gap;
    let x = (BASE_RES_X - totalWidth) / 2 + we / 2;
    for (const value of Object.values(trees)) {
        value.effectUnlock();
        value.victoryPoints = value.maxTreeCost;
        const tree = new ProgressTree(value, x, 120, we, BASE_RES_Y - 250);
        treeEntries.push(tree)
        x += spacing;
    }
}