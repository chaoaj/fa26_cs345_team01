// Difficulty selection screen.
class DifficultySelectScreen {
    constructor() {
        this.diffWidth = 300;
        this.diffHeight = 60;
        this.diffGap = 30;
        this.diffX = BASE_RES_X / 2 - this.diffWidth / 2;

        this.difficulties = [
            { id: "0", name: "Easy", desc: "Ample economy.", col: [55, 155, 105], mult: 2.5, eMult: 1, pMult: 1 },
            { id: "1", name: "Medium", desc: "Normal economy.", col: [185, 140, 50], mult: 1.25, eMult: 0.5, pMult: 2 },
            { id: "2", name: "Hard", desc: "Tight economy.", col: [185, 75, 80], mult: 0.75, eMult: 0.25, pMult: 3 }
        ];

        // Stack the buttons vertically, one below the other
        let startY = 120;
        this.cardWidth = 700;
        this.cardHeight = 130;
        this.cardGap = 30;
        this.cardX = BASE_RES_X / 2 - this.cardWidth / 2;

        for (let i = 0; i < this.difficulties.length; i++) {
            this.difficulties[i].y = startY + i * (this.cardHeight + this.cardGap);
        }

        this.btnWidth = BUTTON_OBJECTS.blueButton.w;
        this.btnHeight = BUTTON_OBJECTS.blueButton.h;
        this.btnX = BASE_RES_X / 2 - this.btnWidth / 2;
        let lastCard = this.difficulties[this.difficulties.length - 1];
        this.btnY = lastCard.y + this.cardHeight + 30;
        this.selected = null;
        this.backBtn = {
            x: 75,
            y: 50,
            w: 50,
            h: 50
        };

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
        noStroke();
        if (typeof pixelFont !== 'undefined' && pixelFont) {
            textFont(pixelFont);
        }
        fill(255);
        textSize(40);
        text("Select Your Difficulty", BASE_RES_X / 2, 70);

        const x = BASE_RES_X / 2;
        // Difficulty buttons
        for (let difficulty of this.difficulties) {
            let isHovered = this.isOver(this.cardX - 5, difficulty.y - 5, this.cardWidth + 10, this.cardHeight + 10);
            let isSelected = this.selected === difficulty;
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
            const y = difficulty.y + (this.cardHeight / 2);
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

            // Color swatch on the left
            noStroke();
            fill(difficulty.col);
            circle(this.cardX + 60, difficulty.y + this.cardHeight / 2, 80);

            // Name and description to the right of the swatch
            fill(255);
            strokeWeight(8);
            stroke(difficulty.col);
            textAlign(LEFT, TOP);
            textSize(28);
            text(difficulty.name, this.cardX + 120, difficulty.y + 25);
            noStroke();
            textSize(16);
            text(difficulty.desc, this.cardX + 120, difficulty.y + 65, this.cardWidth - 150);
            textAlign(CENTER, CENTER);
        }

        // Confirm button, disabled until a faction is selected
        let btnHovered = this.selected !== null &&
            this.isOver(this.btnX, this.btnY, this.btnWidth, this.btnHeight);
        if (btnHovered) {
            anyHovered = true;
        }

        // Draw Confirm Button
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
        for (let difficulty of this.difficulties) {
            if (this.isOver(this.cardX - 5, difficulty.y - 5, this.cardWidth + 10, this.cardHeight + 10)) {
                uiClickSound.play();
                this.selected = difficulty;
                return;
            }
        }

        if (this.selected !== null && this.isOver(this.btnX, this.btnY, this.btnWidth, this.btnHeight)) {
            // Transition to the faction selection screen
            // gameState.difficulty = this.selected;
            gameState.economyMultiplier = this.selected.mult;
            gameState.earningMultiplier = this.selected.eMult;
            gameState.pointMultiplier = this.selected.pMult;
            uiClickSound.play();
            mode = new FactionSelectScreen();
            console.log("Difficulty selected: " + this.selected.name);
        }

        if (this.isOver(this.backBtn.x, this.backBtn.y, this.backBtn.w, this.backBtn.h)) {
            cursor(ARROW);
            if (typeof StartScreen === "function") {
                uiClickSound.play();
                mode = new StartScreen();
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
