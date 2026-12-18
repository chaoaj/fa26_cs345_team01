// Difficulty selection screen.
class ProgressionScreen {
    constructor() {
        this.diffWidth = 300;
        this.diffHeight = 60;
        this.diffGap = 30;
        this.diffX = BASE_RES_X / 2 - this.diffWidth / 2;

        // Stack the buttons vertically, one below the other
        this.btnWidth = BUTTON_OBJECTS.blueButton.w;
        this.btnHeight = BUTTON_OBJECTS.blueButton.h;
        this.btnX = (BASE_RES_X - this.btnWidth) / 2;
        this.loadBtnX = BASE_RES_X / 2 - 250;
        this.saveBtnX = BASE_RES_X / 2 + 104;
        this.btnY = 610;
        this.copiedOpacity = 0;
        this.copiedLength = 1.5;
        this.loadTxt = false;
        this.loadString = '';
        this.time = 0;

        const centerX = BASE_RES_X / 2;

        this.loadInputW = treeEntries[0].maxWidth * 1.5;
        this.loadSubmitW = 42;
        this.loadH = 32;
        const gap = 8;

        this.loadInputX = centerX - this.loadSubmitW / 2 - gap / 2;
        this.loadSubmitX = centerX + this.loadInputW / 2 + gap / 2;
        this.copiedOpacityTxt = 'Copied Save Code to Clipboard';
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
        for (const tree of treeEntries) {
            tree.tick(dt);
        }
        if (this.copiedOpacity > 0) {
            this.copiedOpacity -= dt / this.copiedLength;
        }
        this.time += dt;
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
        text("Unlocks", BASE_RES_X / 2, 70);

        const x = BASE_RES_X / 2;
        // Difficulty buttons
        for (const tree of treeEntries) {
            tree.draw();
            if (tree.anyHovered)
                anyHovered = true;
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
            rect(this.btnX, this.btnY, this.btnWidth, this.btnHeight, 10);
            noStroke();
        }

        let loadHovered = this.isOver(this.loadBtnX, this.btnY, this.btnWidth, this.btnHeight);
        if (loadHovered) {
            anyHovered = true;
        }

        // Draw Save Button
        if (typeof buttonSprites !== 'undefined' && buttonSprites) {
            let b;
            if (loadHovered) {
                b = BUTTON_OBJECTS.greyHover;  // Red hover when active and hovered
            } else {
                b = BUTTON_OBJECTS.greyButton; // Red when active
            }

            image(buttonSprites,
                this.loadBtnX, this.btnY, this.btnWidth, this.btnHeight,
                b.x, b.y, b.w, b.h);
        } else {
            // Fallback rectangle if sprites are not loaded
            if (loadHovered) {
                fill(200);
            } else {
                fill(155);
            }
            rect(this.loadBtnX, this.btnY, this.btnWidth, this.btnHeight, 10);
            noStroke();
        }

        let saveHovered = this.isOver(this.saveBtnX, this.btnY, this.btnWidth, this.btnHeight);
        if (saveHovered) {
            anyHovered = true;
        }

        // Draw Save Button
        if (typeof buttonSprites !== 'undefined' && buttonSprites) {
            let b;
            if (saveHovered) {
                b = BUTTON_OBJECTS.redHover;  // Red hover when active and hovered
            } else {
                b = BUTTON_OBJECTS.redButton; // Red when active
            }

            image(buttonSprites,
                this.saveBtnX, this.btnY, this.btnWidth, this.btnHeight,
                b.x, b.y, b.w, b.h);
        } else {
            // Fallback rectangle if sprites are not loaded
            if (saveHovered) {
                fill(208, 52, 61);
            } else {
                fill(155, 32, 47);
            }
            stroke(255);
            rect(this.saveBtnX, this.btnY, this.btnWidth, this.btnHeight, 10);
            noStroke();
        }

        // Confirm Text Label
        fill(255);
        if (typeof pixelFont !== 'undefined' && pixelFont) {
            textFont(pixelFont);
        }
        textSize(16);
        text("Load", this.loadBtnX + this.btnWidth / 2, this.btnY + this.btnHeight / 2);
        text("Back", this.btnX + this.btnWidth / 2, this.btnY + this.btnHeight / 2);
        text("Save", this.saveBtnX + this.btnWidth / 2, this.btnY + this.btnHeight / 2);
        cursor(anyHovered ? HAND : ARROW);
        textAlign(CENTER, CENTER);
        if (this.copiedOpacity > 0) {
            drawingContext.shadowOffsetX = 0;
            drawingContext.shadowOffsetY = 0;
            drawingContext.shadowBlur = 8;
            drawingContext.shadowColor = color(0, 0, 0, 200);
            textSize(24);
            noStroke();
            fill(255, 255, 255, Math.pow(this.copiedOpacity, 1.5) * 255);
            text(this.copiedOpacityTxt, BASE_RES_X / 2, this.btnY - 100 * this.copiedOpacity - 10);
            drawingContext.shadowColor = 'transparent';
        }

        if (this.loadTxt) {
            push();
            noStroke();
            fill(0, 0, 0, 90);
            rect(0, 0, BASE_RES_X, BASE_RES_Y);
            const centerY = BASE_RES_Y / 2;

            const mainW = this.loadInputW;
            const btnW = this.loadSubmitW;
            const h = this.loadH;

            const mainX = this.loadInputX;
            const btnX = this.loadSubmitX;

            // Main input box
            fill(45, 45, 70);
            stroke(255);
            strokeWeight(1);
            drawPixelBox(mainX, centerY, mainW, h);

            if (this.isOver(this.loadSubmitX - this.loadSubmitW / 2, (BASE_RES_Y - this.loadH) / 2, this.loadSubmitW, this.loadH)) {
                anyHovered = true;
                fill(75, 80, 110);
                cursor(HAND);
            }
            // Load button
            drawPixelBox(btnX, centerY, btnW, h);

            // drawingContext.shadowColor = 'transparent';
            textFont(pixelFont);
            textSize(16);
            textAlign(CENTER, CENTER);
            fill(255);
            noStroke();

            text(this.loadString, mainX, centerY);
            const lineX = mainX + textWidth(this.loadString) / 2 + 4;
            textSize(32);
            text('⏎', btnX, centerY - 2);

            const alpha = 127.5 + 127.5 * sin(this.time * TWO_PI);
            fill(255, 255, 255, alpha);
            rectMode(CENTER);
            rect(lineX, centerY, 2.5, 16);
            // DRAW ENTER BTN
            pop();
        }
    }

    mousePressed() {
        if (this.loadTxt) {
            if (this.isOver(this.loadSubmitX - this.loadSubmitW / 2, (BASE_RES_Y - this.loadH) / 2, this.loadSubmitW, this.loadH)) {
                uiClickSound.play();
                const imp = importUnlockString(this.loadString);
                if (imp !== false && imp !== true) {
                    this.copiedOpacity = 1;
                    this.copiedOpacityTxt = imp;
                }
                this.loadTxt = false;
                this.loadString = '';
            }
            return true;
        }
        if (this.isOver(this.btnX, this.btnY, this.btnWidth, this.btnHeight)) {
            uiClickSound.play();
            mode = new StartScreen();
            return true;
        } else if (this.isOver(this.saveBtnX, this.btnY, this.btnWidth, this.btnHeight)) {
            uiClickSound.play();
            const unlockString = exportUnlockString();
            navigator.clipboard.writeText(unlockString);
            this.copiedOpacity = 1;
            this.copiedOpacityTxt = 'Copied Save Code to Clipboard';
            this.loadTxt = false;
            return true;
        } else if (this.isOver(this.loadBtnX, this.btnY, this.btnWidth, this.btnHeight)) {
            uiClickSound.play();
            this.loadTxt = true;
            this.loadString = '';
            return true;
        }
        for (const tree of treeEntries) {
            const pressed = tree.mousePressed();
            if (pressed) {                
                if (this.loadTxt)
                    this.loadTxt = false;
                return true;
            }
        }
        return true;
    }

    keyPressed() {
        if (this.loadTxt) {
            if (key === 'Escape') {
                this.loadTxt = false;
                this.loadString = '';
            }
            else if (key === 'Enter') {
                const imp = importUnlockString(this.loadString);
                if (imp !== false && imp !== true) {
                    this.copiedOpacity = 1;
                    this.copiedOpacityTxt = imp;
                }
                this.loadTxt = false;
                this.loadString = '';
            }
            else if (/^[0-9a-fA-F]$/.test(key)) {
                this.loadString += key.toUpperCase();
            }
            else if (key === BACKSPACE) {
                this.loadString = this.loadString.slice(0, -1);
            }
            else if (key === DELETE) {
                this.loadString = '';
            }
            else if (keyIsDown(CONTROL) && key === 'v') {
                navigator.clipboard.readText().then(text => {
                    this.loadString += text.toUpperCase();
                });
            }
        }
    }

    mouseWheel(event) {
        for (const tree of treeEntries) {
            if (tree.mouseWheel(event))
                return false;
        }
    }

    mouseReleased() {
        for (const tree of treeEntries) {
            tree.mouseReleased();
        }
    }

    mouseDragged() {
        for (const tree of treeEntries) {
            tree.mouseDragged();
        }
    }

    mouseWheel(event) {
        for (const tree of treeEntries) {
            if (tree.mouseWheel(event))
                return false;
        }
    }

    isOver(x, y, w, h) {
        return scaledMouse.x >= x &&
            scaledMouse.x <= x + w &&
            scaledMouse.y >= y &&
            scaledMouse.y <= y + h;
    }
}

function drawPixelBox(cx, cy, w, h) {
    beginShape();
    vertex(cx - w / 2 + 5, cy - h / 2);
    vertex(cx - w / 2 + 10, cy - h / 2);
    vertex(cx - w / 2 + 10, cy - h / 2 - 5);
    vertex(cx + w / 2 - 10, cy - h / 2 - 5);
    vertex(cx + w / 2 - 10, cy - h / 2);
    vertex(cx + w / 2 - 5, cy - h / 2);
    vertex(cx + w / 2 - 5, cy - h / 2 + 5);
    vertex(cx + w / 2, cy - h / 2 + 5);
    vertex(cx + w / 2, cy + h / 2 - 5);
    vertex(cx + w / 2 - 5, cy + h / 2 - 5);
    vertex(cx + w / 2 - 5, cy + h / 2);
    vertex(cx + w / 2 - 10, cy + h / 2);
    vertex(cx + w / 2 - 10, cy + h / 2 + 5);
    vertex(cx - w / 2 + 10, cy + h / 2 + 5);
    vertex(cx - w / 2 + 10, cy + h / 2);
    vertex(cx - w / 2 + 5, cy + h / 2);
    vertex(cx - w / 2 + 5, cy + h / 2 - 5);
    vertex(cx - w / 2, cy + h / 2 - 5);
    vertex(cx - w / 2, cy - h / 2 + 5);
    vertex(cx - w / 2 + 5, cy - h / 2 + 5);
    endShape(CLOSE);
}

class ProgressTree {
    constructor(root, x, y, maxWidth, minHeight) {
        this.root = root;
        this.x = x;
        this.y = y;
        this.maxWidth = maxWidth;
        this.minHeight = minHeight;
        this.victoryPoints = root.victoryPoints;
        this.flip = 1;             // 1 = animation finished
        this.flipDuration = 0.3;   // seconds
        this.showingDetails = false;
        this.targetDetails = false;

        // Dimensions
        this.nodeSize = 48;
        this.headerHeight = 64;
        this.footerHeight = 85;

        this.gap = 18;
        this.spacing = this.nodeSize + this.gap;

        this.scrollY = 0;
        this.maxScrollY = 0;
        this.scrollSpeed = 40;
        this.scrollBarWidth = 8;
        this.scrollBarDragging = false;
        this.scrollBarDragOffset = 0;

        this.nodes = [];
        this.edges = [];
        this.lines = [];

        this.btnWidth = BUTTON_OBJECTS.blueButton.w;
        this.btnHeight = BUTTON_OBJECTS.blueButton.h;
        this.treeBottom = this.y + this.minHeight - this.footerHeight;
        this.treeBottomBtn = this.y + this.minHeight - this.footerHeight + (this.footerHeight - this.btnHeight) / 2;

        this.layout();
    }

    get height() {
        return this.minHeight;
    }

    get treeTop() {
        return this.y + this.headerHeight;
    }

    get treeHeight() {
        return Math.max(0, this.treeBottom - this.treeTop);
    }

    get contentHeight() {
        return this.nodeBottom - this.treeTop;
    }

    updateScroll() {
        this.maxScrollY = Math.max(
            0,
            this.contentHeight - this.treeHeight
        );

        this.scrollY = constrain(
            this.scrollY,
            0,
            this.maxScrollY > 0 ? this.maxScrollY + this.gap : 0
        );

        this.scrollBarH = this.contentHeight > 0
            ? Math.max(20, this.treeHeight * this.treeHeight / this.contentHeight)
            : this.treeHeight;

        this.scrollBarH = Math.min(this.treeHeight, this.scrollBarH);

        this.scrollBarY = this.maxScrollY > 0
            ? this.scrollY / this.maxScrollY * (this.treeHeight - this.scrollBarH)
            : 0;
    }

    tick(dt) {
        if (this.flip >= 1) return;

        this.flip = Math.min(1, this.flip + dt / this.flipDuration);

        if (this.flip >= 1) {
            this.showingDetails = this.targetDetails;

            if (!this.showingDetails) {
                this.selectedNode = null;
            }
        }
    }

    selectNode(node) {
        if (this.flip < 1 || this.showingDetails) return;

        this.selectedNode = node;
        this.textLayout();

        this.targetDetails = true;
        this.flip = 0;
    }

    backToTree() {
        if (this.flip < 1) return;

        this.targetDetails = false;
        this.flip = 0;
    }

    textLayout() {
        this.lines = [];
        let y = this.y + this.headerHeight;
        let cw = wrap(this.selectedNode.name, pixelFont, 24, this.maxWidth - 72).length - 1;
        y += 28 * cw;
        const mw = this.maxWidth - 72 - 24;
        textSize(20);
        for (const effect of this.selectedNode.effectStrings) {
            let sy = y;
            const el = []
            const w = mw - textWidth(effect[1]);
            for (const line of wrap(effect[0] + ':', defaultFont, 20, w)) {
                el.push({
                    y,
                    txt: line
                })
                y += 20;
            }
            let ey = y;
            let cy = (ey + sy - 20) / 2;
            this.lines.push([el, {
                y: cy,
                txt: effect[1]
            }]);
            y += 10;
        }
    }

    layout() {
        this.nodes = [];
        this.edges = [];

        // Count leaves in each subtree
        const getLeaves = (node) => {
            if (!node.children.length) return 1;

            return node.children.reduce(
                (sum, child) => sum + getLeaves(child),
                0
            );
        };

        // Position nodes recursively
        const positionNode = (node, level, left) => {
            const leaves = getLeaves(node);

            const nodeX = !node.children.length
                ? left + this.spacing / 2
                : left + leaves * this.spacing / 2;

            const position = {
                node,
                x: nodeX,
                y: this.y + this.headerHeight + this.nodeSize / 2
                    + level * this.spacing
            };

            this.nodes.push(position);

            let childLeft = left;

            for (const child of node.children) {
                const childLeaves = getLeaves(child);

                const childPosition = positionNode(
                    child,
                    level + 1,
                    childLeft
                );

                this.edges.push({
                    from: position,
                    to: childPosition
                });

                childLeft += childLeaves * this.spacing;
            }

            return position;
        };

        const totalLeaves = getLeaves(this.root);
        const treeWidth = totalLeaves * this.spacing;

        positionNode(
            this.root,
            0,
            this.x - treeWidth / 2
        );

        // Center root
        const offset = this.x - this.nodes[0].x;

        for (const position of this.nodes) {
            position.x += offset;
        }

        this.backX = this.x - this.btnWidth - 5;
        this.confirmX = this.x + 5;
        this.btnY = 610;
        this.nodeBottom = Math.max(
            ...this.nodes.map(n => n.y + this.nodeSize / 2)
        );
        this.updateScroll();
    }

    drawHeader() {
        push();
        if (typeof pixelFont !== 'undefined' && pixelFont) {
            textFont(pixelFont);
        }
        const headerY = this.y + this.headerHeight / 2;

        let txt = this.selectedNode ? this.selectedNode.name : this.root.treeName;
        if (this.selectedNode) {
            push();
            translate(
                this.x - this.maxWidth / 2 + 36,
                headerY
            );
            scale(48 / 42);
            this.selectedNode.icon.draw();
            pop();
        } else {
            push();
            translate(
                this.x - this.maxWidth / 2 + 36,
                headerY
            );
            this.root.treeIcon.draw();
            pop();
        }

        strokeWeight(4);
        stroke(this.root.treeColor);
        fill(255);
        textAlign(LEFT, TOP);
        textSize(24);
        textWrap(WORD)
        text(
            txt,
            this.x - this.maxWidth / 2 + 72,
            headerY - 12,
            this.maxWidth - 72
        );

        pop();
    }

    drawScrollBar() {
        if (this.maxScrollY <= 0)
            return;

        const x = this.x + this.maxWidth / 2 - this.scrollBarWidth - 3;
        const y = this.treeTop;

        // Track
        noStroke();
        fill(20, 20, 35, 150);
        rect(x, y, this.scrollBarWidth, this.treeHeight);

        // Thumb
        fill(this.scrollBarDragging ? 255 : 150);
        rect(
            x,
            y + this.scrollBarY,
            this.scrollBarWidth,
            this.scrollBarH
        );
    }

    draw() {
        push();

        const progress = this.flip;
        const scaleX = Math.max(0.001, Math.abs(1 - 2 * progress));

        // Scale around the center of the panel.
        translate(this.x, 0);
        scale(scaleX, 1);
        translate(-this.x, 0);

        drawingContext.shadowOffsetX = 0;
        drawingContext.shadowOffsetY = 4;
        drawingContext.shadowBlur = 8;
        drawingContext.shadowColor = color(0, 0, 0, 100);

        noStroke();
        this.drawPanel();
        this.anyHovered = false;

        textFont(defaultFont);

        const showDetails = progress < 0.5
            ? this.showingDetails
            : this.targetDetails;
        if (showDetails) {
            textSize(20);
            fill(255);
            noStroke();
            for (const entry of this.lines) {
                textAlign(LEFT, TOP);
                textStyle(NORMAL);
                for (const line of entry[0]) {
                    let txt = line.txt;
                    text(txt, this.x - this.maxWidth / 2 + 72, line.y);
                }
                textStyle(ITALIC);
                textAlign(RIGHT, TOP);
                text(entry[1].txt, this.x + this.maxWidth / 2 - 24, entry[1].y);
            }
            textStyle(NORMAL);
            if (!this.selectedNode.unlocked) {
                if (typeof buttonSprites !== 'undefined' && buttonSprites) {
                    let b;
                    if (this.selectedNode.unlockable) {
                        if (this.isOver(this.confirmX, this.treeBottomBtn, this.btnWidth, this.btnHeight)) {
                            b = BUTTON_OBJECTS.blueHover;
                            this.anyHovered = true;
                        }
                        else b = BUTTON_OBJECTS.blueButton;
                    } else {
                        b = BUTTON_OBJECTS.greyButton;
                    }
                    image(buttonSprites,
                        this.confirmX, this.treeBottomBtn, this.btnWidth, this.btnHeight,
                        b.x, b.y, b.w, b.h);
                } else {
                    // Fallback rectangle if sprites are not loaded
                    if (this.selectedNode.unlockable) {
                        if (this.isOver(this.confirmX, this.treeBottomBtn, this.btnWidth, this.btnHeight)) {
                            fill(100, 160, 210);
                            this.anyHovered = true;
                        }
                        else fill(70, 130, 180);
                    } else {
                        fill(90);
                    }
                    stroke(255);
                    rect(this.confirmX, this.treeBottomBtn, this.btnWidth, this.btnHeight, 10);
                    noStroke();
                }
                textAlign(CENTER, CENTER);
                fill(255);
                if (typeof pixelFont !== 'undefined' && pixelFont) {
                    textFont(pixelFont);
                }
                textSize(16);
                text("Unlock", this.confirmX + this.btnWidth / 2, this.treeBottomBtn + this.btnHeight / 2);
            }

            if (typeof buttonSprites !== 'undefined' && buttonSprites) {
                let b = BUTTON_OBJECTS.redButton;
                if (this.isOver(this.backX, this.treeBottomBtn, this.btnWidth, this.btnHeight)) {
                    b = BUTTON_OBJECTS.redHover;
                    this.anyHovered = true;
                }
                image(buttonSprites,
                    this.backX, this.treeBottomBtn, this.btnWidth, this.btnHeight,
                    b.x, b.y, b.w, b.h);
            } else {
                // Fallback rectangle if sprites are not loaded
                fill(180, 130, 70);
                stroke(255);
                rect(this.backX, this.treeBottomBtn, this.btnWidth, this.btnHeight, 10);
                noStroke();
            }
            textAlign(CENTER, CENTER);
            fill(255);
            if (typeof pixelFont !== 'undefined' && pixelFont) {
                textFont(pixelFont);
            }
            textSize(16);
            text("Back", this.backX + this.btnWidth / 2, this.treeBottomBtn + this.btnHeight / 2);
        } else {
            // Clip to tree viewport only
            // drawingContext.save();
            // drawingContext.beginPath();
            // drawingContext.rect(
            //     this.x - this.maxWidth / 2,
            //     this.treeTop,
            //     this.maxWidth,
            //     this.treeHeight
            // );
            // drawingContext.clip();

            // Scroll tree contents
            push();
            translate(0, -this.scrollY);

            const top = this.treeTop + this.scrollY;
            const bottom = this.treeBottom + 5 + this.scrollY;

            for (const edge of this.edges) {
                const minY = Math.min(edge.from.y, edge.to.y);
                const maxY = Math.max(edge.from.y, edge.to.y);

                if (
                    maxY + this.nodeSize / 2 < top ||
                    minY - this.nodeSize / 2 > bottom
                ) continue;

                this.drawClippedLine(edge.from, edge.to);
            }

            for (const position of this.nodes) {
                if (
                    position.y < top ||
                    position.y - this.nodeSize / 2 > bottom
                ) continue;

                this.drawNode(position);
            }

            pop();
            // drawingContext.restore();

            // Fixed footer
            noStroke();
            fill(60, 60, 85);

            const w = this.maxWidth / 2;
            const y = this.treeBottom + this.footerHeight / 2;

            rectMode(CENTER);
            rect(this.x, y, this.maxWidth - 20, this.footerHeight - 10);
            rectMode(CORNER);

            fill(255);
            textSize(24);
            textAlign(CENTER, CENTER);

            text(
                `Victory Points: ${this.root.victoryPoints}`,
                this.x,
                y
            );
            this.drawScrollBar();
        }
        this.drawHeader();
        pop();
        textFont(defaultFont);
    }

    drawPanel() {
        const left = this.x - this.maxWidth / 2;
        const top = this.y;
        const w = this.maxWidth / 2;
        const h = this.height / 2;

        const x = left + w;
        const y = top + h;

        noStroke();
        fill(45, 45, 70);

        beginShape();
        vertex(x - w + 5, y - h);
        vertex(x - w + 10, y - h);
        vertex(x - w + 10, y - h - 5);
        vertex(x + w - 10, y - h - 5);
        vertex(x + w - 10, y - h);
        vertex(x + w - 5, y - h);
        vertex(x + w - 5, y - h + 5);
        vertex(x + w, y - h + 5);
        vertex(x + w, y + h - 5);
        vertex(x + w - 5, y + h - 5);
        vertex(x + w - 5, y + h);
        vertex(x + w - 10, y + h);
        vertex(x + w - 10, y + h + 5);
        vertex(x - w + 10, y + h + 5);
        vertex(x - w + 10, y + h);
        vertex(x - w + 5, y + h);
        vertex(x - w + 5, y + h - 5);
        vertex(x - w, y + h - 5);
        vertex(x - w, y - h + 5);
        vertex(x - w + 5, y - h + 5);
        endShape(CLOSE);
    }

    drawLine(from, to) {
        const angle = Math.atan2(
            to.y - from.y,
            to.x - from.x
        );

        const radius = this.nodeSize / 2;

        const startX = from.x + Math.cos(angle) * radius;
        const startY = from.y + Math.sin(angle) * radius;

        const endX = to.x - Math.cos(angle) * radius;
        const endY = to.y - Math.sin(angle) * radius;

        const condition = from.node.unlocked && to.node.unlockable;
        const col = condition ? 255 : (to.node.blocked ? color(255, 50, 50) : 150);
        stroke(col);
        strokeWeight(1.5);

        line(
            startX,
            startY,
            endX,
            endY
        );
    }

    drawClippedLine(from, to) {
        const left = this.x - this.maxWidth / 2;
        const right = this.x + this.maxWidth / 2;
        const top = this.treeTop + this.scrollY;
        const bottom = this.treeBottom + 10 + this.scrollY;

        let x1 = from.x;
        let y1 = from.y;
        let x2 = to.x;
        let y2 = to.y;

        const dx = x2 - x1;
        const dy = y2 - y1;

        let t0 = 0;
        let t1 = 1;

        const p = [-dx, dx, -dy, dy];
        const q = [x1 - left, right - x1, y1 - top, bottom - y1];

        for (let i = 0; i < 4; i++) {
            if (p[i] === 0) {
                if (q[i] < 0) return;
                continue;
            }

            const r = q[i] / p[i];

            if (p[i] < 0) {
                t0 = Math.max(t0, r);
            } else {
                t1 = Math.min(t1, r);
            }

            if (t0 > t1) return;
        }

        this.drawLine(
            {
                x: x1 + t0 * dx,
                y: y1 + t0 * dy,
                node: from.node
            },
            {
                x: x1 + t1 * dx,
                y: y1 + t1 * dy,
                node: to.node
            }
        );
    }

    drawNode(position) {
        const { node, x, y } = position;

        push();

        // Node background
        strokeWeight(1);
        if (node.unlocked) {
            if (node.hvrColor)
                fill(node.hvrColor);
            else fill(75, 80, 110);
            stroke(255);
        } else if (
            !mode.loadTxt &&
            this.flip >= 1 &&
            this.isOver(
                this.x - this.maxWidth / 2,
                this.treeTop,
                this.maxWidth,
                this.treeHeight
            ) &&
            this.isOver(
                x - this.nodeSize / 2,
                y - this.scrollY - this.nodeSize / 2,
                this.nodeSize,
                this.nodeSize
            )
        ) {
            this.anyHovered = true;
            if (node.hvrColor)
                fill(node.hvrColor);
            else fill(75, 80, 110);
            if (node.blocked)
                stroke(255, 50, 50);
            else stroke(255);
        } else if (node.blocked) {
            if (node.bgColor)
                fill(node.bgColor);
            else fill(45, 45, 70);
            stroke(255, 50, 50);
        } else if (node.unlockable) {
            if (node.hvrColor)
                fill(node.hvrColor);
            else fill(60, 60, 85);
            stroke(150);
        } else {
            if (node.bgColor)
                fill(node.bgColor);
            else fill(45, 45, 70);
            stroke(150);
        }
        const wh = this.nodeSize / 2;
        beginShape();
        if (!node.unlocked) {
            vertex(x + wh, y + wh);
        } else {
            vertex(x + wh, y + wh - 10);
            vertex(x + wh - 5, y + wh - 10);
            vertex(x + wh - 5, y + wh - 5);
            vertex(x + wh - 10, y + wh - 5);
            vertex(x + wh - 10, y + wh);
        }

        vertex(x - wh + 10, y + wh);
        vertex(x - wh + 10, y + wh - 5);
        vertex(x - wh + 5, y + wh - 5);
        vertex(x - wh + 5, y + wh - 10);
        vertex(x - wh, y + wh - 10);

        vertex(x - wh, y - wh + 10);
        vertex(x - wh + 5, y - wh + 10);
        vertex(x - wh + 5, y - wh + 5);
        vertex(x - wh + 10, y - wh + 5);
        vertex(x - wh + 10, y - wh);

        vertex(x + wh - 10, y - wh);
        vertex(x + wh - 10, y - wh + 5);
        vertex(x + wh - 5, y - wh + 5);
        vertex(x + wh - 5, y - wh + 10);
        vertex(x + wh, y - wh + 10);
        endShape(CLOSE);

        // Node icon
        if (node.icon) {
            push();

            translate(x, y);
            scale(0.8)
            node.icon.draw();

            pop();
        }

        if (!node.unlocked) {
            push()
            textSize(8);
            fill(node.unlockable ? 255 : 150);
            strokeWeight(0);
            textAlign(CENTER, CENTER);
            text(node.cost, x + 1 + (this.nodeSize - 18) / 2, y + 0.5 + (this.nodeSize - 18) / 2);
            pop();
        }

        pop();
    }

    isOver(x, y, w, h) {
        return scaledMouse.x >= x &&
            scaledMouse.x <= x + w &&
            scaledMouse.y >= y &&
            scaledMouse.y <= y + h;
    }

    mousePressed() {
        if (this.flip < 1)
            return false;

        // Detail view
        if (this.selectedNode) {
            const node = this.selectedNode;

            if (!node.unlocked &&
                this.isOver(this.confirmX, this.treeBottomBtn, this.btnWidth, this.btnHeight)) {
                if (node.unlockable) {
                    node.unlock();
                    pleasantChime.play();
                    this.backToTree();
                }
                return true;
            }

            if (this.isOver(this.backX, this.treeBottomBtn, this.btnWidth, this.btnHeight)) {
                uiClickSound.play();
                this.backToTree();
                return true;
            }

            return false;
        }

        // Scrollbar interaction
        if (this.maxScrollY > 0) {
            const barX = this.x + this.maxWidth / 2 - this.scrollBarWidth - 3;
            const barY = this.treeTop + this.scrollBarY;

            if (this.isOver(
                barX - 4,
                this.treeTop,
                this.scrollBarWidth + 8,
                this.treeHeight
            )) {
                this.scrollBarDragging = true;

                if (this.isOver(
                    barX - 4,
                    barY,
                    this.scrollBarWidth + 8,
                    this.scrollBarH
                )) {
                    this.scrollBarDragOffset = scaledMouse.y - barY;
                } else {
                    this.scrollBarDragOffset = this.scrollBarH / 2;
                    this.dragScrollBar();
                }

                return true;
            }
        }

        // Tree viewport
        if (!this.isOver(
            this.x - this.maxWidth / 2,
            this.treeTop,
            this.maxWidth,
            this.treeHeight
        )) {
            uiClickSound.play();
            return false;
        }

        for (const position of this.nodes) {
            const { node, x, y } = position;

            if (this.isOver(
                x - this.nodeSize / 2,
                y - this.scrollY - this.nodeSize / 2,
                this.nodeSize,
                this.nodeSize
            )) {
                if (keyIsDown(SHIFT) && this.root.victoryPoints >= node.cost) {
                    node.unlock();
                } else {
                    uiClickSound.play();
                    this.selectNode(node);
                }
                return true;
            }
        }

        return false;
    }

    dragScrollBar() {
        const availableTrack = this.treeHeight - this.scrollBarH;

        if (availableTrack <= 0)
            return;

        const thumbY = constrain(
            scaledMouse.y - this.treeTop - this.scrollBarDragOffset,
            0,
            availableTrack
        );

        this.scrollY = thumbY / availableTrack * this.maxScrollY;

        this.updateScroll();
    }

    mouseDragged() {
        if (!this.scrollBarDragging)
            return false;

        this.dragScrollBar();
        return true;
    }

    mouseReleased() {
        this.scrollBarDragging = false;
    }

    mouseWheel(event) {
        if (this.selectedNode || this.flip < 1)
            return false;

        if (!this.isOver(
            this.x - this.maxWidth / 2,
            this.treeTop,
            this.maxWidth,
            this.treeHeight
        )) {
            return false;
        }

        this.scrollY = constrain(
            this.scrollY + event.delta * this.scrollSpeed / 80,
            0,
            this.maxScrollY > 0 ? this.maxScrollY + this.gap : 0
        );
        this.scrollBarY = this.maxScrollY > 0
            ? this.scrollY / this.maxScrollY * (this.treeHeight - this.scrollBarH)
            : 0;
        return true;
    }
}

// Turn string into array of strings for knowing line wrap in advance
function wrap(str, font, size, width) {
    if (width <= 0)
        return str.split('\n');

    textFont(font);
    textSize(size);

    const lines = [];

    for (const paragraph of str.split('\n')) {
        const words = paragraph.split(' ');
        let current = '';

        for (const word of words) {
            const test = current === ''
                ? word
                : current + ' ' + word;

            if (textWidth(test) <= width) {
                current = test;
            } else {
                if (current !== '')
                    lines.push(current);
                current = word;
            }
        }

        lines.push(current);
    }

    return lines;
}