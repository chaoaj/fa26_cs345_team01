class MapObject {
	constructor(id, position, data) {
		this.id = id;
        this.position = position;
		this.baseSize = data.base ?? BASES.DEFAULT;
		this.size = data.size ?? this.baseSize.imageW;
		this.sizeY = data.sizeY ?? this.baseSize.imageH;
        this.collides = data.base.collides;
		this.maxSize = Math.max(this.size, this.sizeY);
        this.visual = data.visual;
        this.velocity = new Position(0, 0);
        this.mass = Infinity;
        this.invMass = 0;
	}

    draw() {
		const facingLeft = Math.cos(this.position.angle) < 0;
		const bOffset = this.baseSize.baseOffset;
		push();
        imageMode(CENTER);
		translate(this.position.x - bOffset.x, this.position.y - bOffset.y);
		if (facingLeft) {
			scale(-1, 1);
		}
		this.visual.draw([255, 0, 0], 0);
        if (debugMode) {
		    translate(bOffset.x, bOffset.y);
            strokeWeight(2);
            if (this.collides)
                stroke(255, 0, 0);
            else
                stroke(0, 255, 0);
            noFill();
            rectMode(CENTER);
            rect(0, 0, this.baseSize.baseW, this.baseSize.baseH);
        }
		pop();
    }

    getDirectionalRadius(pos) {
        if (this.size == this.sizeY)
            return this.size / 2;
        const angle = pos.angleTo(this.position);
        const cos = Math.cos(angle);
        const sin = Math.sin(angle);

        return Math.sqrt(
            this.size * this.size * cos * cos +
            this.sizeY * this.sizeY * sin * sin
        ) / 2;
    }

	getBaseDirectionalRadius(angle) {
		const w = this.baseSize.baseW / 2;
		const h = this.baseSize.baseH / 2;

		const cos = Math.cos(angle);
		const sin = Math.sin(angle);

		// Just in case we divide by 0, do Infinity instead of NaN
		return Math.min(
			Math.abs(cos) > 0.000001 ? w / Math.abs(cos) : Infinity,
			Math.abs(sin) > 0.000001 ? h / Math.abs(sin) : Infinity
		);
	}
}