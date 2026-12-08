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
    dragFrom: null,      // last position while a click key is held, for dragging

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

/**
 * @param {string} k   p5's `key` (in p5 2.x the arrow constants are strings like 'ArrowLeft')
 * @returns {boolean} true if the key is one of the arrow keys
 */
function isArrowKey(k) {
    return k === LEFT_ARROW || k === RIGHT_ARROW || k === UP_ARROW || k === DOWN_ARROW;
}

/* ------------------------------------------------------------------ *
 * Keyboard clicks and zoom (issue #31)
 *   C = left click, V = right click (hold + move cursor to drag)
 *   Z = zoom in, X = zoom out (hold)
 * ------------------------------------------------------------------ */

const KEY_LEFT_CLICK = 'c';
const KEY_RIGHT_CLICK = 'v';
// p5 2.x keyIsDown takes key names/codes, not numbers (keyIsDown(90) is always false).
// Physical key codes keep working with Shift or Caps Lock held.
const KEY_ZOOM_IN = 'KeyZ';
const KEY_ZOOM_OUT = 'KeyX';
const KEY_ZOOM_SPEED = 800; // fake scroll-wheel delta per second

/** 'left' or 'right' while a keyboard click is in progress, otherwise null */
let virtualButton = null;

/** Drop a held keyboard click without releasing it (e.g. focus lost mid-click) */
function cancelVirtualClick() {
    virtualButton = null;
    virtualCursor.dragFrom = null;
}
window.addEventListener('blur', cancelVirtualClick);

/** @returns {boolean} true if the current click (mouse or keyboard) is a left click */
function isLeftButton() {
    if (virtualButton) {
        return virtualButton === 'left';
    }
    return mouseButton === LEFT ||
        mouseButton === 'left' ||
        Boolean(mouseButton && mouseButton.left) ||
        mouseButton == null;
}

/** @returns {boolean} true if the current click (mouse or keyboard) is a right click */
function isRightButton() {
    if (virtualButton) {
        return virtualButton === 'right';
    }
    return mouseButton === RIGHT ||
        mouseButton === 'right' ||
        Boolean(mouseButton && mouseButton.right);
}

/** @returns {'left'|'right'|null} which button a key stands in for */
function clickButtonForKey(k) {
    const lower = typeof k === 'string' ? k.toLowerCase() : k;
    if (lower === KEY_LEFT_CLICK && !(mode instanceof ProgressionScreen)) return 'left';
    if (lower === KEY_RIGHT_CLICK && !keyIsDown(CONTROL)) return 'right';
    return null;
}

/**
 * Start a keyboard click. Call from keyPressed.
 * @returns {boolean} true if the key was a click key (and was handled)
 */
function virtualClickPressed(k) {
    const button = clickButtonForKey(k);
    if (!button) {
        return false;
    }
    if (virtualButton) {
        return true; // already holding a click key (or key auto-repeat)
    }
    virtualButton = button;
    virtualCursor.dragFrom = { x: virtualCursor.x, y: virtualCursor.y };
    if (mode && typeof mode.mousePressed === 'function') {
        mode.mousePressed();
    }
    return true;
}

/**
 * Finish a keyboard click. Call from keyReleased.
 * @returns {boolean} true if the key was the held click key
 */
function virtualClickReleased(k) {
    const button = clickButtonForKey(k);
    if (!button || button !== virtualButton) {
        return false;
    }
    if (mode && typeof mode.mouseReleased === 'function') {
        mode.mouseReleased();
    }
    if (mode && typeof mode.mouseClicked === 'function') {
        mode.mouseClicked();
    }
    virtualButton = null;
    virtualCursor.dragFrom = null;
    return true;
}

/**
 * Per-frame keyboard input that isn't a single key press: dragging while a
 * click key is held, and zooming while Z/X is held.
 * @param {number} dt   seconds since last frame
 */
function updateVirtualInput(dt) {
    // Drag: click key held and cursor moved since last frame
    const from = virtualCursor.dragFrom;
    if (virtualButton && from && (from.x !== virtualCursor.x || from.y !== virtualCursor.y)) {
        from.x = virtualCursor.x;
        from.y = virtualCursor.y;
        if (mode && typeof mode.mouseDragged === 'function') {
            mode.mouseDragged();
        }
    }

    // Zoom: pretend the scroll wheel is turning (negative delta = zoom in)
    let zoomDir = 0;
    if (keyIsDown(KEY_ZOOM_IN)) zoomDir -= 1;
    if (keyIsDown(KEY_ZOOM_OUT)) zoomDir += 1;
    if (zoomDir !== 0 && mode) {
        mouseWheel({ delta: zoomDir * KEY_ZOOM_SPEED * dt });
    }
}
