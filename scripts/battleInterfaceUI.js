// Goals:
// Currency
// Troops (images)
// Current Wave
// Wave time
// Pause / speed (done)
// Call squad UI (Shows Squad stats) (done)

const BOTTOM_BAR = ["Troops", "Upgrades", "Abilities", "Settings"];
let TASKBAR_BUTTONS = {
    imperial: {
    primary: { x: 640, y: 240, w: 146, h: 56 },
        hover: { x: 800, y: 240, w: 146, h: 56 }
    },
    spiritbound: {
        primary: { x: 960, y: 240, w: 146, h: 56 },
        hover: { x: 1120, y: 240, w: 146, h: 56 }
    },
    steampunk: {
        primary: { x: 960, y: 176, w: 146, h: 56 },
        hover: { x: 1120, y: 176, w: 146, h: 56 }
    }
};

const FACTION_BAR_COLORS = {
    imperial: [90, 20, 20],     // Red & Gold theme (using a rich red base)
    spiritbound: [20, 50, 45],  // Green & Pink theme (using a deep green base)
    steampunk: [25, 40, 70]      // Dark Blue & Gold theme (using a deep dark blue base)
};

// controls for the game 
const CONTROLS = [
    { keys: "[W A S D]", action: "Move the camera (Up, Left, Down, Right)" },
    { keys: "[C]", action: "Left click at the cursor (select, place troops, use abilities)" },
    { keys: "[V]", action: "Right click at the cursor (move the selected squad)" },
    { keys: "[Space]", action: "Pause / resume game" },
    { keys: "[Esc]", action: "Clear selection, or open/close the continue popup (exit the battle)" },
    { keys: "[Tab]", action: "Switch tab: Troops, Upgrades, Abilities, Settings" },
    { keys: "[+] / [-]", action: "Speed the game up / slow it down" },
    { keys: "[1 - 0]", action: "Pick card 1-10 in the current tab (in Settings, toggles that option)" },
    { keys: "[Shift] + [1 - 0]", action: "Pick card 11-20 in the current tab" },
    { keys: "[5] in Settings", action: "Exit Game: open the popup to leave the battle" },
    { keys: "[E]", action: "Open/close the continue popup" }
];

/**
 * Utility bar across the bottom of the battle screen: currency, squad cards, wave time
 * with a pause button, and the current wave.
 */
class BattleInterfaceUI {
    /**
     * @param {{colors: number[]}} team team whose colors the squad cards are drawn in
     * @param {GameScreen} game          game whose pause/speed state the buttons control
     */
    constructor(team, game) {
        this.team = team;
        this.game = game;
        this.barHeight = 60;
        this.barY = BASE_RES_Y - this.barHeight; // top edge of the bar
        this.bottomBar = 0;

        // Placeholders until the game has real state for these
        this.currency = (2000 + saveData.startingCurrency[gameState.faction.id]) * gameState.economyMultiplier * (gameState.debugMode ? 100 : 1);
        this.wave = 1;
        this.waveTime = 0; // seconds left in the wave

        // Squad cards
        this.cardSize = 44;
        this.cardGap = 10;
        this.cardsX = 175;
        this.cardY = this.barY + (this.barHeight - this.cardSize) / 2;
        this.selectedSquadBase = null; // SquadBase of the clicked card
        this.iconScale = 44;          // troop visuals are about 64px, the card is 44px

        // Pause button, to the right of the time
        this.pauseWidth = 40;
        this.pauseHeight = 38;
        this.pauseX = BASE_RES_X - 200;
        this.pauseY = this.barY + (this.barHeight - this.pauseHeight) / 2;

        // Speed button, to the right of the pause button. Cycles through speeds
        this.speeds = [0.5, 1, 2, 3];
        this.speedWidth = 40;
        this.speedHeight = this.pauseHeight;
        this.speedX = this.pauseX + this.cardSize + this.cardGap;
        this.speedY = this.pauseY;

        this.nextWaveX = this.pauseX - this.cardSize - this.cardGap;

        // Squad stats panel, top right below the taskbar. Shows game.selectedSquad (clicked on
        // the map) if set, otherwise this.selectedSquadBase (clicked card)
        this.statsWidth = 270;
        this.statsX = BASE_RES_X - this.statsWidth - 10;
        this.statsY = 70;
        this.statsPadding = 12;
        // worked out each frame from the content
        this.statsHeight = 0;
        this.statsTitleHeight = 26;
        this.statsLineHeight = 18;
        // one unit type: icon, name/count, stats line, weapon line
        this.statsRowHeight = 58;
        this.statsIconBox = 36;
        this.statsIconScale = 0.45;
        this.statsCloseSize = 20;
        this.cards = (typeof squadBases !== 'undefined' ? Object.values(squadBases) : []).filter(s => !s.base).sort((a, b) => a.cost - b.cost);
        this.upgrades = (typeof upgrades !== 'undefined' ? Object.values(upgrades) : []).sort((a, b) => a.cost - b.cost);
        this.abilities = (typeof abilities !== 'undefined' ? Object.values(abilities) : []).sort((a, b) => a.cost - b.cost);
        if (!gameState.debugMode) {
            this.cards = this.cards.filter(s => s.faction === gameState.faction.id && saveData.squadUnlocks.has(s.id));
            this.abilities = this.abilities.filter(s => s.faction === gameState.faction.id && saveData.abilityUnlocks.has(s.id));
        } else {
            this.cards = this.cards.filter(s => s.faction !== 'enemy_faction');
        }

        // Controles panel in the setting tab
        this.showControls = false;
        
        this.options = [
        {
              name: "Hide Grass",
              icon: new Visual(function (cols) {
				            const base = BASES.grassTuft2;
                    let cut = MAP_OBJECTS.grassTuft2;
                    let scaleFactor = 36 / (base.baseW / 1.2);
                    push();
                    imageMode(CENTER);
                    let destW = cut.w * scaleFactor;
                    let destH = cut.h * scaleFactor;
                    if (typeof mapSprites !== 'undefined' && mapSprites && mapSprites.width > 0) {
                        image(mapSprites, -base.baseOffset.x * scaleFactor + 3, -base.baseOffset.y * scaleFactor + 6, destW, destH, cut.x, cut.y, cut.w, cut.h);
                    }
                    pop()
                }),
                onClick: () => {
                    gameState.hideSmall = !gameState.hideSmall;
                },
                selected: () => gameState.hideSmall
            },
            {
                name: "Show Seed",
                icon: new Visual(function (cols) {
                    let shield = BUTTON_OBJECTS.shieldEmblem;
                    imageMode(CENTER);
                    let scale = 36 / shield.h;
                    image(buttonSprites,
                        0, 0, shield.w * scale, shield.h * scale,
                        shield.x, shield.y, shield.w, shield.h);
                }),
                onClick: () => {
                    gameState.showSeed = !gameState.showSeed;
                },
                selected: () => gameState.showSeed
            },
            {
                name: "Show Ruler",
                icon: new Visual(function (cols) {
                    stroke(255);
                    noFill()
                    strokeWeight(1);
                    rectMode(CENTER);
                    rect(0, -10, 32, 12);
                    for (let i = 12; i >= -12; i -= 4) {
                        line(i, -16, i, -13);
                    }
                }),
                onClick: () => {
                    gameState.ruler = !gameState.ruler;
                },
                selected: () => gameState.ruler
            },
            {
              name: "Controls",
              icon: new Visual(function (cols) {
                stroke(255);
                noFill();
                strokeWeight(1);
                rectMode(CENTER);
                rect(0, -8, 24, 16, 3);
                noStroke();
                fill(255);
                textAlign(CENTER, CENTER);
                textSize(10);
                text("W", 0, -8);
            }),
            onClick: () => {
            this.showControls = !this.showControls;
            console.log("showControls:", this.showControls);
          },
          selected: () => this.showControls
        },
        {
            name: "Exit Game",
            icon: new Visual(function (cols) {
                stroke(255);
                noFill();
                strokeWeight(2);
                rectMode(CENTER);
                rect(-5, 0, 14, 22, 2);      // door
                line(0, 0, 14, 0);           // arrow
                line(10, -4, 14, 0);
                line(10, 4, 14, 0);
            }),
            // Same as pressing Esc: opens the continue popup, and leaving from it forfeits the battle
            onClick: () => {
                this.game.selectedSquad = null;
                this.selectedSquadBase = null;
                this.selectedAbility = null;
                this.game.showContinuePopup = !this.game.showContinuePopup;
                this.game.removeVP = true;
                if (!this.game.showContinuePopup) {
                    cursor(ARROW);
                }
            },
            selected: () => false
        },
        ]
        if (gameState.debugMode) {
            this.options.push(...[
                {
                    name: "Show Hitboxes",
                    icon: new Visual(function (cols) {
                        stroke(255, 255, 255, 75);
                        fill(150, 150, 150, 75)
                        strokeWeight(1);
                        rectMode(CENTER);
                        rect(0, 0, 32, 32);
                        stroke(0, 0, 255);
                        fill(0, 0, 255, 75);
                        rect(0, 2, 10, 28);
                        stroke(255, 0, 0);
                        fill(255, 0, 0, 75);
                        rect(0, 14, 10, 4);
                    }),
                    onClick: () => {
                        gameState.hitBoxes = !gameState.hitBoxes;
                    },
                    selected: () => gameState.hitBoxes
                },
                {
                    name: "Spawn Enemy",
                    icon: new Visual(function (cols) {
                        if (typeof buttonSprites !== 'undefined' && buttonSprites) {
                            let gemDef;
                            if (gameState.faction.id === "imperial") gemDef = BUTTON_OBJECTS.imperialGem;
                            else if (gameState.faction.id === "spiritbound") gemDef = BUTTON_OBJECTS.spiritGem;
                            else if (gameState.faction.id === "steampunk") gemDef = BUTTON_OBJECTS.steamGem;
                            imageMode(CENTER);
                            if (gemDef) {
                                let drawH = 36;
                                let drawW = (gemDef.w / gemDef.h) * drawH; // scale to fit nicely in card slot
                                image(buttonSprites,
                                    0, 0, drawW, drawH,
                                    gemDef.x, gemDef.y, gemDef.w, gemDef.h);
                            }
                        }
                    }),
                    onClick: () => {
                        gameState.spawnEnemy = !gameState.spawnEnemy;
                    },
                    selected: () => gameState.spawnEnemy
                }
            ])
        }
        this.btnWidth = 100;
        this.btnHeight = 44;
    }

    /**
     * Squad types to show a card for
     * @returns {SquadBase[]}
     */
    getCards() {
        return typeof squadBases !== 'undefined' ? Object.values(squadBases) : [];
    }

    /**
     * Draw the bar
     */
    draw() {
        if (typeof pixelFont !== 'undefined' && pixelFont) {
            textFont(pixelFont);
        }
        this.drawTopBar();
        // RULER
        if (gameState.ruler) {
            push();
            let txt = '10';
            let length = 10 * camera.zoom;
            while (length < 50) {
                length *= 10;
                txt += '0'
            }
            strokeWeight(2);
            stroke(255);
            let x = 1;
            while(x < BASE_RES_X) {
                line(x, this.barY - 1, x, this.barY - 9);
                x += length;
            }
            line(0, this.barY - 1, BASE_RES_X, this.barY - 1);
            fill(255);
            strokeWeight(0)
            textAlign(CENTER, CENTER);
            textSize(12);
            drawingContext.shadowOffsetX = 0;
            drawingContext.shadowOffsetY = 0;
            drawingContext.shadowBlur = 8;
            drawingContext.shadowColor = "rgba(0, 0, 0, 0.8)";
            text(txt, length / 2, this.barY - 9);
            pop();
        }

        // BOTTOM BAR
        let anyHovered = false;
        const midY = this.barY + this.barHeight / 2;

        let factionKey = (gameState.faction?.id || "imperial").toLowerCase();
        let barColor = FACTION_BAR_COLORS[factionKey] || FACTION_BAR_COLORS.imperial;

        noStroke();
        fill(barColor[0], barColor[1], barColor[2]);
        rect(0, this.barY, BASE_RES_X, this.barHeight);

        fill(255);
        textSize(11);

        // Currency, left
        textAlign(LEFT, CENTER);
        if ((this.selectedSquadBase && this.currency < this.selectedSquadBase.cost) || (this.selectedAbility && this.currency < this.selectedAbility.cost)) {
            fill(255, 64, 64);
        }
        text("Gold: " + Math.round(this.currency).toLocaleString('en-US'), 15, midY);
        fill(255);
        // Wave time, middle
        textAlign(RIGHT, CENTER);
        text(this.formatTime(this.waveTime), BASE_RES_X - 15, midY + 10);

        // Current wave, right
        textAlign(RIGHT, CENTER);
        text("Wave " + this.wave, BASE_RES_X - 15, midY - 10);

        // Squad cards
        // const cards = this.getCards();
        // for (let i = 0; i < cards.length; i++) {
        //     if (this.drawCard(cards[i], this.cardX(i))) {
        //         anyHovered = true;
        //     }
        // }
        switch (this.bottomBar) {
            case 0: // Troops
                for (let i = 0; i < this.cards.length; i++) {
                    if (this.drawCard(this.cards[i], this.cardX(i))) {
                        anyHovered = true;
                    }
                }
                break;
            case 1: // Upgrades
                for (let i = 0; i < this.upgrades.length; i++) {
                    if (this.drawUpgradeCard(this.upgrades[i], this.cardX(i))) {
                        anyHovered = true;
                    }
                }
                break;
            case 2: // Abilities
                for (let i = 0; i < this.abilities.length; i++) {
                    if (this.drawAbilityCard(this.abilities[i], this.cardX(i))) {
                        anyHovered = true;
                    }
                }
                break;
            case 3: // Settings
                for (let i = 0; i < this.options.length; i++) {
                    if (this.drawOptionCard(this.options[i], this.cardX(i))) {
                        anyHovered = true;
                    }
                }
                break;
        }

        // Pause button
        if (this.drawNextWaveButton()) {
            anyHovered = true;
        }

        // Pause button
        if (this.drawPauseButton()) {
            anyHovered = true;
        }

        // Speed button
        if (this.drawSpeedButton()) {
            anyHovered = true;
        }

        // Squad stats panel
        if (this.selectedAbility)
            this.drawAbilityStats();
        else
            this.drawSquadStats();


        // Controls panel (Settings tab > Controls)
        if (this.showControls) {
            this.drawControlsPanel();
        }

        // Only set the hand here, so the rest of the screen keeps its own cursor
        if (anyHovered) {
            cursor(HAND);
        }
    }

    drawTopBar() {
        noStroke();
        let factionKey = (gameState.faction?.id || "imperial").toLowerCase();
        let barColor = FACTION_BAR_COLORS[factionKey] || FACTION_BAR_COLORS.imperial;

        noStroke();
        fill(barColor[0], barColor[1], barColor[2]);
        rect(0, 0, BASE_RES_X, this.barHeight); // (or rect(0, this.barY, BASE_RES_X, this.barHeight) for the bottom bar)

        // Taskbar buttons
        for (let i = 0; i < BOTTOM_BAR.length; i++) {
            this.drawButton(BOTTOM_BAR[i], 15 + i * (this.btnWidth + this.cardGap), i);
        }

        // Display selected option
        if (gameState.debugMode || gameState.showSeed) {
            let y = this.barHeight / 2 - 10;
            textSize(15);
            strokeWeight(0);
            textAlign(RIGHT, CENTER);
            if (gameState.showSeed) {
                text(`Seed: ${gameState.seed}`, BASE_RES_X - 15, y);
                y += 20;
            }
            if (gameState.debugMode) {
                textStyle(ITALIC);
                text(`Debug Mode`, BASE_RES_X - 15, y);
                textStyle(NORMAL);
            }
        }
        if (mode.paused) {
            mode.drawPausedOverlay();
        }
    }

    /**
     * Draw top button
     * @param {string} label    text
     * @param {number} x        top corner
     * @param {number} i        index in array
     */
    drawButton(label, x, i) {
        const y = this.cardY - this.barY;
        const selected = this.bottomBar === i;
        const hovered = (scaledMouse.x >= x &&
            scaledMouse.x <= x + this.btnWidth &&
            scaledMouse.y >= y &&
            scaledMouse.y <= y + this.btnHeight) || selected;

        if (hovered) {
            cursor(HAND);
        }

        // Get current faction key safely
        let factionKey = (gameState.faction?.id || "imperial").toLowerCase();
        let buttonSet = TASKBAR_BUTTONS[factionKey] || TASKBAR_BUTTONS.imperial;
        let spriteRect = hovered ? buttonSet.hover : buttonSet.primary;

        // Draw the custom button sprite if buttonSprites is loaded
        if (typeof buttonSprites !== 'undefined' && buttonSprites) {
            imageMode(CORNER);
            image(
                buttonSprites,
                x, y, this.btnWidth, this.cardSize, // Destination on screen
                spriteRect.x, spriteRect.y, spriteRect.w, spriteRect.h // Source in spritesheet
            );
        } else {
            // Fallback if sprite sheet isn't loaded yet
            fill(hovered ? 120 : 80, 150, 100);
            stroke(selected ? 255 : 150);
            rect(x, y, this.btnWidth, this.cardSize, 5);
        }

        // Draw button text label on top
        noStroke();
        fill(255);
        textAlign(CENTER, CENTER);
        textSize(10);
        text(label, x + this.btnWidth / 2, y + this.cardSize / 2);
    }


    /**
     * Draw one squad card
     * @param {SquadBase} squadBase squad type this card is for
     * @param {number} x            left edge of the card
     * @returns {boolean}           true if the mouse is over the card
     */
    drawCard(squadBase, x) {
        const hovered = this.isOver(x, this.cardY, this.cardSize, this.cardSize);
        const selected = this.selectedSquadBase === squadBase;

        let factionKey = (gameState.faction?.id || "imperial").toLowerCase();
        let baseColor = FACTION_BAR_COLORS[factionKey] || FACTION_BAR_COLORS.imperial;

        // Lighter than the bar normally, even brighter when hovered
        let r = hovered ? baseColor[0] + 70 : baseColor[0] + 35;
        let g = hovered ? baseColor[1] + 70 : baseColor[1] + 35;
        let b = hovered ? baseColor[2] + 70 : baseColor[2] + 35;

        fill(r, g, b);
        stroke(selected ? 255 : 150);
        strokeWeight(1);
        rect(x, this.cardY, this.cardSize, this.cardSize, 5);
        this.drawIcon(squadBase, x + this.cardSize / 2, this.cardY + this.cardSize / 2 - 4);

        // Cost along the bottom of the card
        noStroke();
        fill(255);
        textAlign(CENTER, CENTER);
        textSize(8);
        text(squadBase.cost, x + this.cardSize / 2, this.cardY + this.cardSize - 8);

        strokeWeight(1);
        return hovered;
    }

    /**
     * Draw one Upgrade card
     * @param {Upgrade} upgrade    upgrade this card is for
     * @param {number} x            left edge of the card
     * @returns {boolean}           true if the mouse is over the card
     */
    drawUpgradeCard(upgrade, x) {
        const hovered = this.isOver(x, this.cardY, this.cardSize, this.cardSize);
        const selected = this.selectedUpgrade === upgrade;

        let factionKey = (gameState.faction?.id || "imperial").toLowerCase();
        let baseColor = FACTION_BAR_COLORS[factionKey] || FACTION_BAR_COLORS.imperial;

        // Lighter than the bar normally, even brighter when hovered
        let r = hovered ? baseColor[0] + 70 : baseColor[0] + 35;
        let g = hovered ? baseColor[1] + 70 : baseColor[1] + 35;
        let b = hovered ? baseColor[2] + 70 : baseColor[2] + 35;

        fill(r, g, b);
        stroke(selected ? 255 : 150);
        strokeWeight(1);
        rect(x, this.cardY, this.cardSize, this.cardSize, 5);

        this.drawUpgradeIcon(upgrade, x + this.cardSize / 2, this.cardY + this.cardSize / 2 - 4);

        return hovered;
    }

    /**
     * Draw one ability card
     * @param {Ability} ability     ability this card is for
     * @param {number} x            left edge of the card
     * @returns {boolean}           true if the mouse is over the card
     */
    drawAbilityCard(ability, x) {
        const hovered = this.isOver(x, this.cardY, this.cardSize, this.cardSize);
        const selected = this.selectedAbility === ability;

        let factionKey = (gameState.faction?.id || "imperial").toLowerCase();
        let baseColor = FACTION_BAR_COLORS[factionKey] || FACTION_BAR_COLORS.imperial;

        // Lighter than the bar normally, even brighter when hovered
        let r = hovered ? baseColor[0] + 70 : baseColor[0] + 35;
        let g = hovered ? baseColor[1] + 70 : baseColor[1] + 35;
        let b = hovered ? baseColor[2] + 70 : baseColor[2] + 35;

        fill(r, g, b);
        stroke(selected ? 255 : 150);
        strokeWeight(1);
        rect(x, this.cardY, this.cardSize, this.cardSize, 5);

        this.drawAbilityIcon(ability, x + this.cardSize / 2, this.cardY + this.cardSize / 2 - 4);

        // Cost along the bottom of the card
        noStroke();
        fill(255);
        textAlign(CENTER, CENTER);
        textSize(8);
        let cy = this.cardY + this.cardSize - 8;
        const txt = ability.iconText;
        if (textWidth(txt) > this.cardSize) {
            cy -= 5;
            textWrap(WORD);
        }
        text(txt, x, cy, this.cardSize);
        return hovered;
    }

    /**
     * Draw one option card
     * @param {Object} option   ability this card is for
     * @param {number} x        left edge of the card
     * @returns {boolean}       true if the mouse is over the card
     */
    drawOptionCard(option, x) {
        const hovered = this.isOver(x, this.cardY, this.cardSize, this.cardSize);
        const selected = option.selected();

        let factionKey = (gameState.faction?.id || "imperial").toLowerCase();
        let baseColor = FACTION_BAR_COLORS[factionKey] || FACTION_BAR_COLORS.imperial;

        // Lighter than the bar normally, even brighter when hovered
        let r = hovered ? baseColor[0] + 70 : baseColor[0] + 35;
        let g = hovered ? baseColor[1] + 70 : baseColor[1] + 35;
        let b = hovered ? baseColor[2] + 70 : baseColor[2] + 35;

        fill(r, g, b);
        stroke(selected ? 255 : 150);
        strokeWeight(1);
        rect(x, this.cardY, this.cardSize, this.cardSize, 5);
        push();
        translate(x + this.cardSize / 2, this.cardY + this.cardSize / 2);
        option.icon.draw([255, 0, 0]);
        pop()
        // Cost along the bottom of the card
        noStroke();
        push();
        drawingContext.shadowOffsetX = 0;
        drawingContext.shadowOffsetY = 0;
        drawingContext.shadowBlur = 8;
        drawingContext.shadowColor = "rgba(0, 0, 0, 0.8)";
        fill(255);
        textAlign(CENTER, CENTER);
        textSize(8);
        let cy = this.cardY + this.cardSize - 8;
        if (textWidth(option.name) > this.cardSize) {
            cy -= 5;
            textWrap(WORD);
        }
        text(option.name, x, cy, this.cardSize);
        pop();
        return hovered;
    }

    /**
     * Draw a squad's icon from its iconic troop, or else the first troop it starts with.
     * Falls back to a letter placeholder if there is no troop to draw.
     * @param {SquadBase} squadBase squad type
     * @param {number} cx           center x
     * @param {number} cy           center y
     */
    drawIcon(squadBase, cx, cy) {
        let troop = squadBase.iconicTroop ?? squadBase.startingTroops?.[0]?.troop;
        if (typeof troop === 'string') {
            troop = troopBases[troop];
        }
        push();
        if (troop && typeof troop.drawBase === 'function') {
            troop.drawBase(cx, cy, this.team.colors);
        } else if (troop && troop.visual) {
            translate(cx, cy);
            troop.draw(this.iconScale);
        } else {
            noStroke();
            fill(255);
            textAlign(CENTER, CENTER);
            textSize(11);
            text((squadBase.name ?? "?")[0], cx, cy);
        }
        pop()
    }

    /**
     * Draw a squad's icon from its iconic troop, or else the first troop it starts with.
     * Falls back to a letter placeholder if there is no troop to draw.
     * @param {Upgrades} upgrade upgrade
     * @param {number} cx           center x
     * @param {number} cy           center y
     */
    drawUpgradeIcon(upgrade, cx, cy) {
        push();
        translate(cx, cy);
        upgrade.icon.draw([255, 0, 0]);
        pop()
    }

    /**
     * Draw a squad's icon from its iconic troop, or else the first troop it starts with.
     * Falls back to a letter placeholder if there is no troop to draw.
     * @param {Ability} ability     ability
     * @param {number} cx           center x
     * @param {number} cy           center y
     */
    drawAbilityIcon(ability, cx, cy) {
        push();
        translate(cx, cy);
        ability.icon.draw([255, 0, 0]);
        pop()
    }

    /**
     * Draw the pause button. Shows a pause icon while running and a play icon while paused
     * @returns {boolean} true if the mouse is over the button
     */
    drawPauseButton() {
        const hovered = this.isOver(this.pauseX, this.cardY, this.cardSize, this.cardSize);
        const paused = this.game.paused;

        let factionKey = (gameState.faction?.id || "imperial").toLowerCase();
        let baseColor = FACTION_BAR_COLORS[factionKey] || FACTION_BAR_COLORS.imperial;

        // Lighter than the bar normally, even brighter when hovered
        let r = hovered ? baseColor[0] + 70 : baseColor[0] + 35;
        let g = hovered ? baseColor[1] + 70 : baseColor[1] + 35;
        let b = hovered ? baseColor[2] + 70 : baseColor[2] + 35;

        fill(r, g, b);
        stroke(paused ? 255 : 150);
        strokeWeight(1);
        rect(this.pauseX, this.cardY, this.cardSize, this.cardSize, 5);

        noStroke();
        fill(255);
        textAlign(CENTER, CENTER);
        textSize(18);
        text(paused ? '▶' : '❙❙', this.pauseX + this.cardSize / 2, this.cardY + this.cardSize / 2);

        return hovered;
    }

    drawNextWaveButton() {
        let available = gameState.debugMode || this.waveTime < (this.waveInterval / 2);
        if (!available && this.wave !== 0) {
            const index = Math.floor((this.wave - 1) / WAVE_AMT);
            let allDead = true;
            if (this.waveGrouping[index]) {
                allDead = this.waveGrouping[index].every(s => s.dead);
            }
            available = allDead;
        }
        const hovered = this.isOver(this.nextWaveX, this.cardY, this.cardSize, this.cardSize) && available;

        let factionKey = (gameState.faction?.id || "imperial").toLowerCase();
        let baseColor = FACTION_BAR_COLORS[factionKey] || FACTION_BAR_COLORS.imperial;

        // Lighter than the bar normally, even brighter when hovered
        let r = hovered ? baseColor[0] + 70 : baseColor[0] + 35;
        let g = hovered ? baseColor[1] + 70 : baseColor[1] + 35;
        let b = hovered ? baseColor[2] + 70 : baseColor[2] + 35;

        fill(r, g, b);
        stroke(hovered ? 255 : 150);
        strokeWeight(1);
        rect(this.nextWaveX, this.cardY, this.cardSize, this.cardSize, 5);

        noStroke();
        fill(available ? 255 : 170);
        textAlign(CENTER, CENTER);
        textSize(10);
        text('Next Wave', this.nextWaveX, this.cardY + this.cardSize / 2, this.cardSize);

        return hovered;
    }

    /**
     * Draw the speed button, labeled with the current speed (1x, 2x, ...)
     * @returns {boolean} true if the mouse is over the button
     */
    drawSpeedButton() {
        const hovered = this.isOver(this.speedX, this.cardY, this.cardSize, this.cardSize);
        const unpaused = !this.game.paused;

        let factionKey = (gameState.faction?.id || "imperial").toLowerCase();
        let baseColor = FACTION_BAR_COLORS[factionKey] || FACTION_BAR_COLORS.imperial;

        // Lighter than the bar normally, even brighter when hovered
        let r = hovered ? baseColor[0] + 70 : baseColor[0] + 35;
        let g = hovered ? baseColor[1] + 70 : baseColor[1] + 35;
        let b = hovered ? baseColor[2] + 70 : baseColor[2] + 35;

        fill(r, g, b);
        stroke(unpaused ? 255 : 150);
        strokeWeight(1);
        rect(this.speedX, this.cardY, this.cardSize, this.cardSize, 5);

        noStroke();
        // Grey the label out while paused, since the speed isn't being applied
        fill(unpaused ? 255 : 170);
        textAlign(CENTER, CENTER);
        textSize(15);
        text(this.game.speed + "x", this.speedX + this.cardSize / 2, this.cardY + this.cardSize / 2);

        return hovered;
    }

    /**
     * Move to the next speed in the list, wrapping back to the first
     */
    cycleSpeed() {
        const i = this.speeds.indexOf(this.game.speed);
        this.game.speed = this.speeds[(i + 1) % this.speeds.length];
    }

    /**
     * Left edge of the squad card at the given index
     * @param {number} index position in the row of cards
     * @returns {number}     x position
     */
    cardX(index) {
        return this.cardsX + index * (this.cardSize + this.cardGap);
    }

    /**
     * Turn seconds into m:ss
     * @param {number} seconds time in seconds
     * @returns {string}       formatted time
     */
    formatTime(seconds) {
        const total = Math.max(0, Math.floor(seconds));
        const mins = Math.floor(total / 60);
        const secs = total % 60;
        return mins + ":" + String(secs).padStart(2, "0");
    }

    /**
     * Handle a click
     * @returns {boolean} true if the click was on the bar, so the game shouldn't use it
     */
    mousePressed() {
        if (this.statsMousePressed()) {
            return true;
        }

        if (scaledMouse.y < this.barY && scaledMouse.y > this.barHeight) {
            return false;
        }

        for (let i = 0; i < BOTTOM_BAR.length; i++) {
            if (this.isOver(15 + i * (this.btnWidth + this.cardGap), this.cardY - this.barY, this.btnWidth, this.cardSize)) {
                uiClickSound.play();
                this.bottomBar = i;
                this.selectedSquadBase = null;
                this.selectedUpgrade = null;
                this.selectedAbility = null;
                return true;
            }
        }

        if (this.isOver(this.pauseX, this.pauseY, this.pauseWidth, this.pauseHeight)) {
            uiClickSound.play();
            this.game.togglePause();
            return true;
        }

        if (this.isOver(this.speedX, this.speedY, this.speedWidth, this.speedHeight)) {
            uiClickSound.play();
            this.cycleSpeed();
            return true;
        }

        if (this.isOver(this.nextWaveX, this.speedY, this.speedWidth, this.speedHeight)) {
            let available = gameState.debugMode || this.waveTime < (this.waveInterval / 2);
            if (!available && this.wave !== 0) {
                const index = Math.floor((this.wave - 1) / WAVE_AMT);
                let allDead = true;
                if (this.waveGrouping[index]) {
                    allDead = this.waveGrouping[index].every(s => s.dead);
                }
                available = allDead;
            }
            if (available) {
                uiClickSound.play();
                this.waveTime = 0;
                return true;
            }
        }

        // const cards = this.getCards();
        switch (this.bottomBar) {
            case 0:
            case 1:
                for (let i = 0; i < this.cards.length; i++) {
                    if (this.isOver(this.cardX(i), this.cardY, this.cardSize, this.cardSize)) {
                        // Click the selected card again to deselect it
                        uiClickSound.play();
                        this.selectedSquadBase = this.selectedSquadBase === this.cards[i] ? null : this.cards[i];
                        this.selectedAbility = null;
                        this.game.selectedSquad = null;
                        return true;
                    }
                }
                break;
            case 2:
                for (let i = 0; i < this.abilities.length; i++) {
                    if (this.isOver(this.cardX(i), this.cardY, this.cardSize, this.cardSize)) {
                        // Click the selected card again to deselect it
                        uiClickSound.play();
                        this.selectedAbility = this.selectedAbility === this.abilities[i] ? null : this.abilities[i];
                        this.game.selectedSquad = null;
                        this.selectedSquadBase = null;
                        return true;
                    }
                }
                break;
            case 3:
                for (let i = 0; i < this.options.length; i++) {
                    if (this.isOver(this.cardX(i), this.cardY, this.cardSize, this.cardSize)) {
                        uiClickSound.play();
                        this.options[i].onClick();
                        return true;
                    }
                }
                break;
        }
        return true;
    }

    // ---------------- Squad stats panel ----------------
    // Shows a squad type (clicked card) or a live squad (clicked on the map).

    /**
     * What to show: a live squad takes priority over a squad type
     * @returns {{squad: Squad|null, base: SquadBase|null}|Ability|null} null if nothing is selected
     */
    getStatsSelection() {
        const squad = this.game.selectedSquad ?? null;
        if (squad) {
            return { squad, base: squad.base };
        }
        const base = this.selectedSquadBase ?? null;
        if (base) {
            return { squad: null, base };
        }
        const ability = this.selectedAbility ?? null;
        if (ability) {
            return ability;
        }
        return null;
    }

    /**
     * One entry per unit type in the squad
     * @param {Squad|null} squad   live squad, or null for a squad type
     * @param {SquadBase} base     squad type
     * @returns {{troop: TroopBase, count: number, maxCount: number, kills: number|null}[]}
     */
    getStatsUnitRows(squad, base) {
        if (squad) {
            return squad.sortedTroops.map(entry => ({
                troop: entry.base,
                count: entry.count,
                maxCount: entry.maxCount,
                kills: entry.kills
            }));
        }
        return base.startingTroops.map(entry => ({
            troop: entry.troop,
            count: entry.count,
            maxCount: entry.count,
            kills: null
        }));
    }

    /**
     * Total and max health of a live squad's troops
     * @param {Squad} squad live squad
     * @returns {{current: number, max: number}}
     */
    getSquadHealth(squad) {
        let current = 0;
        for (const troop of squad.troops) {
            current += Math.max(0, troop.health);
        }
        return { current, max: squad.maxHealth };
    }

    /**
     * What the live squad is doing right now
     * @param {Squad} squad live squad
     * @returns {string}
     */
    getSquadStatus(squad) {
        if (squad.attack) {
            return "Attacking " + squad.attack.base.name;
        }
        if (squad.troops.some(t => t.moveTo)) {
            return "Moving";
        }
        return "Idle";
    }

    /**
     * Draw the squad stats panel, if a squad card or a squad on the map is selected
     */
    drawSquadStats() {
        textFont(defaultFont);
        const selection = this.getStatsSelection();
        if (!selection) {
            this.statsHeight = 0;
            return;
        }
        const { squad, base } = selection;
        const rows = this.getStatsUnitRows(squad, base);
        const left = this.statsX + this.statsPadding;
        const right = this.statsX + this.statsWidth - this.statsPadding;

        // Summary lines under the title
        const totalUnits = rows.reduce((sum, r) => sum + r.count, 0);
        const maxUnits = rows.reduce((sum, r) => sum + r.maxCount, 0);
        const summary = [];
        if (squad) {
            summary.push(squad.playerOwned ? "Your squad" : "Enemy squad");
            summary.push("Units: " + totalUnits + " / " + maxUnits);
            summary.push("Status: " + this.getSquadStatus(squad));
        } else {
            summary.push("Cost: " + (base.cost === 0 ? 'Free' : base.cost));
            summary.push("Units: " + totalUnits);
            if (base.static) {
                summary.push("Static (can't be moved)");
            }
        }
        const health = squad ? this.getSquadHealth(squad) : null;

        // Work out the height first so the background fits the content
        let h = this.statsPadding + this.statsTitleHeight + summary.length * this.statsLineHeight;
        if (health) {
            // health bar
            h += this.statsLineHeight + 4;
        }
        // divider + "Units" heading
        h += 10 + this.statsLineHeight;
        h += rows.length * this.statsRowHeight;
        if (!squad) {
            h += this.statsListHeight(base.pros) + this.statsListHeight(base.cons);
        }
        h += this.statsPadding;
        this.statsHeight = h;

        // Background
        push();
        stroke(255);
        strokeWeight(1);
        // Background
        let factionKey = (gameState.faction?.id || "imperial").toLowerCase();
        let baseColor = FACTION_BAR_COLORS[factionKey] || FACTION_BAR_COLORS.imperial;

        push();
        stroke(255);
        strokeWeight(1);
        fill(baseColor[0], baseColor[1], baseColor[2], 215);
        rect(this.statsX, this.statsY, this.statsWidth, this.statsHeight, 6);

        this.drawStatsCloseButton();

        // Title
        let y = this.statsY + this.statsPadding;
        noStroke();
        fill(255);
        textAlign(LEFT, TOP);
        textSize(18);
        textStyle(BOLD);
        text(base.name ?? "Squad", left, y, right - left - this.statsCloseSize - 4);
        textStyle(NORMAL);
        y += this.statsTitleHeight;

        // Summary
        textSize(14);
        fill(220);
        for (const line of summary) {
            text(line, left, y);
            y += this.statsLineHeight;
        }

        if (health) {
            this.drawHealthBar(left, y + 2, right - left, 12, health.current, health.max);
            y += this.statsLineHeight + 4;
        }

        // Divider
        y += 4;
        stroke(150);
        line(left, y, right, y);
        noStroke();
        y += 6;

        fill(255);
        textSize(14);
        textStyle(BOLD);
        text("Units", left, y);
        textStyle(NORMAL);
        y += this.statsLineHeight;

        for (const row of rows) {
            this.drawUnitRow(row, left, y, right);
            y += this.statsRowHeight;
        }

        if (!squad) {
            y = this.drawStatsList("Pros", base.pros, left, y, color(150, 230, 150));
            y = this.drawStatsList("Cons", base.cons, left, y, color(240, 150, 150));
        }
        pop();
    }

    /**
     * Draw the ability stats panel, if an ability is selected
     */
    drawAbilityStats() {
        textFont(defaultFont);
        const ability = this.selectedAbility;
        if (!ability) {
            this.statsHeight = 0;
            return;
        }

        const left = this.statsX + this.statsPadding;
        const right = this.statsX + this.statsWidth - this.statsPadding;

        // Summary
        const summary = [
            `Cost: ${(ability.cost === 0 ? 'Free' : ability.cost)}`,
            `Cooldown: ${ability.cooldown === 0 ? 'None' : `${ability.activeCooldown.toFixed(1)}s / ${ability.cooldown.toFixed(1)}s`}`,
            `Type: ${getAbilityType(ability)}`,
            `Target: ${getAbilityTarget(ability)}`
        ];

        if (ability.target == AbilityTarget.AREA) {
            summary.push(
                `Radius: ${ability.radius}${ability.radiusY !== ability.radius ? ` x ${ability.radiusY}` : ""}`
            );
        }

        // Effects
        const effects = ability.effectBundle;

        // Calculate height
        let h = this.statsPadding + this.statsTitleHeight;
        h += summary.length * this.statsLineHeight;
        h += 10 + this.statsLineHeight;
        h += effects.length * 15;
        h += this.statsPadding;
        if (ability.effectFunction) {
            h += 15;
        }

        this.statsHeight = h;

        // Background
        push();
        stroke(255);
        strokeWeight(1);
        fill(40, 60, 40, 235);
        rect(this.statsX, this.statsY, this.statsWidth, this.statsHeight, 6);

        this.drawStatsCloseButton();

        // Title
        let y = this.statsY + this.statsPadding;
        noStroke();
        fill(255);
        textAlign(LEFT, TOP);
        textSize(18);
        textStyle(BOLD);
        text(ability.name ?? "Ability", left, y,
            right - left - this.statsCloseSize - 4);
        textStyle(NORMAL);
        y += this.statsTitleHeight;

        // Summary
        textSize(14);
        fill(220);
        for (const line of summary) {
            text(line, left, y);
            y += this.statsLineHeight;
        }

        // Divider
        y += 4;
        stroke(150);
        line(left, y, right, y);
        noStroke();
        y += 6;

        // Effects heading
        fill(255);
        textSize(14);
        textStyle(BOLD);
        text("Effects", left, y);
        textStyle(NORMAL);
        y += this.statsLineHeight;

        // Effects list
        for (const effect of effects) {
            const description = getAbilityEffectText(ability, effect);

            fill(220);
            textSize(13);
            text(description, left, y);

            if (effect.length > 0) {
                fill(170);
                textAlign(RIGHT, TOP);
                text(`${effect.length}s`, right, y);
                textAlign(LEFT, TOP);
            }

            y += 15;
        }
        if (ability.effectFunction) {
            fill(220);
            textSize(13);
            text(ability.effectFunctionDesc, left, y);
            y += 15;
        }

        pop();
    }

    /**
     * One unit type: icon, "Name x count", stats line and weapons line
     */
    drawUnitRow(row, left, y, right) {
        const troop = row.troop;

        // Icon box
        stroke(150);
        fill(80, 120, 70);
        rect(left, y, this.statsIconBox, this.statsIconBox, 4);
        if (troop?.visual) {
            push();
            translate(left + this.statsIconBox / 2, y + this.statsIconBox / 2);
            troop.draw(this.statsIconBox);
            pop();
        }

        const textX = left + this.statsIconBox + 8;
        noStroke();
        textAlign(LEFT, TOP);

        // Name and count
        fill(255);
        textSize(14);
        const countText = row.count === row.maxCount
            ? "x" + row.count
            : row.count + " / " + row.maxCount;
        text((troop?.name ?? "Unknown") + "  " + countText, textX, y);

        // Stats
        fill(200);
        textSize(12);
        if (troop) {
            let stats = "HP " + troop.health + "   Armor " + troop.armor + "   Speed " + troop.speed;
            if (row.kills !== null) {
                stats += "   Kills " + row.kills;
            }
            text(stats, textX, y + 18);

            // Weapons: name, damage and range
            const weapons = (troop.weapons ?? [])
                .map(mount => mount.weapon)
                .filter(w => w)
                .map(w => w.name + ` (${w.damage} dmg${w.ap + troop.ap > 0 ? `, ${w.ap + troop.ap} ap` : ''}, ${Math.floor(w.range * troop.range)} rng, ${(Math.floor(10 * w.attackSpeed / troop.reloadSpeed) / 10).toFixed(1)}s)`);
            text(weapons.length ? weapons.join(", ") : "No weapons", textX, y + 34, right - textX);
        }
    }

    /**
     * Health bar, green to red as it empties
     */
    drawHealthBar(x, y, w, h, current, max) {
        const pct = max > 0 ? constrain(current / max, 0, 1) : 0;
        noStroke();
        fill(30);
        rect(x, y, w, h, 3);
        fill(lerpColor(color(220, 60, 60), color(90, 200, 90), pct));
        rect(x, y, w * pct, h, 3);

        fill(255);
        textAlign(CENTER, CENTER);
        textSize(10);
        text(Math.ceil(current) + " / " + max, x + w / 2, y + h / 2);
        textAlign(LEFT, TOP);
    }

    /**
     * Height a pros/cons list takes (nothing if the list is empty)
     * @param {string[]} items
     */
    statsListHeight(items) {
        return items && items.length ? 6 + this.statsLineHeight * (items.length + 1) : 0;
    }

    /**
     * Draw a pros/cons list with a heading
     * @returns {number} y after the list
     */
    drawStatsList(heading, items, left, y, col) {
        if (!items || !items.length) {
            return y;
        }
        y += 6;
        fill(col);
        textSize(14);
        textStyle(BOLD);
        text(heading, left, y);
        textStyle(NORMAL);
        y += this.statsLineHeight;
        textSize(12);
        fill(220);
        for (const item of items) {
            text("• " + item, left + 4, y);
            y += this.statsLineHeight;
        }
        return y;
    }

    statsCloseX() {
        return this.statsX + this.statsWidth - this.statsCloseSize - 6;
    }

    statsCloseY() {
        return this.statsY + 6;
    }

    drawStatsCloseButton() {
        const hovered = this.isOver(this.statsCloseX(), this.statsCloseY(), this.statsCloseSize, this.statsCloseSize);
        stroke(255);
        fill(hovered ? color(160, 70, 70) : color(80, 120, 70));
        rect(this.statsCloseX(), this.statsCloseY(), this.statsCloseSize, this.statsCloseSize, 4);

        // X icon
        const pad = 6;
        strokeWeight(2);
        line(this.statsCloseX() + pad, this.statsCloseY() + pad,
            this.statsCloseX() + this.statsCloseSize - pad, this.statsCloseY() + this.statsCloseSize - pad);
        line(this.statsCloseX() + this.statsCloseSize - pad, this.statsCloseY() + pad,
            this.statsCloseX() + pad, this.statsCloseY() + this.statsCloseSize - pad);
        strokeWeight(1);

        if (hovered) {
            cursor(HAND);
        }
    }

    /**
     * Clear both kinds of selection
     */
    closeSquadStats() {
        this.game.selectedSquad = null;
        this.selectedSquadBase = null;
        this.selectedAbility = null;
    }

    /**
     * Handle a click on the squad stats panel
     * @returns {boolean} true if the click was on the panel, so the game shouldn't use it
     */
    statsMousePressed() {
        if (this.statsHeight === 0 || !this.isOver(this.statsX, this.statsY, this.statsWidth, this.statsHeight)) {
            return false;
        }
        if (this.isOver(this.statsCloseX(), this.statsCloseY(), this.statsCloseSize, this.statsCloseSize)) {
            this.closeSquadStats();
            return true;
        }
        return !this.selectedAbility && !this.selectedSquadBase;
    }

    isOver(x, y, w, h) {
        return scaledMouse.x >= x &&
            scaledMouse.x <= x + w &&
            scaledMouse.y >= y &&
            scaledMouse.y <= y + h;
    }

     /**
     * Centered popup listing every keyboard control (see CONTROLS)
     */
    drawControlsPanel() {
        push();
        if (typeof pixelFont !== 'undefined' && pixelFont) {
            textFont(pixelFont);
        }
        rectMode(CORNER);

        const pad = 20;
        const rowH = 34;
        const titleH = 44;
        const w = 700;
        const keyW = 140;
        const h = pad * 2 + titleH + CONTROLS.length * rowH;
        const x = BASE_RES_X / 2 - w / 2;
        // centered between the top bar and the bottom bar
        const y = this.barHeight + (this.barY - this.barHeight) / 2 - h / 2;

        // dim the map between the bars
        noStroke();
        fill(0, 0, 0, 120);
        rect(0, this.barHeight, BASE_RES_X, this.barY - this.barHeight);

        // panel, same darkened faction look as the continue popup
        const factionKey = (gameState.faction?.id || "imperial").toLowerCase();
        const barColor = FACTION_BAR_COLORS[factionKey] || FACTION_BAR_COLORS.imperial;
        const bgR = Math.round(barColor[0] * 0.65);
        const bgG = Math.round(barColor[1] * 0.65);
        const bgB = Math.round(barColor[2] * 0.65);
        stroke(
            Math.min(255, Math.round(barColor[0] * 1.45 + 50)),
            Math.min(255, Math.round(barColor[1] * 1.45 + 50)),
            Math.min(255, Math.round(barColor[2] * 1.45 + 50)),
            240
        );
        strokeWeight(2.5);
        fill(bgR, bgG, bgB, 230);
        rect(x, y, w, h, 10);

        // title with the drop shadow and outline from the continue popup
        push();
        drawingContext.shadowOffsetX = 0;
        drawingContext.shadowOffsetY = 3;
        drawingContext.shadowBlur = 6;
        drawingContext.shadowColor = "rgba(0, 0, 0, 0.55)";
        stroke(bgR, bgG, bgB);
        strokeWeight(4);
        fill(255);
        textAlign(CENTER, TOP);
        textSize(19);
        text("Keyboard Controls", BASE_RES_X / 2, y + pad);
        pop();

        // one row per control: keys on the left, what they do on the right
        push();
        drawingContext.shadowOffsetX = 0;
        drawingContext.shadowOffsetY = 0;
        drawingContext.shadowBlur = 8;
        drawingContext.shadowColor = "rgba(0, 0, 0, 0.8)";
        noStroke();
        textAlign(LEFT, TOP);
        textSize(12);
        let ry = y + pad + titleH;
        for (const row of CONTROLS) {
            fill(255, 215, 0);
            text(row.keys, x + pad, ry, keyW);
            fill(235);
            text(row.action, x + pad + keyW, ry, w - pad * 2 - keyW);
            ry += rowH;
        }
        pop();
        pop();
    }
}
