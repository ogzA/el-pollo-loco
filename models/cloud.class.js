import { ImageHub } from "./image-hub.class.js";
import { IntervalHub } from "./interval-hub.class.js";
import { MovableObject } from "./movable-object.class.js";

/**
 * A cloud in the sky that moves slowly to the left.
 */
export class Cloud extends MovableObject {
	/** Position from the top in px. */
	y = 50;
	/** Width of the cloud image in px. */
	width = 512;
	/** Height of the cloud image in px. */
	height = 300;
	/**
	 * Creates a cloud at a random x position.
	 */
	constructor() {
		super().loadImage(ImageHub.CLOUD.move[0]);

		this.x = Math.random() * 500;

		this.animate();
	}

	/**
	 * Lets the cloud move slowly to the left.
	 */
	animate() {
		IntervalHub.startInterval(() => {
			this.moveLeft();
		}, 1000 / 60);
	}
}
