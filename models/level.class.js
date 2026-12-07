/**
 * Holds all objects of a level.
 */
export class Level {
	/** Chickens, small chickens and the endboss. */
	enemies;
	/** Clouds in the sky. */
	clouds;
	/** Background layers. */
	backgroundObjects;
	/** Bottles and coins to collect. */
	collectables;
	/** The character can't walk further right than this x position. */
	levelEndX = 2500;

	/**
	 * Creates a level with all objects.
	 * @param {Array<MovableObject>} _enemies - enemies
	 * @param {Array<Cloud>} _clouds - clouds
	 * @param {Array<BackgroundObject>} _backgroundObjects - background images
	 * @param {Array<CollectableObject>} _collectables - bottles and coins
	 */
	constructor(_enemies, _clouds, _backgroundObjects, _collectables) {
		this.enemies = _enemies;
		this.clouds = _clouds;
		this.backgroundObjects = _backgroundObjects;
		this.collectables = _collectables;
	}
}
