import { DrawableObject } from "./drawable-object.class.js";

/**
 * Base class for objects the character can collect (bottles and coins).
 */
export class CollectableObject extends DrawableObject {
	/** True if the object can be thrown (not used in the game). */
	isThrowable = false;
}
