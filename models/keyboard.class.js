/**
 * Saves which keys or touch buttons are pressed right now.
 */
export class Keyboard {
	/** Arrow left or left button: walk left. */
	LEFT = false;
	/** Arrow right or right button: walk right. */
	RIGHT = false;
	/** Arrow up or jump button: jump. */
	UP = false;
	/** Arrow down (saved, but not used in the game). */
	DOWN = false;
	/** Space key (not used in the game). */
	SPACE = false;
	/** D key or throw button: throw a bottle. */
	D = false;
}
