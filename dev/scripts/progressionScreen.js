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
        this.btnX = BASE_RES_X / 2 - this.btnWidth / 2;
        this.btnY = 120 + BASE_RES_Y - 250 + 30;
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
        cursor(anyHovered ? HAND : ARROW);
    }

    mousePressed() {
        if (this.isOver(this.btnX, this.btnY, this.btnWidth, this.btnHeight)) {
            mode = new StartScreen();
            return true;
        }
        for (const tree of treeEntries) {
            const pressed = tree.mousePressed();
            if (pressed)
                return true;
        }
        return true;
    }

    isOver(x, y, w, h) {
        return scaledMouse.x >= x &&
            scaledMouse.x <= x + w &&
            scaledMouse.y >= y &&
            scaledMouse.y <= y + h;
    }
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
        this.nodeSize = 55;
        this.headerHeight = 64;

        this.gap = 22.5;
        this.spacing = this.nodeSize + this.gap;

        this.nodes = [];
        this.edges = [];
        this.lines = [];

        this.btnWidth = BUTTON_OBJECTS.blueButton.w;
        this.btnHeight = BUTTON_OBJECTS.blueButton.h;
        this.backX = this.x - this.btnWidth - 5;
        this.btnY = this.y + this.height - this.btnHeight - 10;
        this.confirmX = this.x + 5;

        this.layout();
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
            for (const line of wrap(effect[0], defaultFont, 20, w)) {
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
        this.drawHeader();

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
                    let txt = line.txt
                    if (entry[0].at(-1) === line) {
                        txt += ':';
                    }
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
                        if (this.isOver(this.confirmX, this.btnY, this.btnWidth, this.btnHeight)) {
                            b = BUTTON_OBJECTS.blueHover;
                            this.anyHovered = true;
                        }
                        else b = BUTTON_OBJECTS.blueButton;
                    } else {
                        b = BUTTON_OBJECTS.greyButton;
                    }
                    image(buttonSprites,
                        this.confirmX, this.btnY, this.btnWidth, this.btnHeight,
                        b.x, b.y, b.w, b.h);
                } else {
                    // Fallback rectangle if sprites are not loaded
                    if (this.selectedNode.unlockable) {
                        if (this.isOver(this.confirmX, this.btnY, this.btnWidth, this.btnHeight)) {
                            fill(100, 160, 210);
                            this.anyHovered = true;
                        }
                        else fill(70, 130, 180);
                    } else {
                        fill(90);
                    }
                    stroke(255);
                    rect(this.confirmX, this.btnY, this.btnWidth, this.btnHeight, 10);
                    noStroke();
                }
                textAlign(CENTER, CENTER);
                fill(255);
                if (typeof pixelFont !== 'undefined' && pixelFont) {
                    textFont(pixelFont);
                }
                textSize(16);
                text("Unlock", this.confirmX + this.btnWidth / 2, this.btnY + this.btnHeight / 2);
            }

            if (typeof buttonSprites !== 'undefined' && buttonSprites) {
                let b = BUTTON_OBJECTS.redButton;
                if (this.isOver(this.backX, this.btnY, this.btnWidth, this.btnHeight)) {
                    b = BUTTON_OBJECTS.redHover;
                    this.anyHovered = true;
                }
                image(buttonSprites,
                    this.backX, this.btnY, this.btnWidth, this.btnHeight,
                    b.x, b.y, b.w, b.h);
            } else {
                // Fallback rectangle if sprites are not loaded
                fill(180, 130, 70);
                stroke(255);
                rect(this.backX, this.btnY, this.btnWidth, this.btnHeight, 10);
                noStroke();
            }
            textAlign(CENTER, CENTER);
            fill(255);
            if (typeof pixelFont !== 'undefined' && pixelFont) {
                textFont(pixelFont);
            }
            textSize(16);
            text("Back", this.backX + this.btnWidth / 2, this.btnY + this.btnHeight / 2);
        } else {
            // Connections
            for (const edge of this.edges) {
                this.drawLine(edge.from, edge.to);
            }

            // Nodes
            for (const position of this.nodes) {
                this.drawNode(position);
            }
            noStroke();
            fill(60, 60, 85);
            const w = this.maxWidth / 2;
            const h = this.height / 2;

            const x = this.x - this.maxWidth / 2 + w;
            const y = this.y + h;
            beginShape();
            vertex(x + w, this.btnY);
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
            vertex(x - w, this.btnY);
            endShape(CLOSE);
            fill(255);
            textSize(24);
            textAlign(CENTER, CENTER);
            text(`Victory Points: ${this.root.victoryPoints}`, this.x, (this.y + this.height + this.btnY) / 2);
        }
        pop();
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

    get height() {
        const nodeBottom = Math.max(
            ...this.nodes.map(n => n.y + this.nodeSize / 2)
        );

        return Math.max(
            nodeBottom - this.y,
            this.minHeight
        );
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
        } else if (this.flip >= 1 && this.isOver(x - this.nodeSize / 2, y - this.nodeSize / 2, this.nodeSize, this.nodeSize)) {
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
        // drawingContext.shadowColor = "transparent";
        // rectMode(CENTER);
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

        // rect(
        //     x,
        //     y,
        //     this.nodeSize,
        //     this.nodeSize,
        //     8
        // );

        // Node icon
        if (node.icon) {
            push();

            translate(x, y);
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

            // Unlock button
            if (!node.unlocked &&
                this.isOver(
                    this.confirmX,
                    this.btnY,
                    this.btnWidth,
                    this.btnHeight
                )) {
                if (node.unlockable) {
                    node.unlock();
                    this.backToTree();
                }
                return true;
            }

            // Back button
            if (this.isOver(
                this.backX,
                this.btnY,
                this.btnWidth,
                this.btnHeight
            )) {
                this.backToTree();
                return true;
            }

            return false;
        }

        // Tree view: check node clicks
        for (const position of this.nodes) {
            const { node, x, y } = position;

            if (this.isOver(
                x - this.nodeSize / 2,
                y - this.nodeSize / 2,
                this.nodeSize,
                this.nodeSize
            )) {
                this.selectNode(node);
                return true;
            }
        }

        return false;
    }
}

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