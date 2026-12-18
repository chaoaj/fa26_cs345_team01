// Faction selection screen.
// To show it (e.g. after difficulty is confirmed):
//     mode = new FactionSelectScreen();
// On Confirm, the chosen Faction is in this.selected

/**
 * A playable faction
 * @param {string} id          lowercase, no spaces
 * @param {string} name        name shown on the card
 * @param {string} desc        brief description shown on the card
 * @param {number[]} primary   main color as [r, g, b]
 * @param {number[]} accent    secondary color as [r, g, b]
 * @param {string[]} squads    squad IDs (placeholders until squads exist)
 */
const factions = {};
class Faction {
    constructor(id, name, desc, primary, accent, root, squads = []) {
        this.id = id;
        this.name = name;
        this.desc = desc;
        this.colors = { primary, accent };
        this.squads = squads;
        this.rootNode = root;
        saveData.startingCurrency[this.id] = 0;
        factions[id] = this
    }
}
new Faction("imperial", "Imperial", "A ruthless war machine that wins through brute strength.",
    [155, 45, 45], [235, 175, 165], 'unlockImperial', ["basic_squad", "imperial_squad"]);
new Faction("spiritbound", "Spiritbound", "Swift warriors who fight in harmony with nature and spirit.",
    [45, 125, 85], [235, 155, 180], 'unlockSpiritbound', ["wizard_squad", "elf_squad"]);
new Faction("steampunk", "Steampunk", "Inventors who outgun their enemies with brass and steam.",
    [45, 95, 155], [215, 180, 95], 'unlockSteampunk', ["steamPunk_melee", "steamPunk_ranged"]);

class FactionSelectScreen {
    constructor() {
        this.speed = 1;

        // The three playable factions and the themes that inspired them:
        //   Imperial    - a conquering war machine (Noxus in League of Legends, the Cabal in Destiny 2)
        //   Spiritbound - nature and spirit (Ionia in League of Legends, the Dryad in Terraria)
        //   Steampunk   - brass-and-steam inventors (Piltover in League of Legends)

        // In the squads, the archetypes I was aiming for
        // Basic expendable troops
        // Juggernaut class
        // Tank class
        // Marksmen class
        // Speciality class
        // Assassin class
        // Something similar to this was what I was aiming for
        this.factions = Object.values(factions);
        if (!gameState.debugMode) {
            this.factions = this.factions.filter(f => saveData.factionUnlocks.has(f.id))
        }
        for (const fact of this.factions) {
            if (typeof fact.rootNode === 'string') {
                fact.rootNode = progressNodes[fact.rootNode]
            }
        }

        this.cardWidth = 700;
        this.cardHeight = 130;
        this.cardGap = 30;
        this.cardX = BASE_RES_X / 2 - this.cardWidth / 2;

        // Stack the cards vertically, one below the other
        let startY = 120;
        for (let i = 0; i < this.factions.length; i++) {
            this.factions[i].y = startY + i * (this.cardHeight + this.cardGap);
        }

        this.btnWidth = BUTTON_OBJECTS.blueButton.w;
        this.btnHeight = BUTTON_OBJECTS.blueButton.h;
        this.btnX = BASE_RES_X / 2 - this.btnWidth / 2;
        let lastCard = this.factions[this.factions.length - 1];
        this.btnY = lastCard.y + this.cardHeight + 30;
        this.backBtn = {
            x: 75,
            y: 50,
            w: 50,
            h: 50
        };
        this.selected = null;
    }

    tickBefore() {
        if (typeof backgroundImage !== 'undefined' && backgroundImage && backgroundImage.width > 0) {
            image(backgroundImage, 0, 0, BASE_RES_X, BASE_RES_Y);
        } else {
            // Fallback color while loading
            background(30, 30, 50);
        }
    }

    tick(dt) {
    }

    drawAfter() {
        let anyHovered = false;

        textAlign(CENTER, CENTER);
        if (typeof pixelFont !== 'undefined' && pixelFont) {
            textFont(pixelFont);
        }
        noStroke();
        fill(255);
        textSize(40);
        text("Select Your Faction", BASE_RES_X / 2, 70);

        const x = BASE_RES_X / 2;
        // Faction cards
        for (let faction of this.factions) {
            let isHovered = this.isOver(this.cardX - 5, faction.y - 5, this.cardWidth + 10, this.cardHeight + 10);
            let isSelected = this.selected === faction;
            if (isHovered) {
                anyHovered = true;
            }

            drawingContext.shadowOffsetX = 0;
            drawingContext.shadowOffsetY = 4;
            drawingContext.shadowBlur = 8;
            drawingContext.shadowColor = color(0, 0, 0, 100);

            if (isSelected) {
                fill(75, 80, 110);
                stroke(255);
                strokeWeight(3);
            } else if (isHovered) {
                fill(60, 60, 85);
                stroke(30, 30, 50);
                strokeWeight(2);
            } else {
                fill(45, 45, 70);
                stroke(30, 30, 50);
                strokeWeight(2);
            }
            const y = faction.y + (this.cardHeight / 2);
            const w = this.cardWidth / 2;
            const h = this.cardHeight / 2;

            beginShape();
            vertex(x - w, y - h);
            vertex(x - w + 5, y - h);
            vertex(x - w + 5, y - h - 5);
            vertex(x + w - 5, y - h - 5);
            vertex(x + w - 5, y - h);
            vertex(x + w, y - h);
            vertex(x + w, y - h + 5);
            vertex(x + w + 5, y - h + 5);
            vertex(x + w + 5, y + h - 5);
            vertex(x + w, y + h - 5);
            vertex(x + w, y + h);
            vertex(x + w - 5, y + h);
            vertex(x + w - 5, y + h + 5);
            vertex(x - w + 5, y + h + 5);
            vertex(x - w + 5, y + h);
            vertex(x - w, y + h);
            vertex(x - w, y + h - 5);
            vertex(x - w - 5, y + h - 5);
            vertex(x - w - 5, y - h + 5);
            vertex(x - w, y - h + 5);
            endShape(CLOSE);

            // Color swatch on the left: accent ring around the primary color
            let swatchY = faction.y + this.cardHeight / 2;
            if (typeof buttonSprites !== 'undefined' && buttonSprites) {
                let gemDef;
                if (faction.id === "imperial") gemDef = BUTTON_OBJECTS.imperialGem;
                else if (faction.id === "spiritbound") gemDef = BUTTON_OBJECTS.spiritGem;
                else if (faction.id === "steampunk") gemDef = BUTTON_OBJECTS.steamGem;

                if (gemDef) {
                    let drawW = 80; // scale to fit nicely in card slot
                    let drawH = (gemDef.h / gemDef.w) * drawW;
                    image(buttonSprites,
                        (this.cardX + 60) - drawW / 2, swatchY - drawH / 2, drawW, drawH,
                        gemDef.x, gemDef.y, gemDef.w, gemDef.h);
                }
            }

            // Name and description to the right of the swatch
            fill(255);
            strokeWeight(8);
            stroke(faction.colors.primary);
            textAlign(LEFT, TOP);
            textSize(28);
            text(faction.name, this.cardX + 120, faction.y + 25);
            noStroke();
            textSize(16);
            text(faction.desc, this.cardX + 120, faction.y + 65, this.cardWidth - 150);
            textAlign(CENTER, CENTER);
        }

        // Confirm button, disabled until a faction is selected
        let btnHovered = this.selected !== null &&
            this.isOver(this.btnX, this.btnY, this.btnWidth, this.btnHeight);
        if (btnHovered) {
            anyHovered = true;
        }

        // Draw Confirm Button using sprite sheet
        if (typeof buttonSprites !== 'undefined' && buttonSprites) {
            let b;
            if (this.selected === null) {
                b = BUTTON_OBJECTS.greyButton; // Gray when disabled
            } else if (btnHovered) {
                b = BUTTON_OBJECTS.blueHover;  // Blue hover when active and hovered
            } else {
                b = BUTTON_OBJECTS.blueButton; // Blue when active
            }

            image(buttonSprites,
                this.btnX, this.btnY, this.btnWidth, this.btnHeight,
                b.x, b.y, b.w, b.h);
        } else {
            // Fallback rectangle if sprites are not loaded
            if (this.selected === null) {
                fill(90);
            } else if (btnHovered) {
                fill(100, 160, 210);
            } else {
                fill(70, 130, 180);
            }
            stroke(255);
            rect(this.btnX, this.btnY, this.btnWidth, this.btnHeight, 10);
            noStroke();
        }

        // Confirm Text Label
        fill(255);
        if (typeof pixelFont !== 'undefined' && pixelFont) {
            textFont(pixelFont);
        }
        textSize(16);
        text("Confirm", this.btnX + this.btnWidth / 2, this.btnY + this.btnHeight / 2);
        const backHovered = this.isOver(
            this.backBtn.x,
            this.backBtn.y,
            this.backBtn.w,
            this.backBtn.h
        );
        if (backHovered) {
            anyHovered = true;
        }

        push();
        drawingContext.shadowBlur = 0;
        if (typeof buttonSprites !== "undefined" && buttonSprites && buttonSprites.width > 0) {
            const backSprite = backHovered ? BUTTON_OBJECTS.greyHover : BUTTON_OBJECTS.greyButton;
            image(
                buttonSprites,
                this.backBtn.x,
                this.backBtn.y,
                this.backBtn.w,
                this.backBtn.h,
                backSprite.x,
                backSprite.y,
                backSprite.w,
                backSprite.h
            );
        } else {
            fill(backHovered ? 85 : 55);
            stroke(255);
            strokeWeight(2);
            rect(this.backBtn.x, this.backBtn.y, this.backBtn.w, this.backBtn.h, 8);
        }

        fill(255);
        noStroke();
        if (typeof pixelFont !== "undefined" && pixelFont) {
            textFont(pixelFont);
        }
        textSize(16);
        textAlign(CENTER, CENTER);
        text(
            "<-",
            this.backBtn.x + this.backBtn.w / 2,
            this.backBtn.y + this.backBtn.h / 2
        );
        pop();
        // Set cursor once so multiple buttons don't override each other
        cursor(anyHovered ? HAND : ARROW);
        // Optional: Add any additional drawing after the main tick
    }

    mousePressed() {
        for (let faction of this.factions) {
            if (this.isOver(this.cardX - 5, faction.y - 5, this.cardWidth + 10, this.cardHeight + 10)) {
                uiClickSound.play();
                this.selected = faction;
                gameState.faction = faction;
                return;
            }
        }

        if (this.selected !== null && this.isOver(this.btnX, this.btnY, this.btnWidth, this.btnHeight)) {
            // Transition to the game screen
            uiClickSound.play();
            mode = new GameScreen();
            console.log("Faction selected: " + this.selected.name);
        }

        if (this.isOver(this.backBtn.x, this.backBtn.y, this.backBtn.w, this.backBtn.h)) {
            cursor(ARROW);
            if (typeof DifficultySelectScreen === "function") {
                uiClickSound.play();
                mode = new DifficultySelectScreen();
            }
            return;
        }
    }

    isOver(x, y, w, h) {
        return scaledMouse.x >= x &&
            scaledMouse.x <= x + w &&
            scaledMouse.y >= y &&
            scaledMouse.y <= y + h;
    }
}
