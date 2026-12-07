import { DrawableObject } from "./drawable-object.class.js";
import { IntervalHub } from "./interval-hub.class.js";

/**
 * Base class for all objects that move, fall and can get hit.
 */
export class MovableObject extends DrawableObject {
	/** Horizontal speed in px per move step. */
	speed = 0.15;
	/** True if the object looks to the left. Then the image is mirrored. */
	otherDirection = false;
	/** Vertical speed. A positive value goes up, a negative value falls. */
	speedY = 0;
	/** Gravity: speedY gets smaller by this value on every tick. */
	acceleration = 2.5;
	/** Life from 0 to 100. */
	energy = 100;
	/** Number of collected bottles (used by the character). */
	bottles = 0;
	/** Number of collected coins (used by the character). */
	coins = 0;
	/** Time of the last hit in ms. */
	lastHit = 0;

	/**
	 * Starts the gravity. On the ground speedY is set to 0,
	 * so a negative speedY really means falling (needed by isCollidingFromTop()).
	 */
	applyGravity() {
		IntervalHub.startInterval(() => {
			if (this.isAboveGround() || this.speedY > 0) {
				this.y -= this.speedY;
				this.speedY -= this.acceleration;
			} else {
				this.speedY = 0;
			}
		}, 1000 / 25);
	}

	/**
	 * Checks if the object is in the air. Bottles always fall.
	 * @returns {boolean} true if the object is above the ground
	 */
	isAboveGround() {
		if (this.alwaysFalls) {
			return true;
		} else {
			return this.y < 90;
		}
	}

	/**
	 * Checks if this object overlaps with another object.
	 * The frames are calculated fresh here, because x is negative in draw() while an image is mirrored.
	 * @param {MovableObject} mo - other object
	 * @returns {boolean} true on a collision
	 */
	isColliding(mo) {
		this.getRealFrame();
		mo.getRealFrame();
		return (
			this.rX + this.rW > mo.rX &&
			this.rY + this.rH > mo.rY &&
			this.rX < mo.rX + mo.rW &&
			this.rY < mo.rY + mo.rH
		);
	}

	/**
	 * Checks if the object falls on another object from above.
	 * @param {MovableObject} mo - other object
	 * @returns {boolean} true if it collides while falling
	 */
	isCollidingFromTop(mo) {
		return this.isColliding(mo) && this.speedY < 0;
	}

	/**
	 * Removes energy and saves the time of the hit.
	 * @param {number} [damage=2] - damage
	 */
	hit(damage = 2) {
		this.energy -= damage;
		if (this.energy < 0) {
			this.energy = 0;
		} else {
			this.lastHit = new Date().getTime();
		}
	}

	/**
	 * Checks if the last hit was less than 1 second ago.
	 * @returns {boolean} true if the object is hurt right now
	 */
	isHurt() {
		let timepassed = new Date().getTime() - this.lastHit;
		timepassed = timepassed / 1000;
		return timepassed < 1;
	}

	/**
	 * Checks if there is no energy left.
	 * @returns {boolean} true if energy is 0
	 */
	isDead() {
		return this.energy == 0;
	}

	/**
	 * Shows the next image of an image list.
	 * @param {Array<string>} images - image paths of the animation
	 */
	playAnimation(images) {
		const i = this.currentImage % images.length;
		const path = images[i];
		this.img = this.imageCache[path];
		this.currentImage++;
	}

	/**
	 * Moves the object to the right.
	 */
	moveRight() {
		this.x += this.speed;
	}

	/**
	 * Moves the object to the left.
	 */
	moveLeft() {
		this.x -= this.speed;
	}

	/**
	 * Lets the object jump up.
	 */
	jump() {
		this.speedY = 30;
	}
}
