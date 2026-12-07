/**
 * Base class for all objects that are drawn on the canvas.
 */
export class DrawableObject {
	/** Position from the left in px. */
	x = 120;
	/** Position from the top in px. */
	y = 280;

	/** Height of the image in px. */
	height = 150;
	/** Width of the image in px. */
	width = 100;
	/** The image that is drawn right now. */
	img;
	/** Loaded images of the animations. The key is the image path. */
	imageCache = {};
	/** Counter for the animation, picks the next image. */
	currentImage = 0;

	/** Real x of the collision frame, set by getRealFrame(). */
	rX;
	/** Real y of the collision frame, set by getRealFrame(). */
	rY;
	/** Real width of the collision frame, set by getRealFrame(). */
	rW;
	/** Real height of the collision frame, set by getRealFrame(). */
	rH;
	/** Space between the image edges and the collision frame in px. */
	offset = {
		top: 0,
		right: 0,
		bottom: 0,
		left: 0,
	};

	/**
	 * Loads a single image.
	 * @param {string} path - path to the image
	 */
	loadImage(path) {
		this.img = new Image();
		this.img.src = path;
	}

	/**
	 * Draws the object on the canvas.
	 * @param {CanvasRenderingContext2D} ctx - 2d context of the canvas
	 */
	draw(ctx) {
		ctx.drawImage(this.img, this.x, this.y, this.width, this.height);
	}

	/**
	 * Calculates the real collision frame with the offset.
	 */
	getRealFrame() {
		this.rX = this.x + this.offset.left;
		this.rY = this.y + this.offset.top;
		this.rW = this.width - this.offset.left - this.offset.right;
		this.rH = this.height - this.offset.top - this.offset.bottom;
	}

	/**
	 * Loads several images into the imageCache.
	 * @param {Array<string>} arr - list with image paths
	 */
	loadImages(arr) {
		arr.forEach((path) => {
			const img = new Image();
			img.src = path;
			img.style = "transform: scaleX(-1)";
			this.imageCache[path] = img;
		});
	}
}
