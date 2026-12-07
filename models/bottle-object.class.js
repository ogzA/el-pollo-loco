import { CollectableObject } from "./collectable-object.class.js";

/**
 * A salsa bottle on the ground that the character can collect.
 */
export class BottleObject extends CollectableObject {
	/** Marks the object as a bottle for the collect check in the world. */
	isBottle = true;
	/**
	 * Creates a bottle on the ground at a random x position.
	 */
	constructor() {
		super();
		this.y = 350;
		this.width = 70;
		this.height = 100;

		this.loadImage(
			"./assets/img/6_salsa_bottle/1_salsa_bottle_on_ground.png",
		);

		this.x = 500 + Math.random() * 2000;
	}
}
