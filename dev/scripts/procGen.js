// Mulberry32 Pseudo-Random Number Generator
// Modified from https://github.com/cprosche/mulberry32

// Generates random numbers from a seed
class M32Random {
	/**
	 * Constructor.
	 * @param {string|number} seed seed
	 */
	constructor(seed) {
		this.seed = hashSeed(seed);
		gameState.seed = this.seed;
	}

	/**
	 * Get a random number [0, max) test
	 * @param {number} [max=1] max number, exclusive. By default 1
	 * @returns {number} [0, max)
	 */
	next(max = 1) {
		let t = this.seed += 0x6D2B79F5; // Update seed so next call is different
		t = Math.imul(t ^ (t >>> 15), t | 1);
		t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
		return ((t ^ (t >>> 14)) >>> 0) / 4294967296 * max;
	}

	/**
	 * Get a random integer [0, max)
	 * @param {number} max	max number, exclusive.
	 * @returns {number}	integer [0, max)
	 */
	nextInt(max) {
		return Math.floor(this.next(max));
	}

	/**
	 * Get a random floating-point number in range [min, max)
	 * @param {number} min 	min in range, inclusive
	 * @param {number} max	max in range, exclusive
	 * @returns {number}	floating-point
	 */
	range(min, max) {
		let n = this.next();
		return min + n * (max - min);
	}

	/**
	 * Get a random integer in range [min, max)
	 * @param {number} min 	min in range, inclusive
	 * @param {number} max	max in range, exclusive
	 * @returns {number}	integer
	 */
	int(min, max) {
		return Math.floor(this.range(min, max));
	}

	/**
	 * Check if random event happens.
	 * @param {number} probability	chance of event happening. For example, 65% chance = 0.65
	 * @returns {boolean}			if event occurs
	 */
	chance(probability) {
		return this.next() < probability;
	}

	/**
	 * Get a random element in an array
	 * @param {*[]} array	array
	 * @returns {*}			random element
	 */
	pick(array) {
		return array[Math.floor(this.next() * array.length)];
	}

	/**
	 * Get a random element in an array using weights.
	 * @param {{value: *, weight: number}[]} entries
	 * @returns {*}
	 */
	weighted(entries) {
		let total = entries.reduce((sum, entry) => sum + entry.weight, 0);
		let n = this.range(0, total);

		for (let entry of entries) {
			n -= entry.weight;
			if (n < 0)
				return entry.value;
		}

		return entries[entries.length - 1].value;
	}

	/**
	 * Get a random boolean.
	 * @returns {boolean}
	 */
	bool() {
		return this.next() < 0.5;
	}
}

/**
 * Turn seed input into 32-bit number
 * @param {string|number} seed	seed. Can be string or number
 * @returns {number}			32-bit seed
 */
function hashSeed(seed) {
	if (typeof seed === 'number')
		return seed >>> 0;

	let hash = 2166136261;

	for (let i = 0; i < seed.length; i++) {
		hash ^= seed.charCodeAt(i);
		hash = Math.imul(hash, 16777619);
	}

	return hash >>> 0;
}