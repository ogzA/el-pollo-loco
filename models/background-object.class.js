import { MovableObject } from "./movable-object.class.js";

/**
 * One layer image of the background.
 */
export class BackgroundObject extends MovableObject {
	/** Height of the canvas in px, used to put the image at the bottom. */
	canvasHeight = 480;
	/** Width of the image in px. */
	width = 1024;
	/** Height of the image in px. */
	height = 480;

	/**
	 * Creates a background image at the bottom of the canvas.
	 * @param {string} imagePath - path to the image
	 * @param {number} x - x position of the image
	 */
	constructor(imagePath, x) {
		super().loadImage(imagePath);
		this.x = x;
		this.y = this.canvasHeight - this.height;
	}
}
