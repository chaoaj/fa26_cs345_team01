const progressNodes = {};
const trees = {};
const treeEntries = [];
let enemyTree = null;
let numNodes = 0;

// CODE FOR ALL UNLOCKS
// 07FFFFFFFFFFFFFFFFFFFFFF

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
        this.enemy = data.enemy ?? false;
        if (!this.enemy)
            numNodes++;
        if (!data.parentNode) {
            trees[id] = this;
            this.treeName = data.treeName;
            this.treeIcon = data.treeIcon;
            this.treeColor = data.treeColor;
            this.parentNode = null;
            if (this.enemy)
                enemyTree = this;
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

    get enemyUnlockable() {
        return !this.unlocked
            && (!this.parentNode
                || this.parentNode.unlocked);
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
    }

    unlock() {
        if (this.unlocked || !this.unlockable)
            return;
        this.root.victoryPoints -= this.cost;
        this.effectUnlock();
        saveProgressLocal();
    }
}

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
    const filtered = Object.values(trees).filter(s => !s.enemy);
    const le = filtered.length;
    const gap = 10;
    const padding = 50;
    const we = (BASE_RES_X - padding * 2 - gap * 2) / 3;
    const spacing = we + gap;

    const totalWidth = le * we + (le - 1) * gap;
    let x = (BASE_RES_X - totalWidth) / 2 + we / 2;
    for (const value of filtered) {
        value.effectUnlock();
        value.victoryPoints = 0;
        const tree = new ProgressTree(value, x, 120, we, BASE_RES_Y - 250);
        treeEntries.push(tree)
        x += spacing;
    }
    if (enemyTree)
        enemyTree.effectUnlock();
}

function unlockRandomEnemyNode() {
    const available = Object.values(progressNodes)
        .filter(node => node.enemy && node.enemyUnlockable);

    if (available.length === 0)
        return false;

    const node = gameState.random.pick(available);
    node.effectUnlock();

    console.log(`Enemy unlocked: ${node.name}`);
    return true;
}

// Save/Load Data
const PROGRESS_SAVE_KEY = 'battleProgression';
const PROGRESS_SAVE_VERSION = 1;

/**
 * @typedef {Object} SaveData
 * @property {number} version                   version to ensure up to date only
 * @property {string[]} unlocked                unlocked node ids
 * @property {[string, number][]} victoryPoints points, where string is tree id and number is VP
 * @property {Object} settings                  game state settings
 */

/**
 * Turn current version into save data
 * @returns {SaveData} save data
 */
function getProgressSaveData() {
    return {
        version: PROGRESS_SAVE_VERSION,
        unlocked: Object.values(progressNodes)
            .filter(node => node.unlocked && !node.enemy)
            .map(node => node.id),
        victoryPoints: Object.fromEntries(
            Object.entries(trees)
                .filter(([id, tree]) => !tree.enemy)
                .map(([id, tree]) => [id, tree.victoryPoints ?? 0])
        ),
        settings: {
            resolution: gameState.resolution,
            scaleFactor: { ...gameState.scaleFactor },
            debugMode: gameState.debugMode
        }
    };
}

/**
 * Load save data
 * @param {SaveData} data save data
 * @returns {boolean}     if success
 */
function loadProgressSave(data) {
    if (!data || data.version !== PROGRESS_SAVE_VERSION)
        return false;

    resetProgression();

    // Unlock nodes in parent-first order.
    for (const node of Object.values(progressNodes)) {
        if (!data.unlocked.includes(node.id))
            continue;

        node.effectUnlock();
    }

    // Restore remaining victory points.
    for (const [id, points] of Object.entries(data.victoryPoints ?? {})) {
        if (trees[id]) {
            trees[id].victoryPoints = points;
        }
    }

    if ('settings' in data) {
        for (const [key, value] of Object.entries(data.settings)) {
            gameState[key] = value;
        }
    }

    return true;
}

/**
 * Reset any previous data just in case
 */
function resetProgression() {
    // Reset node states.
    for (const node of Object.values(progressNodes)) {
        node.unlocked = false;
    }

    // Reset unlock collections.
    saveData.abilityUnlocks.clear();
    saveData.squadUnlocks.clear();
    saveData.upgradeUnlocks.clear();
    saveData.factionUnlocks.clear();
    saveData.blockedNodes.clear();

    saveData.startingCurrency = {
        imperial: 0,
        spiritbound: 0,
        steampunk: 0
    };
    // Reset troop stats, squad costs, ability costs, etc.
    defineItems();
    if (enemyTree) {
        enemyTree.effectUnlock();
    }
}

/**
 * Save current progress to localStorage
 * @returns {boolean} if success
 */
function saveProgressLocal() {
    try {
        localStorage.setItem(
            PROGRESS_SAVE_KEY,
            JSON.stringify(getProgressSaveData())
        );
        return true;
    } catch (error) {
        console.error('Failed to save progression:', error);
        return false;
    }
}

/**
 * Load localStorage save data
 * @returns {boolean} if success
 */
function loadProgressLocal() {
    try {
        const raw = localStorage.getItem(PROGRESS_SAVE_KEY);
        if (!raw) return false;

        return loadProgressSave(JSON.parse(raw));
    } catch (error) {
        console.error('Failed to load progression:', error);
        return false;
    }
}

function exportUnlockString() {
    const bits = [];
    function writeBits(value, count, description) {
        value = Number(value);

        if (!Number.isInteger(value) || value < 0 || value >= 2 ** count) {
            throw new Error(`Invalid ${count}-bit value for ${description}: ${value}`);
        }

        for (let i = count - 1; i >= 0; i--) {
            bits.push(Math.floor(value / (2 ** i)) % 2);
        }
    };
    writeBits(PROGRESS_SAVE_VERSION, 6, "Version");
    const sortedTrees = Object.values(trees).filter(t => !t.enemy)
        .sort((a, b) => a.id.localeCompare(b.id));
    for (const tree of sortedTrees) {
        writeBits(tree.victoryPoints, 8, `${tree.id} currency`);
    }

    function traverse(node) {
        if (node.enemy)
            return;
        writeBits(node.unlocked ? 1 : 0, 1, `${node.id} unlocked`);

        for (const child of node.children) {
            traverse(child);
        }
    };

    for (const tree of sortedTrees) {
        traverse(tree);
    }

    const bitString = bits.join("").padEnd(Math.ceil(bits.length / 4) * 4, "0");
    return BigInt("0b" + bitString).toString(16).toUpperCase()
        .padStart(Math.ceil(bitString.length / 4), "0");
}

function importUnlockString(hex) {
    let idealLength = treeEntries.length * 8 + 6 + numNodes;
    const expectedLength = Math.ceil(idealLength / 4);
    if (hex.length !== expectedLength) {
        return 'Save code is too ' + (hex.length < expectedLength ? 'short' : 'long');
    }
    const sortedTrees = Object.values(trees).filter(t => !t.enemy)
        .sort((a, b) => a.id.localeCompare(b.id));

    // Convert hex to binary, preserving leading zeroes
    const bits = BigInt("0x" + hex)
        .toString(2)
        .padStart(hex.length * 4, "0")
        .split("")
        .map(Number);

    let offset = 0;

    function readBits(count) {
        let value = 0;

        for (let i = 0; i < count; i++) {
            value = value * 2 + bits[offset++];
        }

        return value;
    };

    const version = readBits(6);
    if (version !== PROGRESS_SAVE_VERSION)
        return 'Save code is from old version';

    const currencies = {};
    for (const tree of sortedTrees) {
        currencies[tree.id] = readBits(8);
    }

    const unlocks = [];
    function traverse(node, parentUnlocked = true) {
        if (node.enemy) return true;
        const unlocked = readBits(1) === 1;
        if (unlocked) {
            unlocks.push(node.id);
        }

        // An unlocked child requires its parent to be unlocked.
        if (unlocked && !parentUnlocked) {
            return false;
        }

        for (const child of node.children) {
            if (!traverse(child, unlocked))
                return false;
        }
        return true;
    }

    for (const tree of sortedTrees) {
        if (!traverse(tree)) {
            return 'Code has unlocks out of order'
        }
    }

    const success = loadProgressSave({ version, victoryPoints: currencies, unlocked: unlocks });
    saveProgressLocal();
    return success;
}