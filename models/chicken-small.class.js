import { AudioHub } from "./audio-hub.class.js";
import { ImageHub } from "./image-hub.class.js";
import { IntervalHub } from "./interval-hub.class.js";
import { MovableObject } from "./movable-object.class.js";

/**
 * A small chicken that walks to the left, a bit faster than the normal one.
 */
export class ChickenSmall extends MovableObject {
	/** Images of the walking small chicken. */
	IMAGES_WALKING = ImageHub.CHICKEN_SMALL.move;
	/** Image of the dead small chicken. */
	IMAGES_DEAD = ImageHub.CHICKEN_SMALL.dead;
	/** Energy the character loses when this small chicken touches it. */
	damage = 5;
	/** Space between the image edges and the collision frame in px. */
	offset = {
		top: 5,
		right: 7,
		bottom: 5,
		left: 7,
	};

	/**
	 * Creates a small chicken. The position depends on the index, with some randomness.
	 * @param {number} _index - number of the small chicken in the level
	 */
	constructor(_index) {
		super();
		this.loadImage(this.IMAGES_WALKING[0]);
		this.loadImages(this.IMAGES_WALKING);
		this.loadImages(this.IMAGES_DEAD);

		this.height = 60;
		this.width = 60;
		this.y = 380;
		this.x = 800 + _index * 180 + Math.random() * 150;
		this.speed = 0.25 + Math.random() * 0.3;

		this.animate();
	}

	/**
	 * Kills the small chicken and plays the sound.
	 */
	die() {
		this.energy = 0;
		AudioHub.playOne(AudioHub.CHICKEN_SMALL_DEAD);
	}

	/**
	 * Lets the small chicken walk left and plays the walking or death animation.
	 */
	animate() {
		IntervalHub.startInterval(() => {
			if (!this.isDead()) {
				this.moveLeft();
			}
		}, 1000 / 60);

		IntervalHub.startInterval(() => {
			if (this.isDead()) {
				this.playAnimation(this.IMAGES_DEAD);
			} else {
				this.playAnimation(this.IMAGES_WALKING);
			}
		}, 200);
	}
}
