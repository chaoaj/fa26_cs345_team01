const UNLOCK_OBJECTS = {
    heart: { x: 0, y: 0, w: 16, h: 16 },
    bread: { x: 16, y: 0, w: 16, h: 16 },
    welding: { x: 16, y: 16, w: 16, h: 16 },
    scroll: { x: 32, y: 0, w: 32, h: 32 },
    glove: { x: 0, y: 32, w: 32, h: 32 },
    spyglass: { x: 32, y: 32, w: 32, h: 32 },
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
            const cut = TROOP_OBJECTS.knight;
            const scaleFactor = 32 / cut.w;
            const destW = cut.w * scaleFactor;
            const destH = cut.h * scaleFactor;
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
            const cut = UNLOCK_OBJECTS.heart;
            const scaleFactor = 32 / cut.w;
            const destW = cut.w * scaleFactor;
            const destH = cut.h * scaleFactor;
            imageMode(CENTER);
            if (typeof unlockSprites !== 'undefined' && unlockSprites && unlockSprites.width > 0) {
                image(unlockSprites, 0, 0, destW, destH, cut.x, cut.y, cut.w, cut.h);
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
            const cut = TROOP_OBJECTS.knight;
            const scaleFactor = 42 / cut.w;
            const destW = cut.w * scaleFactor;
            const destH = cut.h * scaleFactor;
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
            const cut = TROOP_OBJECTS.axeSoldier;
            const scaleFactor = 38 / cut.w;
            const destW = cut.w * scaleFactor;
            const destH = cut.h * scaleFactor;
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
            const cut = TROOP_OBJECTS.crossbowman;
            const scaleFactor = 52 / cut.w;
            const destW = cut.w * scaleFactor;
            const destH = cut.h * scaleFactor;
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
            },
            {
                type: 'buff',
                buffType: 'health',
                squad: 'archerWoman',
                value: 2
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
            const cut = UNLOCK_OBJECTS.bread;
            const scaleFactor = 32 / cut.w;
            const destW = cut.w * scaleFactor;
            const destH = cut.h * scaleFactor;
            imageMode(CENTER);
            if (typeof unlockSprites !== 'undefined' && unlockSprites && unlockSprites.width > 0) {
                image(unlockSprites, 0, 0, destW, destH, cut.x, cut.y, cut.w, cut.h);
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
            },
            {
                type: 'squadCost',
                squad: 'archer_woman_squad',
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
            const scaleFactor = 24 / cut.w;
            const destW = cut.w * scaleFactor;
            const destH = cut.h * scaleFactor;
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
            const cut = TROOP_OBJECTS.axeSoldier;
            const scaleFactor = 38 / cut.w;
            const destW = cut.w * scaleFactor;
            const destH = cut.h * scaleFactor;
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
			const cut = TROOP_OBJECTS.bolt;
            const scaleFactor = 42 / cut.w;
            const destW = cut.w * scaleFactor;
            const destH = cut.h * scaleFactor;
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
            const cut = TROOP_OBJECTS.crossbowman;
            const scaleFactor = 42 / cut.w;
            const destW = cut.w * scaleFactor;
            const destH = cut.h * scaleFactor;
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
            const cut = TROOP_OBJECTS.axeSoldier;
            const scaleFactor = 38 / cut.w;
            const destW = cut.w * scaleFactor;
            const destH = cut.h * scaleFactor;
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
			const cut = TROOP_OBJECTS.arrow;
            const scaleFactor = 21 / cut.w;
            const destW = cut.w * scaleFactor;
            const destH = cut.h * scaleFactor;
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
            {
                type: 'unlockSquad',
                value: 'archer_woman_squad'
            }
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
            },
            {
                type: 'buff',
                buffType: 'armor',
                troop: 'archerWoman',
                value: 1
            },
            {
                type: 'buff',
                buffType: 'health',
                troop: 'archerWoman',
                value: 3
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
            const cut = TROOP_OBJECTS.crossbowman;
            const scaleFactor = 42 / cut.w;
            const destW = cut.w * scaleFactor;
            const destH = cut.h * scaleFactor;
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
                type: 'squadCost',
                squad: 'archer_woman_squad',
                value: -0.1,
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
            const cut = TROOP_OBJECTS.knight;
			const cut2 = TROOP_OBJECTS.sword;
            const scaleFactor = 42 / cut.w;
            const destW = cut.w * scaleFactor;
            const destH = cut.h * scaleFactor;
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
            const cut = TROOP_OBJECTS.axe;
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
			const cut = TROOP_OBJECTS.bolt;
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
    longbows: {
        name: 'Longbows',
        cost: 5,
        parentNode: 'repeatingCrossbows',
        icon: new Visual(function (cols) {
			const cut = TROOP_OBJECTS.arrow;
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
        effects: [
            {
                type: 'weapon',
                index: 0,
                troop: 'archerWoman',
                value: {
                    weapon: 'longbow',
                    offset: new Position(12, 10),
                    startingAngle: 0,
                    turnRange: [-Math.PI, Math.PI]
                }
            },
            {
                type: 'buff',
                buffType: 'speed',
                troop: 'archerWoman',
                value: 0.2
            },
            {
                type: 'buff',
                buffType: 'ap',
                troop: 'archerWoman',
                value: 1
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
    //         const cut = TROOP_OBJECTS.elf;
    //         const scaleFactor = 42 / cut.w;
    //         const destW = cut.w * scaleFactor;
    //         const destH = cut.h * scaleFactor;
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
            const cut = TROOP_OBJECTS.bow;
            const scaleFactor = 52 / cut.w;
            const destW = cut.w * scaleFactor;
            const destH = cut.h * scaleFactor;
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
            const cut = TROOP_OBJECTS.elf;
            const scaleFactor = 42 / cut.w;
            const destW = cut.w * scaleFactor;
            const destH = cut.h * scaleFactor;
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
            const cut = TROOP_OBJECTS.wizard;
            const scaleFactor = 42 / cut.w;
            const destW = cut.w * scaleFactor;
            const destH = cut.h * scaleFactor;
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
    //         const cut = TROOP_OBJECTS.elf;
    //         const scaleFactor = 42 / cut.w;
    //         const destW = cut.w * scaleFactor;
    //         const destH = cut.h * scaleFactor;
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
            const cut = TROOP_OBJECTS.elf;
            const scaleFactor = 42 / cut.w;
            const destW = cut.w * scaleFactor;
            const destH = cut.h * scaleFactor;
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
            const cut = UNLOCK_OBJECTS.scroll;
            const scaleFactor = 32 / cut.w;
            const destW = cut.w * scaleFactor;
            const destH = cut.h * scaleFactor;
            imageMode(CENTER);
            if (typeof unlockSprites !== 'undefined' && unlockSprites && unlockSprites.width > 0) {
                image(unlockSprites, 0, 0, destW, destH, cut.x, cut.y, cut.w, cut.h);
            }
        }),
        effects: [
            {
                type: 'unlockSquad',
                value: 'bard_squad'
            },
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
            const cut = TROOP_OBJECTS.dragon;
            const scaleFactor = 42 / cut.w;
            const destW = cut.w * scaleFactor;
            const destH = cut.h * scaleFactor;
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
            const scaleFactor = 36 / cut.w;
            const destW = cut.w * scaleFactor;
            const destH = cut.h * scaleFactor;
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
            const cut = TROOP_OBJECTS.elf;
            const scaleFactor = 42 / cut.w;
            const destW = cut.w * scaleFactor;
            const destH = cut.h * scaleFactor;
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
            const cut = TROOP_OBJECTS.wand;
            const scaleFactor = 60 / cut.w;
            const destW = cut.w * scaleFactor;
            const destH = cut.h * scaleFactor;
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
            },
            {
                type: 'buff',
                buffType: 'attackSpeed',
                troop: 'bard',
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
            const cut = MAP_OBJECTS.treeGreen;
            const scaleFactor = 42 / cut.h;
            const destW = cut.w * scaleFactor;
            const destH = cut.h * scaleFactor;
            imageMode(CENTER);
            image(mapSprites, 0, 0, destW, destH, cut.x, cut.y, cut.w, cut.h);
        }),
        effects: [
            {
                type: 'currency',
                faction: 'spiritbound',
                value: 500
            },
            {
                type: 'buff',
                buffType: 'health',
                troop: 'bard',
                value: 2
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
            const cut = TROOP_OBJECTS.dragon;
            const scaleFactor = 42 / cut.w;
            const destW = cut.w * scaleFactor;
            const destH = cut.h * scaleFactor;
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
            const cut = TROOP_OBJECTS.bow;
            const scaleFactor = 52 / cut.w;
            const destW = cut.w * scaleFactor;
            const destH = cut.h * scaleFactor;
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
            const cut = UNLOCK_OBJECTS.scroll;
            const scaleFactor = 32 / cut.w;
            const destW = cut.w * scaleFactor;
            const destH = cut.h * scaleFactor;
            imageMode(CENTER);
            if (typeof unlockSprites !== 'undefined' && unlockSprites && unlockSprites.width > 0) {
                image(unlockSprites, 0, 0, destW, destH, cut.x, cut.y, cut.w, cut.h);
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
            },
            {
                type: 'buff',
                buffType: 'ap',
                troop: 'bard',
                value: 2
            }
        ]
    },
    plantMagic: {
        name: 'Plant Magic',
        cost: 4,
        parentNode: 'supportMagic',
        icon: new Visual(function (cols) {
            const cut = MAP_OBJECTS.willowTree;
            const scaleFactor = 42 / cut.h;
            const destW = cut.w * scaleFactor;
            const destH = cut.h * scaleFactor;
            imageMode(CENTER);
            image(mapSprites, 0, 0, destW, destH, cut.x, cut.y, cut.w, cut.h);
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
            const cut = TROOP_OBJECTS.dragon;
            const scaleFactor = 42 / cut.w;
            const destW = cut.w * scaleFactor;
            const destH = cut.h * scaleFactor;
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
            {
                type: 'buff',
                buffType: 'armor',
                troop: 'bard',
                value: 1
            },
            {
                type: 'buff',
                buffType: 'health',
                troop: 'bard',
                value: 2
            },
            {
                type: 'buff',
                buffType: 'regen',
                troop: 'bard',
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
            {
                type: 'buff',
                buffType: 'attackSpeed',
                troop: 'bard',
                value: 0.25
            },
            {
                type: 'buff',
                buffType: 'speed',
                troop: 'bard',
                value: 0.25
            },
            {
                type: 'buff',
                buffType: 'ap',
                troop: 'bard',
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
            imageMode(CENTER);
            const cut2 = UNLOCK_OBJECTS.scroll;
            const scaleFactor2 = 32 / cut2.w;
            const dest2W = cut2.w * scaleFactor2;
            const dest2H = cut2.h * scaleFactor2;
            if (typeof unlockSprites !== 'undefined' && unlockSprites && unlockSprites.width > 0) {
                image(unlockSprites, 0, 0, dest2W, dest2H, cut2.x, cut2.y, cut2.w, cut2.h);
            }
            const cut = TROOP_OBJECTS.wand;
            const scaleFactor = 60 / cut.w;
            const destW = cut.w * scaleFactor;
            const destH = cut.h * scaleFactor;
            rotate(Math.PI / 4);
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
            const cut = TROOP_OBJECTS.dragon;
            const scaleFactor = 42 / cut.w;
            const destW = cut.w * scaleFactor;
            const destH = cut.h * scaleFactor;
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
            const cut = TROOP_OBJECTS.brawler;
            const scaleFactor = 48 / cut.w;
            const destW = cut.w * scaleFactor;
            const destH = cut.h * scaleFactor;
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
            const cut = UNLOCK_OBJECTS.glove;
            const scaleFactor = 32 / cut.w;
            const destW = cut.w * scaleFactor;
            const destH = cut.h * scaleFactor;
            imageMode(CENTER);
            if (typeof unlockSprites !== 'undefined' && unlockSprites && unlockSprites.width > 0) {
                image(unlockSprites, 0, 0, destW, destH, cut.x, cut.y, cut.w, cut.h);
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
            const cut = TROOP_OBJECTS.brawler;
            const scaleFactor = 48 / cut.w;
            const destW = cut.w * scaleFactor;
            const destH = cut.h * scaleFactor;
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
            const cut = TROOP_OBJECTS.rifleman;
            const scaleFactor = 50 / cut.w;
            const destW = cut.w * scaleFactor;
            const destH = cut.h * scaleFactor;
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
            const cut = TROOP_OBJECTS.sword;
            const cut2 = TROOP_OBJECTS.pistol;
            const scaleFactor = 56 / cut.w;
            const destW = cut.w * scaleFactor;
            const destH = cut.h * scaleFactor;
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
			const cut = TROOP_OBJECTS.steam_wrench;
            const scaleFactor = 56 / cut.w;
            const destW = cut.w * scaleFactor;
            const destH = cut.h * scaleFactor;
            imageMode(CENTER);
            if (typeof attackSprites !== 'undefined' && attackSprites && attackSprites.width > 0) {
                image(attackSprites, 1, 4, destW, destH, cut.x, cut.y, cut.w, cut.h);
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
			const cut = TROOP_OBJECTS.bullet;
            const scaleFactor = 36 / cut.w;
            const destW = cut.w * scaleFactor;
            const destH = cut.h * scaleFactor;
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
            const cut = TROOP_OBJECTS.inventor;
            const scaleFactor = 46 / cut.w;
            const destW = cut.w * scaleFactor;
            const destH = cut.h * scaleFactor;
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
            const cut = TROOP_OBJECTS.sword;
            const cut2 = TROOP_OBJECTS.pistol;
            const scaleFactor = 56 / cut.w;
            const destW = cut.w * scaleFactor;
            const destH = cut.h * scaleFactor;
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
			const cut = TROOP_OBJECTS.steam_wrench;
            const scaleFactor = 56 / cut.w;
            const destW = cut.w * scaleFactor;
            const destH = cut.h * scaleFactor;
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
			const cut = TROOP_OBJECTS.fireball;
            const scaleFactor = 21 / cut.w;
            const destW = cut.w * scaleFactor;
            const destH = cut.h * scaleFactor;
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
            const cut = TROOP_OBJECTS.steam_rifle;
            const scaleFactor = 48 / cut.w;
            const destW = cut.w * scaleFactor;
            const destH = cut.h * scaleFactor;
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
                troop: 'jetpackGuy',
                value: {
                    weapon: 'rifle',
                    offset: new Position(22, 30),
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
            const cut = TROOP_OBJECTS.inventor;
            const scaleFactor = 46 / cut.w;
            const destW = cut.w * scaleFactor;
            const destH = cut.h * scaleFactor;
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
            },
            {
                type: 'buff',
                buffType: 'speed',
                troop: 'jetpackGuy',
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
            const cut = TROOP_OBJECTS.brawler;
            const scaleFactor = 48 / cut.w;
            const destW = cut.w * scaleFactor;
            const destH = cut.h * scaleFactor;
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
            {
                type: 'buff',
                buffType: 'armor',
                troop: 'jetpackGuy',
                value: 2
            },
            {
                type: 'buff',
                buffType: 'speed',
                troop: 'jetpackGuy',
                value: 1
            },
            {
                type: 'buff',
                buffType: 'health',
                troop: 'jetpackGuy',
                value: 4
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
			const cut = TROOP_OBJECTS.steam_wrench;
            const scaleFactor = 56 / cut.w;
            const destW = cut.w * scaleFactor;
            const destH = cut.h * scaleFactor;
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
            const cut = UNLOCK_OBJECTS.spyglass;
            const scaleFactor = 32 / cut.w;
            const destW = cut.w * scaleFactor;
            const destH = cut.h * scaleFactor;
            imageMode(CENTER);
            if (typeof unlockSprites !== 'undefined' && unlockSprites && unlockSprites.width > 0) {
                image(unlockSprites, 0, 0, destW, destH, cut.x, cut.y, cut.w, cut.h);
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
            },
            {
                type: 'unlockSquad',
                value: 'jetpack_guy_squad'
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
			const cut = TROOP_OBJECTS.bullet;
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
            const cut = TROOP_OBJECTS.inventor;
            const scaleFactor = 46 / cut.w;
            const destW = cut.w * scaleFactor;
            const destH = cut.h * scaleFactor;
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
			const cut = TROOP_OBJECTS.bullet;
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

    // ENEMY
    // lvl 0
    goblinTribes: {
        name: 'Goblin Tribes',
        cost: 1,
        enemy: true,
        icon: new Visual(function (cols) {
			fill(255, 0, 0);
            noStroke();
            ellipse(0, 0, 42);
        }),
        treeIcon: new Visual(function (cols) {
			fill(255, 0, 0);
            noStroke();
            ellipse(0, 0, 48);
        }),
        treeColor: [155, 45, 45],
        treeName: 'Enemy',
        effects: [
            {
                type: 'unlockSquad',
                value: 'goblin_squad'
            },
            {
                type: 'unlockSquad',
                value: 'hobgoblin_squad'
            }
        ]
    },
    // lvl 1
    crudeWeapons: {
        name: 'Crude Weapons',
        cost: 1,
        enemy: true,
        parentNode: 'goblinTribes',
        icon: new Visual(function (cols) {
			fill(255, 0, 0);
            noStroke();
            ellipse(0, 0, 42);
        }),
        effects: [
            {
                type: 'unlockSquad',
                value: 'goblin_archer_squad'
            }
        ]
    },
    tribalEndurance: {
        name: 'Tribal Endurance',
        cost: 1,
        enemy: true,
        parentNode: 'goblinTribes',
        icon: new Visual(function (cols) {
			fill(255, 0, 0);
            noStroke();
            ellipse(0, 0, 42);
        }),
        effects: [
            {
                type: 'buff',
                buffType: 'health',
                troop: 'goblin',
                value: 2
            },
            {
                type: 'buff',
                buffType: 'health',
                troop: 'goblin_archer',
                value: 2
            },
        ]
    },
    brutishLeaders: {
        name: 'Brutish Leaders',
        cost: 1,
        enemy: true,
        parentNode: 'goblinTribes',
        icon: new Visual(function (cols) {
			fill(255, 0, 0);
            noStroke();
            ellipse(0, 0, 42);
        }),
        effects: [
            {
                type: 'buff',
                buffType: 'health',
                troop: 'hobgoblin',
                value: 5
            },
            {
                type: 'buff',
                buffType: 'armor',
                troop: 'hobgoblin',
                value: 1
            },
        ]
    },
    warbands: {
        name: 'Warbands',
        cost: 1,
        enemy: true,
        parentNode: 'goblinTribes',
        icon: new Visual(function (cols) {
			fill(255, 0, 0);
            noStroke();
            ellipse(0, 0, 42);
        }),
        effects: [
            {
                type: 'squadCost',
                squad: 'goblin_squad',
                value: -0.1,
                percent: true
            },
            {
                type: 'squadCost',
                squad: 'goblin_archer_squad',
                value: -0.1,
                percent: true
            },
        ]
    },
    // lvl 2
    scavengedWeapons: {
        name: 'Scavenged Weapons',
        cost: 1,
        enemy: true,
        parentNode: 'crudeWeapons',
        icon: new Visual(function (cols) {
			fill(255, 0, 0);
            noStroke();
            ellipse(0, 0, 42);
        }),
        effects: [
            {
                type: 'buff',
                buffType: 'ap',
                troop: 'hobgoblin',
                value: 1
            },
            {
                type: 'buff',
                buffType: 'ap',
                troop: 'goblin',
                value: 1
            },
            {
                type: 'buff',
                buffType: 'ap',
                troop: 'goblin_archer',
                value: 1
            }
        ]
    },
    peltArmor: {
        name: 'Pelt Armor',
        cost: 1,
        enemy: true,
        parentNode: 'tribalEndurance',
        icon: new Visual(function (cols) {
			fill(255, 0, 0);
            noStroke();
            ellipse(0, 0, 42);
        }),
        effects: [
            {
                type: 'buff',
                buffType: 'armor',
                troop: 'goblin',
                value: 1
            },
            {
                type: 'buff',
                buffType: 'armor',
                troop: 'goblin_archer',
                value: 1
            },
            {
                type: 'buff',
                buffType: 'armor',
                troop: 'hobgoblin',
                value: 1
            },
        ]
    },
    packTactics: {
        name: 'Pack Tactics',
        cost: 1,
        enemy: true,
        parentNode: 'tribalEndurance',
        icon: new Visual(function (cols) {
			fill(255, 0, 0);
            noStroke();
            ellipse(0, 0, 42);
        }),
        effects: [
            {
                type: 'buff',
                buffType: 'attackSpeed',
                troop: 'hobgoblin',
                value: 0.1
            },
            {
                type: 'buff',
                buffType: 'attackSpeed',
                troop: 'goblin',
                value: 0.1
            },
            {
                type: 'buff',
                buffType: 'attackSpeed',
                troop: 'goblin_archer',
                value: 0.1
            }
        ]
    },
    wraiths: {
        name: 'Wraiths',
        cost: 1,
        enemy: true,
        parentNode: 'brutishLeaders',
        icon: new Visual(function (cols) {
			fill(255, 0, 0);
            noStroke();
            ellipse(0, 0, 42);
        }),
        effects: [
            {
                type: 'unlockSquad',
                value: 'reaper_squad'
            }
        ]
    },
    raiseDead: {
        name: 'Raise Dead',
        cost: 1,
        enemy: true,
        parentNode: 'warbands',
        icon: new Visual(function (cols) {
			fill(255, 0, 0);
            noStroke();
            ellipse(0, 0, 42);
        }),
        effects: [
            {
                type: 'unlockSquad',
                value: 'skeleton_squad'
            },
            {
                type: 'unlockSquad',
                value: 'skeleton_archer_squad'
            }
        ]
    },
    // lvl 3
    roughForging: {
        name: 'Rough Forging',
        cost: 1,
        enemy: true,
        parentNode: 'scavengedWeapons',
        icon: new Visual(function (cols) {
			fill(255, 0, 0);
            noStroke();
            ellipse(0, 0, 42);
        }),
        effects: [
            {
                type: 'weapon',
                index: 0,
                troop: 'goblin',
                value: {
                    weapon: 'enemySword',
                    offset: new Position(26.6, -8),
                    startingAngle: 0,
                    turnRange: [-Math.PI, Math.PI]
                }
            }
        ]
    },
    carapaceArmor: {
        name: 'Carapace Armor',
        cost: 1,
        enemy: true,
        parentNode: 'peltArmor',
        icon: new Visual(function (cols) {
			fill(255, 0, 0);
            noStroke();
            ellipse(0, 0, 42);
        }),
        effects: [
            {
                type: 'buff',
                buffType: 'armor',
                troop: 'skeleton',
                value: 1
            },
            {
                type: 'buff',
                buffType: 'armor',
                troop: 'skeleton_archer',
                value: 1
            },
            {
                type: 'buff',
                buffType: 'armor',
                troop: 'goblin',
                value: 1
            },
            {
                type: 'buff',
                buffType: 'armor',
                troop: 'goblin_archer',
                value: 1
            },
            {
                type: 'buff',
                buffType: 'armor',
                troop: 'hobgoblin',
                value: 1
            },
        ]
    },
    bloodthirst: {
        name: 'Bloodthirst',
        cost: 1,
        enemy: true,
        parentNode: 'wraiths',
        icon: new Visual(function (cols) {
			fill(255, 0, 0);
            noStroke();
            ellipse(0, 0, 42);
        }),
        effects: [
            {
                type: 'buff',
                buffType: 'attackSpeed',
                troop: 'reaper',
                value: 0.2
            },
        ]
    },
    harvestingBlades: {
        name: 'Harvesting Blades',
        cost: 1,
        enemy: true,
        parentNode: 'wraiths',
        icon: new Visual(function (cols) {
			fill(255, 0, 0);
            noStroke();
            ellipse(0, 0, 42);
        }),
        effects: [
            {
                type: 'buff',
                buffType: 'ap',
                troop: 'reaper',
                value: 2
            },
        ]
    },
    reinforcedBones: {
        name: 'Reinforced Bones',
        cost: 1,
        enemy: true,
        parentNode: 'raiseDead',
        icon: new Visual(function (cols) {
			fill(255, 0, 0);
            noStroke();
            ellipse(0, 0, 42);
        }),
        effects: [
            {
                type: 'buff',
                buffType: 'armor',
                troop: 'skeleton',
                value: 2
            },
            {
                type: 'buff',
                buffType: 'armor',
                troop: 'skeleton_archer',
                value: 2
            },
        ]
    },
    deathlessMarch: {
        name: 'Deathless March',
        cost: 1,
        enemy: true,
        parentNode: 'raiseDead',
        icon: new Visual(function (cols) {
			fill(255, 0, 0);
            noStroke();
            ellipse(0, 0, 42);
        }),
        effects: [
            {
                type: 'buff',
                buffType: 'speed',
                troop: 'skeleton',
                value: 0.2
            },
            {
                type: 'buff',
                buffType: 'speed',
                troop: 'skeleton_archer',
                value: 0.2
            },
        ]
    },
    // lvl 4
    goblinLords: {
        name: 'Goblin Lords',
        cost: 1,
        enemy: true,
        parentNode: 'roughForging',
        icon: new Visual(function (cols) {
			fill(255, 0, 0);
            noStroke();
            ellipse(0, 0, 42);
        }),
        effects: [
            {
                type: 'buff',
                buffType: 'health',
                troop: 'hobgoblin',
                value: 20
            },
            {
                type: 'buff',
                buffType: 'armor',
                troop: 'hobgoblin',
                value: 2
            },
            {
                type: 'buff',
                buffType: 'ap',
                troop: 'hobgoblin',
                value: 1
            }
        ]
    },
    embodimentDeath: {
        name: 'Embodiment of Death',
        cost: 1,
        enemy: true,
        parentNode: 'bloodthirst',
        icon: new Visual(function (cols) {
			fill(255, 0, 0);
            noStroke();
            ellipse(0, 0, 42);
        }),
        effects: [
            {
                type: 'rename',
                renameType: 'troop',
                id: 'reaper',
                value: 'Reaper',
                hidden: true
            },
            {
                type: 'rename',
                renameType: 'squad',
                id: 'reaper_squad',
                value: 'Reapers',
                hidden: true
            },
            {
                type: 'buff',
                buffType: 'speed',
                troop: 'reaper',
                value: 0.5
            },
            {
                type: 'buff',
                buffType: 'attackSpeed',
                troop: 'reaper',
                value: 0.5
            },
            {
                type: 'buff',
                buffType: 'armor',
                troop: 'reaper',
                value: 2
            }
        ]
    },
    boneKnights: {
        name: 'Bone Knights',
        cost: 1,
        enemy: true,
        parentNode: 'reinforcedBones',
        icon: new Visual(function (cols) {
			fill(255, 0, 0);
            noStroke();
            ellipse(0, 0, 42);
        }),
        effects: [
            {
                type: 'rename',
                renameType: 'troop',
                id: 'skeleton',
                value: 'Bone Knight',
                hidden: true
            },
            {
                type: 'rename',
                renameType: 'squad',
                id: 'skeleton_squad',
                value: 'Bone Knights',
                hidden: true
            },
            {
                type: 'buff',
                buffType: 'speed',
                troop: 'skeleton',
                value: 0.1
            },
            {
                type: 'buff',
                buffType: 'health',
                troop: 'skeleton',
                value: 5
            },
            {
                type: 'buff',
                buffType: 'armor',
                troop: 'skeleton',
                value: 1
            },
            {
                type: 'buff',
                buffType: 'ap',
                troop: 'skeleton',
                value: 1
            },
            {
                type: 'buff',
                buffType: 'health',
                troop: 'skeleton_archer',
                value: 4
            },
        ]
    }
};