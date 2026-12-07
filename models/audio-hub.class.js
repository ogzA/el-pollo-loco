/**
 * Wraps one audio file of the game.
 */
class MyAudio {
	/** The HTML audio element. */
	file;
	/** True once the file was ready to play. */
	isLoaded;

	/**
	 * Creates an audio object with a lower volume.
	 * @param {string} _file - path to the audio file
	 */
	constructor(_file) {
		this.file = new Audio(_file);
		this.file.volume = 0.3;
	}
}

/**
 * Holds all audio files of the game and plays or stops them.
 */
export class AudioHub {
	/** Sound when the character jumps. */
	static CHARACTER_JUMP = new MyAudio(
		"./assets/sounds/character/characterJump.wav",
	);
	/** Sound when the character gets damage. */
	static CHARACTER_DAMAGE = new MyAudio(
		"./assets/sounds/character/characterDamage.mp3",
	);
	/** Sound when the character dies. */
	static CHARACTER_DEAD = new MyAudio(
		"./assets/sounds/character/characterDead.wav",
	);
	/** Running sound, plays while the character walks. */
	static CHARACTER_RUN = new MyAudio(
		"./assets/sounds/character/characterRun.mp3",
	);
	/** Snoring sound, plays while the character sleeps. */
	static CHARACTER_SNORING = new MyAudio(
		"./assets/sounds/character/characterSnoring.mp3",
	);
	/** Sound when a normal chicken dies. */
	static CHICKEN_DEAD = new MyAudio(
		"./assets/sounds/chicken/chickenDead.mp3",
	);
	/** Sound when a small chicken dies. */
	static CHICKEN_SMALL_DEAD = new MyAudio(
		"./assets/sounds/chicken/chickenDead2.mp3",
	);
	/** Sound when a bottle hits the endboss (same file as CHICKEN_DEAD). */
	static ENDBOSS_HURT = new MyAudio(
		"./assets/sounds/chicken/chickenDead.mp3",
	);
	/** Sound when the endboss sees the character and starts the alert. */
	static ENDBOSS_APPROACH = new MyAudio(
		"./assets/sounds/endboss/endbossApproach.wav",
	);
	/** Sound when a coin is collected. */
	static COIN_COLLECT = new MyAudio(
		"./assets/sounds/collectibles/collectSound.wav",
	);
	/** Sound when a bottle is collected. */
	static BOTTLE_COLLECT = new MyAudio(
		"./assets/sounds/collectibles/bottleCollectSound.wav",
	);
	/** Sound when a thrown bottle breaks. */
	static BOTTLE_BREAK = new MyAudio(
		"./assets/sounds/throwable/bottleBreak.mp3",
	);
	/** Sound when the game starts. */
	static GAME_START = new MyAudio("./assets/sounds/game/gameStart.mp3");
	/** Background music. It loops and is quieter than the effects (set below the class). */
	static BACKGROUND_MUSIC = new MyAudio(
		"./assets/sounds/sonican-upbeat-latin-guitar-30-seconds-478219.mp3",
	);

	/** All audio files of the game. Add a new sound here too, otherwise stopAll() doesn't stop it. */
	static allSounds = [
		AudioHub.CHARACTER_JUMP,
		AudioHub.CHARACTER_DAMAGE,
		AudioHub.CHARACTER_DEAD,
		AudioHub.CHARACTER_RUN,
		AudioHub.CHARACTER_SNORING,
		AudioHub.CHICKEN_DEAD,
		AudioHub.CHICKEN_SMALL_DEAD,
		AudioHub.ENDBOSS_HURT,
		AudioHub.ENDBOSS_APPROACH,
		AudioHub.COIN_COLLECT,
		AudioHub.BOTTLE_COLLECT,
		AudioHub.BOTTLE_BREAK,
		AudioHub.GAME_START,
		AudioHub.BACKGROUND_MUSIC,
	];

	/** True if the sound is off. Read from the local storage, so the choice is kept. */
	static isMuted = localStorage.getItem("isMuted") === "true";

	/**
	 * Plays a single audio file (not when the sound is muted).
	 * The error when play() is interrupted directly by pause() is ignored.
	 * @param {MyAudio} sound - sound from the AudioHub
	 */
	static playOne(sound) {
		if (AudioHub.isMuted) return;
		sound.file.currentTime = 0;

		if (sound.file.readyState > 0 || sound.isLoaded) {
			sound.isLoaded = true;
			sound.file.play().catch(() => {});
		}
	}

	/**
	 * Stops playing all audio files.
	 */
	static stopAll() {
		AudioHub.allSounds.forEach((sound) => {
			sound.file.pause();
		});
	}

	/**
	 * Stops playing a single audio file.
	 * @param {MyAudio} sound - sound from the AudioHub
	 */
	static stopOne(sound) {
		sound.file.pause();
	}
}

AudioHub.BACKGROUND_MUSIC.file.loop = true;
AudioHub.BACKGROUND_MUSIC.file.volume = 0.15;
