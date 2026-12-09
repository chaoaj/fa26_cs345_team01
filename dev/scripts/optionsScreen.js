// Difficulty selection screen.
class OptionScreen {
    constructor() {
        this.diffWidth = 300;
        this.diffHeight = 60;
        this.diffGap = 30;
        this.diffX = BASE_RES_X / 2 - this.diffWidth / 2;

        this.options = [
            {
                name: "Increase Resolution",
                desc: () => {
                    const index = Math.min(gameState.resolution + 1, RESOLUTIONS.length - 1);
                    if (index === gameState.resolution) {
                        return 'Cannot increase resolution further';
                    }
                    const newRes = RESOLUTIONS[index];
                    return `Increase resolution to ${newRes[0]} x ${newRes[1]}`;
                },
                icon: new Visual(function (cols) {
                    fill(255)
                    noStroke();
                    beginShape();
                    vertex(-7.5, 30);
                    vertex(7.5, 30);
                    vertex(7.5, 7.5);
                    vertex(30, 7.5);
                    vertex(30, -7.5);
                    vertex(7.5, -7.5);
                    vertex(7.5, -30);
                    vertex(-7.5, -30);
                    vertex(-7.5, -7.5);
                    vertex(-30, -7.5);
                    vertex(-30, 7.5);
                    vertex(-7.5, 7.5);
                    endShape(CLOSE);
                }),
                onclick: () => resizeScreen(Math.min(gameState.resolution + 1, RESOLUTIONS.length - 1)),
                enabled: () => gameState.resolution < RESOLUTIONS.length - 1
            },
            {
                name: "Decrease Resolution",
                desc: () => {
                    const index = Math.max(gameState.resolution - 1, 0);
                    if (index === gameState.resolution) {
                        return 'Cannot decrease resolution further';
                    }
                    const newRes = RESOLUTIONS[index];
                    return `Decrease resolution to ${newRes[0]} x ${newRes[1]}`;
                },
                icon: new Visual(function (cols) {
                    fill(255)
                    noStroke();
                    rectMode(CENTER);
                    rect(0, 0, 60, 15);
                }),
                onclick: () => resizeScreen(Math.max(gameState.resolution - 1, 0)),
                enabled: () => gameState.resolution > 0
            },
            {
                name: "Fit to Window",
                desc: () => {
                    const index = Math.max(gameState.resolution - 1, 0);
                    if (RES_Y === windowHeight && RES_X === windowWidth) {
                        return 'Already fit to window';
                    }
                    const newRes = RESOLUTIONS[index];
                    return `Scale resolution to fit the window`;
                },
                icon: new Visual(function (cols) {
                    fill(255)
                    noStroke();
                    rectMode(CENTER);
                    for (let x = -1; x <= 1; x += 2) {
                        for (let y = -1; y <= 1; y += 2) {
                            beginShape();
                            vertex(30 * x, 30 * y);
                            vertex(7.5 * x, 30 * y);
                            vertex(7.5 * x, 18.75 * y);
                            vertex(18.75 * x, 18.75 * y);
                            vertex(18.75 * x, 7.5 * y);
                            vertex(30 * x, 7.5 * y);
                            endShape(CLOSE);
                        }
                    }
                }),
                onclick: () => fitToScreen(),
                enabled: () => RES_Y !== windowHeight || RES_X !== windowWidth
            },
            {
                name: "Debug Mode",
                desc: () => {
                    if (gameState.debugMode) {
                        return 'Disable debug mode';
                    }
                    return `Enable debug mode`;
                },
                icon: new Visual(function (cols) {
                    fill(255)
                    noStroke();
                    rectMode(CENTER);
                    for (let x = -1; x <= 1; x += 2) {
                        for (let y = -1; y <= 1; y += 2) {
                            beginShape();
                            vertex(30 * x, 30 * y);
                            vertex(7.5 * x, 30 * y);
                            vertex(7.5 * x, 18.75 * y);
                            vertex(18.75 * x, 18.75 * y);
                            vertex(18.75 * x, 7.5 * y);
                            vertex(30 * x, 7.5 * y);
                            endShape(CLOSE);
                        }
                    }
                }),
                onclick: () => gameState.debugMode = !gameState.debugMode,
                enabled: () => true,
                highlight: () => gameState.debugMode
            }
        ];
        this.options.forEach(opt => opt.descText = opt.desc());

        // Stack the buttons vertically, one below the other
        let startY = 120;
        this.cardWidth = 700;
        this.cardHeight = 90;
        this.cardGap = 30;
        this.cardX = BASE_RES_X / 2 - this.cardWidth / 2;

        for (let i = 0; i < this.options.length; i++) {
            this.options[i].y = startY + i * (this.cardHeight + this.cardGap);
        }

        this.btnWidth = BUTTON_OBJECTS.blueButton.w;
        this.btnHeight = BUTTON_OBJECTS.blueButton.h;
        this.btnX = BASE_RES_X / 2 - this.btnWidth / 2;
        let lastCard = this.options[this.options.length - 1];
        this.btnY = lastCard.y + this.cardHeight + 30;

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
        text("Options", BASE_RES_X / 2, 70);

        const x = BASE_RES_X / 2;
        // Difficulty buttons
        for (const option of this.options) {
            let isHovered = this.isOver(this.cardX - 5, option.y - 5, this.cardWidth + 10, this.cardHeight + 10) && option.enabled();
            if (isHovered) {
                anyHovered = true;
            }
            const highlight = option.highlight !== undefined && option.highlight();

            drawingContext.shadowOffsetX = 0;
            drawingContext.shadowOffsetY = 4;
            drawingContext.shadowBlur = 8;
            drawingContext.shadowColor = color(0, 0, 0, 100);

            if (isHovered) {
                fill(60, 60, 85);
                if (highlight)
                    stroke(255);
                else stroke(30, 30, 50);
                strokeWeight(2);
            } else if (highlight) {
                fill(75, 80, 110);
                stroke(255);
                strokeWeight(2);
            } else {
                fill(45, 45, 70);
                stroke(30, 30, 50);
                strokeWeight(2);
            }
            const y = option.y + (this.cardHeight / 2);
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
            push();
            translate(this.cardX + 50, option.y + this.cardHeight / 2);
            option.icon.draw([255]);
            pop();

            // Name and description to the right of the swatch
            fill(255);
            strokeWeight(8);
            stroke(0);
            textAlign(LEFT, TOP);
            textSize(28);
            text(option.name, this.cardX + 120, option.y + 17.5);
            noStroke();
            textSize(16);
            text(option.descText, this.cardX + 120, option.y + 57.5, this.cardWidth - 150);
            textAlign(CENTER, CENTER);
        }

        let btnHovered = this.isOver(this.btnX, this.btnY, this.btnWidth, this.btnHeight);
        if (btnHovered) {
            anyHovered = true;
        }

        // Draw Back Button
        if (typeof buttonSprites !== 'undefined' && buttonSprites) {
            let b;
            if (btnHovered) {
                b = BUTTON_OBJECTS.blueHover;  // Blue hover when active and hovered
            } else {
                b = BUTTON_OBJECTS.blueButton; // Blue when active
            }

            image(buttonSprites,
                this.btnX, this.btnY, this.btnWidth, this.btnHeight,
                b.x, b.y, b.w, b.h);
        } else {
            // Fallback rectangle if sprites are not loaded
            if (btnHovered) {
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
        text("Back", this.btnX + this.btnWidth / 2, this.btnY + this.btnHeight / 2);

        // Set cursor once so multiple buttons don't override each other
        cursor(anyHovered ? HAND : ARROW);
        // Optional: Add any additional drawing after the main tick
    }

    mousePressed() {
        for (const option of this.options) {
            if (this.isOver(this.cardX - 5, option.y - 5, this.cardWidth + 10, this.cardHeight + 10)) {
                option.onclick();
                this.options.forEach(opt => opt.descText = opt.desc());
                saveProgressLocal();
                return;
            }
        }

        if (this.isOver(this.btnX, this.btnY, this.btnWidth, this.btnHeight)) {
            mode = new StartScreen();
        }
    }

    isOver(x, y, w, h) {
        return scaledMouse.x >= x &&
            scaledMouse.x <= x + w &&
            scaledMouse.y >= y &&
            scaledMouse.y <= y + h;
    }
}