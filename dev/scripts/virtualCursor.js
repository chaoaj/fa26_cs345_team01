/**
 * Keyboard-controlled cursor for playing without a mouse (issue #30).
 *
 * Arrow keys move the cursor, holding Shift moves it faster. While active, its
 * position replaces scaledMouse so all existing hover/click code works unchanged.
 * Moving the real mouse hands control back to the mouse.
 */
const virtualCursor = {
    x: BASE_RES_X / 2,
    y: BASE_RES_Y / 2,
    active: false,
    speed: 500,          // base-resolution pixels per second
    fastMultiplier: 2.5, // applied while Shift is held

    /**
     * Move the cursor from arrow key input. Call once per frame, after the real
     * mouse position has been computed.
     * @param {number} dt               seconds since last frame
     * @param {{x:number,y:number}} realMouse  real mouse in base-resolution coordinates
     */
    update(dt, realMouse) {
        let dx = 0;
        let dy = 0;
        if (keyIsDown(LEFT_ARROW)) dx -= 1;
        if (keyIsDown(RIGHT_ARROW)) dx += 1;
        if (keyIsDown(UP_ARROW)) dy -= 1;
        if (keyIsDown(DOWN_ARROW)) dy += 1;

        if (dx === 0 && dy === 0) {
            // Follow the real mouse while inactive so switching never jumps
            if (!this.active && realMouse) {
                this.x = realMouse.x;
                this.y = realMouse.y;
            }
            return;
        }

        this.active = true;

        // Normalize so diagonals aren't faster
        const len = Math.hypot(dx, dy);
        const step = this.speed * (keyIsDown(SHIFT) ? this.fastMultiplier : 1) * dt;
        this.x = constrain(this.x + (dx / len) * step, 0, BASE_RES_X - 1);
        this.y = constrain(this.y + (dy / len) * step, 0, BASE_RES_Y - 1);
    },

    /** Switch back to the real mouse */
    deactivate() {
        if (this.active) {
            this.active = false;
            cursor(ARROW);
        }
    },

    /** Draw a crosshair at the cursor, in base-resolution coordinates */
    draw() {
        if (!this.active) {
            return;
        }
        noCursor(); // hide the OS cursor, which isn't moving
        push();
        const r = 10;
        strokeCap(SQUARE);
        // Dark outline so it shows on any background
        stroke(0);
        strokeWeight(5);
        line(this.x - r, this.y, this.x + r, this.y);
        line(this.x, this.y - r, this.x, this.y + r);
        // White center
        stroke(255);
        strokeWeight(2);
        line(this.x - r + 1, this.y, this.x + r - 1, this.y);
        line(this.x, this.y - r + 1, this.x, this.y + r - 1);
        pop();
    }
};

/** @returns {boolean} true if the key code is one of the arrow keys */
function isArrowKey(code) {
    return code === LEFT_ARROW || code === RIGHT_ARROW || code === UP_ARROW || code === DOWN_ARROW;
}
