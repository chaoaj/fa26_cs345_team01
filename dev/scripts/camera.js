// Camera speed
const CAMERA_SPEED = 500;
let RES_X = 1280;
let RES_Y = 720;
const BASE_RES_X = RES_X;
const BASE_RES_Y = RES_Y;

const mScale = 3;
let MAP_W = RES_X * mScale;
let MAP_H = RES_Y * mScale;

// Can't zoom out beyond bounds of map
let minZoom = Math.max(
    RES_X / MAP_W,
    RES_Y / MAP_H
);
const maxZoom = 5;

const RESOLUTIONS = [
    [800, 450],
    [960, 540],
    [1024, 576],
    [1152, 648],
    [1280, 720], // Starting
    [1366, 700],
    [1600, 900],
    [1920, 1080],
    [2560, 1440],
    [3840, 2160]
];

function resizeScreen(resIndex = RESOLUTIONS.indexOf([1280, 720])) {
    // if (resIndex === gameState.resolution)
    //     return;
    if (resIndex < 0 || resIndex >= RESOLUTIONS.length) {
        resIndex = RESOLUTIONS.indexOf([1280, 720])
    }
    const r = RESOLUTIONS[resIndex];
    gameState.resolution = resIndex;
    RES_X = r[0];
    RES_Y = r[1];
    gameState.scaleFactor.w = (RES_X >= RES_Y ? RES_X : RES_Y) / BASE_RES_X;
    gameState.scaleFactor.h = (RES_X >= RES_Y ? RES_Y : RES_X) / BASE_RES_Y;
    resizeCanvas(RES_X, RES_Y);
}

function fitToScreen() {
    gameState.resolution = 4;
    RES_X = windowWidth;
    RES_Y = windowHeight;
    gameState.scaleFactor.w = (RES_X >= RES_Y ? RES_X : RES_Y) / BASE_RES_X;
    gameState.scaleFactor.h = (RES_X >= RES_Y ? RES_Y : RES_X) / BASE_RES_Y;
    resizeCanvas(RES_X, RES_Y);
}

// Camera in use
let camera;

/**
 * Camera class.
 * Handles what portion of the map the canvas is showing
 */
class Camera {
    constructor(x = MAP_W / 2, y = MAP_H / 2, zoom = 1) {
        this.x = x;
        this.y = y;
        this.zoom = zoom;
    }

    /**
     * Zooms in to draw specific areas of the map.
     * Allows us to draw using map coordinates and they automatically correspond to the screen coordinates
     */
    begin() {
        push();

        translate(BASE_RES_X / 2, BASE_RES_Y / 2);
        scale(this.zoom);
        translate(-this.x, -this.y);
    }

    /**
     * End camera drawing, so coordinates once again represent screen coordinates instead of map ones
     */
    end() {
        pop();
    }

    /**
     * Used to convert screen coordinates to map ones, like for mPos
     * @param {number} x    screen X
     * @param {number} y    screen Y
     * @returns {Position}  map position
     */
    screenToWorld(x, y) {
        return new Position(
            (x - BASE_RES_X / 2) / this.zoom + this.x,
            (y - BASE_RES_Y / 2) / this.zoom + this.y
        );
    }

    /**
     * Used to convert map coordinates to screen ones
     * @param {number} x    map X
     * @param {number} y    map Y
     * @returns {Position}  screen position
     */
    worldToScreen(x, y) {
        return new Position(
            (x - this.x) * this.zoom + BASE_RES_X / 2,
            (y - this.y) * this.zoom + BASE_RES_Y / 2
        );
    }

    /**
     * Check if object at (x, y) with radius r is on screen and should be drawn
     * @param {Position} pos    position
     * @param {Object} base     base info
     * @returns {boolean}       if onscreen
     */
    isInBounds(pos, base) {
        const halfWidth = BASE_RES_X / (2 * this.zoom);
        const halfHeight = BASE_RES_Y / (2 * this.zoom);
        const { imageW, imageH, baseOffset } = base;
        const { x, y } = baseOffset;
        const bounds = {
            top:    imageH / 2 + y,
            bottom: imageH / 2 - y,
            left:   imageW / 2 + x,
            right:  imageW / 2 - x
        };
        if (Math.min(imageH, imageW) * this.zoom < 5) {
            return false;
        }
        return (
            pos.x >= this.x - halfWidth - bounds.right &&
            pos.x <= this.x + halfWidth + bounds.left &&
            pos.y >= this.y - halfHeight - bounds.bottom &&
            pos.y <= this.y + halfHeight + bounds.top
        );
    }

    /**
     * Move camera by amount and then make sure not going out of bounds
     * @param {number} dx horizontal change
     * @param {number} dy vertical change
     */
    move(dx, dy) {
        this.x += dx;
        this.y += dy;
        this.clamp();
    }

    /**
     * Ensure x and y are within the bounds of the map based on zoom
     */
    clamp() {
        const halfWidth = BASE_RES_X / (2 * this.zoom);
        const halfHeight = BASE_RES_Y / (2 * this.zoom);

        this.x = constrain(
            this.x,
            halfWidth,
            MAP_W - halfWidth
        );

        this.y = constrain(
            this.y,
            halfHeight - (halfHeight / 12),
            MAP_H - halfHeight + (halfHeight / 12)
        );
    }

    /**
     * Set zoom and change map alpha for foreground options
     * @param {number} zoom new zoom 
     */
    setZoom(zoom) {
        this.zoom = constrain(zoom, minZoom, maxZoom);
        this.clamp();
        if (mode.map) {
            mode.map.alpha = 255 * (1 - constrain(
                (this.zoom - minZoom) / (maxZoom - minZoom),
                0.1,
                0.95
            ));
        }
    }

    /**
     * Update based on keys pressed so WASD can move camera. Doesn't seem to register key down, unsure why
     * @param {number} dt delta time
     */
    update(dt) {
        let dx = 0;
        let dy = 0;

        if (keyIsDown(87)) dy -= 1; // W
        if (keyIsDown(65)) dx -= 1; // A
        if (keyIsDown(83)) dy += 1; // S
        if (keyIsDown(68)) dx += 1; // D

        if (dx === 0 && dy === 0) {
            return;
        }

        const length = Math.hypot(dx, dy);
        dx /= length;
        dy /= length;

        const speed = CAMERA_SPEED / this.zoom;

        this.move(
            dx * speed * dt,
            dy * speed * dt
        );
    }
}

/**
 * When scrolling, zoom in/out
 * @param {*} event     mouse wheel event
 * @returns {boolean}   always false 
 */
function mouseWheel(event) {
    if (mode instanceof ProgressionScreen) {
        return mode.mouseWheel(event);
    }
    if (mode.finished) return;
    // World position underneath the mouse before zooming
    const before = camera.screenToWorld(scaledMouse.x, scaledMouse.y);

    // Positive delta = scroll down, negative = scroll up
    const zoomFactor = Math.pow(1.1, -event.delta / 100);

    camera.zoom = constrain(
        camera.zoom * zoomFactor,
        minZoom,
        maxZoom
    );

    // World position underneath the mouse after zooming
    const after = camera.screenToWorld(scaledMouse.x, scaledMouse.y);

    // Move camera so the point under the mouse stays there
    camera.x += before.x - after.x;
    camera.y += before.y - after.y;

    camera.clamp();
    return false;
}