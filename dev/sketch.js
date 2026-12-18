let mapSprites;
let troopSprites;
let enemySprites;
let backgroundImage;
let buttonSprites;
let attackSprites;
let pixelFont;
// SPRITES FOR UNLOCKS BESIDES THE SCROLL GOTTEN FROM opengameart.org, ideally replace
// Scroll was made by self
let unlockSprites;
let assetsLoaded = false;
let audioLoaded = false;
let defaultFont;

// Team colors, set to defaults to begin
const TEAMS = {
    PLAYER: [80, 120, 255],
    ENEMY: [255, 90, 90]
};

// Current game mode
let mode;
let gameState = {
    debugMode: false,
    hideSmall: true,
    hitBoxes: true,
    showSeed: true,
    spawnEnemy: false,
    ruler: true,
    controlEnemy: true,
    resolution: 4,
    scaleFactor: {
        w: 1,
        h: 1
    }
};
let scaledMouse;

// Initialize all
async function setup() {
    createCanvas(RES_X, RES_Y);
    defaultFont = textFont();
    noSmooth();
    try {
        mapSprites = await loadImageAsync('./assets/mapObjects.png');
        troopSprites = await loadImageAsync('./assets/troopObjects.png');
        attackSprites = await loadImageAsync('./assets/animation/troopAttack.png');
        enemySprites = await loadImageAsync('./assets/enemyObjects.png');
        backgroundImage = await loadImageAsync('./assets/woodBackground.png');
        buttonSprites = await loadImageAsync('./assets/buttons.png');
        unlockSprites = await loadImageAsync('./assets/unlockSprites.png');
        pixelFont = await loadFontAsync('./assets/pixelFont/PublicPixel.ttf');
        assetsLoaded = true;
        console.log("All sprite sheets loaded successfully!");
    } catch (err) {
        console.error("Failed to load mapObjects.png:", err);
    }
    try {
        menuMusic = await loadSound('./assets/audio/menu.wav');
        battleMusic = await loadSound('./assets/audio/battle.wav');
        pauseMusic = await loadSound('./assets/audio/pause.wav');
        victoryMusic = await loadSound('./assets/audio/victory.wav');
        failureMusic = await loadSound('./assets/audio/failure.wav');
        victoryFanfare = await loadSound('./assets/audio/fanfare.wav');
        failureSting = await loadSound('./assets/audio/sting.wav');
        pleasantChime = await loadSound('./assets/audio/chime.wav');
        uiClickSound = await loadSound('./assets/audio/click.wav');
        genericHurtSound = await loadSound('./assets/audio/hurt.wav');
        towerHurtSound = await loadSound('./assets/audio/towerHurt.wav');
        deathSound = await loadSound('./assets/audio/death.wav');
        
        audioLoaded = true;
        console.log("All audio files loaded successfully!");
    } catch (err) {
        console.error("Failed to load audio:", err);
    }
    
    defineItems();
    defineProgress();
    if (gameState.resolution === 4 && (gameState.scaleFactor.w !== 1 || gameState.scaleFactor.h !== 1)) {
        fitToScreen();
    } else if (gameState.resolution !== 4) {
        resizeScreen(gameState.resolution);
    }
    gameState.random = new M32Random('cs345_game');
    camera = new Camera(MAP_W / 2, MAP_H / 2);
    document.oncontextmenu = () => false; // Right click
    // initializeAll(definitions);
    mode = new StartScreen();
}

// Helper promise wrapper for loadImage in p5 2.0 if needed,
// or use the callback style below if loadImage supports it:
function loadImageAsync(path) {
    return new Promise((resolve, reject) => {
        loadImage(path,
            img => resolve(img),
            err => reject(err)
        );
    });
}

function loadFontAsync(path) {
    return new Promise((resolve, reject) => {
        loadFont(path,
            font => resolve(font),
            err => reject(err)
        );
    });
}

/**
 * Draw function. Run mode tickBefore, calculate dt, begin camera, mode tick, end camera, drawAfter
 */
function draw() {
    // Scale resolution change
    if (gameState.scaleFactor.w !== 1 || gameState.scaleFactor.h !== 1) {
        if (RES_X < RES_Y) {
            translate(RES_X, 0);
            rotate(Math.PI / 2);
            scaledMouse = {
                x: mouseY * BASE_RES_X / RES_Y,
                y: BASE_RES_Y - mouseX * BASE_RES_Y / RES_X,
            };
        } else {
            scaledMouse = {
                x: mouseX * BASE_RES_X / RES_X,
                y: mouseY * BASE_RES_Y / RES_Y,
            }
        }
        scale(gameState.scaleFactor.w, gameState.scaleFactor.h);
    } else {
        scaledMouse = {
            x: mouseX * BASE_RES_X / RES_X,
            y: mouseY * BASE_RES_Y / RES_Y,
        }
    }
    const dt = deltaTime * 0.001;

    // Keyboard cursor: when active, it stands in for the mouse everywhere
    virtualCursor.update(dt, scaledMouse);
    if (virtualCursor.active) {
        scaledMouse = { x: virtualCursor.x, y: virtualCursor.y };
    }
    updateVirtualInput(dt);

    textStyle(NORMAL);
    mode.tickBefore();
    camera.update(dt);
    camera.begin();
    mode.tick(dt);
    camera.end();
    push();
    mode.drawAfter();
    pop();
    virtualCursor.draw();
}

// Moving the real mouse hands control back from the keyboard cursor
function mouseMoved() {
    virtualCursor.deactivate();
}

// Run mode functions
function mousePressed() {
    cancelVirtualClick(); // a real click always wins over a stuck keyboard click
    return mode.mousePressed();
}

function mouseClicked() {
    if (mode && typeof mode.mouseClicked === 'function') {
        return mode.mouseClicked();
    }
}

function mouseReleased() {
    if (mode && typeof mode.mouseReleased === 'function') {
        return mode.mouseReleased();
    }
}

function keyPressed() {
    // C / V act as left / right mouse clicks
    if (virtualClickPressed(key)) {
        return false;
    }
    let result;
    if (mode && typeof mode.keyPressed === 'function') {
        result = mode.keyPressed();
    }
    // Stop arrow keys from scrolling the page
    if (isArrowKey(key)) {
        return false;
    }
    return result;
}

function keyReleased() {
    if (virtualClickReleased(key)) {
        return false;
    }
}

function mouseDragged() {
    if (mode && typeof mode.mouseDragged === 'function') {
        return mode.mouseDragged();
    }
}
