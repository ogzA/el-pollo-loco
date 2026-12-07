import { AudioHub } from "./audio-hub.class.js";
import { ImageHub } from "./image-hub.class.js";
import { IntervalHub } from "./interval-hub.class.js";
import { MovableObject } from "./movable-object.class.js";

/**
 * The endboss at the end of the level. It waits until the character comes close, then walks to the left.
 */
export class Endboss extends MovableObject {
	/** Images of the alert animation. */
	IMAGES_ALERT = ImageHub.ENDBOSS.alert;
	/** Images of the walking endboss. */
	IMAGES_WALKING = ImageHub.ENDBOSS.move;
	/** Images when the endboss gets hit. */
	IMAGES_HURT = ImageHub.ENDBOSS.hurt;
	/** Images of the dead endboss. */
	IMAGES_DEAD = ImageHub.ENDBOSS.dead;
	/** Height of the image in px. */
	height = 500;
	/** Width of the image in px. */
	width = 400;
	/** Position from the top in px. */
	y = -40;
	/** Walking speed in px per move step. */
	speed = 0.5;
	/** Space between the image edges and the collision frame in px. */
	offset = {
		top: 75,
		right: 5,
		bottom: 15,
		left: 15,
	};
	/** Marks the enemy as the endboss, so the world can find it and handle it apart from the chickens. */
	isEndboss = true;
	/** Energy the character loses when the endboss touches it. */
	damage = 20;
	/** True once the character came close and the alert started. */
	isAlerted = false;
	/** Start time of the alert in ms. */
	alertStarted = 0;

	/**
	 * Loads all images of the endboss, places it at the end of the level and starts the animation.
	 */
	constructor() {
		super();
		this.loadImage(this.IMAGES_ALERT[0]);
		this.loadImages(this.IMAGES_ALERT);
		this.loadImages(this.IMAGES_WALKING);
		this.loadImages(this.IMAGES_HURT);
		this.loadImages(this.IMAGES_DEAD);

		this.x = 2500;
		this.animate();
	}

	/**
	 * Removes 20 energy from the endboss, restarts the hurt animation and plays the sound.
	 */
	hit() {
		super.hit(20);
		this.currentImage = 0;
		AudioHub.playOne(AudioHub.ENDBOSS_HURT);
	}

	/**
	 * Starts the alert animation when the character comes close.
	 */
	startAlert() {
		this.isAlerted = true;
		this.currentImage = 0;
		this.alertStarted = new Date().getTime();
		AudioHub.playOne(AudioHub.ENDBOSS_APPROACH);
	}

	/**
	 * Checks if the alert animation is still running.
	 * @returns {boolean} true in the first second after the alert
	 */
	isAlertRunning() {
		const timepassed = (new Date().getTime() - this.alertStarted) / 1000;
		return timepassed < 1;
	}

	/**
	 * Checks if the endboss is allowed to walk.
	 * @returns {boolean} true after the alert, as long as the endboss is alive
	 */
	canWalk() {
		return this.isAlerted && !this.isAlertRunning() && !this.isDead();
	}

	/**
	 * Starts the intervals for movement and animation of the endboss.
	 */
	animate() {
		IntervalHub.startInterval(() => {
			if (this.canWalk()) {
				this.moveLeft();
			}
		}, 1000 / 60);

		IntervalHub.startInterval(() => this.playEndbossAnimation(), 100);
	}

	/**
	 * Plays the matching animation: dead, hurt, walking or alert.
	 */
	playEndbossAnimation() {
		if (this.isDead()) {
			this.playAnimation(this.IMAGES_DEAD);
		} else if (this.isHurt()) {
			this.playAnimation(this.IMAGES_HURT);
		} else if (this.canWalk()) {
			this.playAnimation(this.IMAGES_WALKING);
		} else {
			this.playAnimation(this.IMAGES_ALERT);
		}
	}
}
