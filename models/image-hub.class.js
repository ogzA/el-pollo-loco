/**
 * Holds the image paths of all animations, grouped by figure and state.
 */
export class ImageHub {
	/** Images of Pepe, the character. */
	static PEPE = {
		move: [
			"./assets/img/2_character_pepe/2_walk/W-21.png",
			"./assets/img/2_character_pepe/2_walk/W-22.png",
			"./assets/img/2_character_pepe/2_walk/W-23.png",
			"./assets/img/2_character_pepe/2_walk/W-24.png",
			"./assets/img/2_character_pepe/2_walk/W-25.png",
			"./assets/img/2_character_pepe/2_walk/W-26.png",
		],
		idle: [
			"./assets/img/2_character_pepe/1_idle/idle/I-1.png",
			"./assets/img/2_character_pepe/1_idle/idle/I-2.png",
			"./assets/img/2_character_pepe/1_idle/idle/I-3.png",
			"./assets/img/2_character_pepe/1_idle/idle/I-4.png",
			"./assets/img/2_character_pepe/1_idle/idle/I-5.png",
			"./assets/img/2_character_pepe/1_idle/idle/I-6.png",
			"./assets/img/2_character_pepe/1_idle/idle/I-7.png",
			"./assets/img/2_character_pepe/1_idle/idle/I-8.png",
			"./assets/img/2_character_pepe/1_idle/idle/I-9.png",
			"./assets/img/2_character_pepe/1_idle/idle/I-10.png",
		],
		long_idle: [
			"./assets/img/2_character_pepe/1_idle/long_idle/I-11.png",
			"./assets/img/2_character_pepe/1_idle/long_idle/I-12.png",
			"./assets/img/2_character_pepe/1_idle/long_idle/I-13.png",
			"./assets/img/2_character_pepe/1_idle/long_idle/I-14.png",
			"./assets/img/2_character_pepe/1_idle/long_idle/I-15.png",
			"./assets/img/2_character_pepe/1_idle/long_idle/I-16.png",
			"./assets/img/2_character_pepe/1_idle/long_idle/I-17.png",
			"./assets/img/2_character_pepe/1_idle/long_idle/I-18.png",
			"./assets/img/2_character_pepe/1_idle/long_idle/I-19.png",
			"./assets/img/2_character_pepe/1_idle/long_idle/I-20.png",
		],
		jump: [
			"./assets/img/2_character_pepe/3_jump/J-31.png",
			"./assets/img/2_character_pepe/3_jump/J-32.png",
			"./assets/img/2_character_pepe/3_jump/J-33.png",
			"./assets/img/2_character_pepe/3_jump/J-34.png",
			"./assets/img/2_character_pepe/3_jump/J-35.png",
			"./assets/img/2_character_pepe/3_jump/J-36.png",
			"./assets/img/2_character_pepe/3_jump/J-37.png",
			"./assets/img/2_character_pepe/3_jump/J-38.png",
			"./assets/img/2_character_pepe/3_jump/J-39.png",
		],
		hurt: [
			"./assets/img/2_character_pepe/4_hurt/H-41.png",
			"./assets/img/2_character_pepe/4_hurt/H-42.png",
			"./assets/img/2_character_pepe/4_hurt/H-43.png",
		],
		dead: [
			"./assets/img/2_character_pepe/5_dead/D-51.png",
			"./assets/img/2_character_pepe/5_dead/D-52.png",
			"./assets/img/2_character_pepe/5_dead/D-53.png",
			"./assets/img/2_character_pepe/5_dead/D-54.png",
			"./assets/img/2_character_pepe/5_dead/D-55.png",
			"./assets/img/2_character_pepe/5_dead/D-56.png",
			"./assets/img/2_character_pepe/5_dead/D-57.png",
		],
	};

	/** Images of the endboss (attack is empty). */
	static ENDBOSS = {
		move: [
			"./assets/img/4_enemie_boss_chicken/1_walk/G1.png",
			"./assets/img/4_enemie_boss_chicken/1_walk/G2.png",
			"./assets/img/4_enemie_boss_chicken/1_walk/G3.png",
			"./assets/img/4_enemie_boss_chicken/1_walk/G4.png",
		],
		alert: [
			"./assets/img/4_enemie_boss_chicken/2_alert/G5.png",
			"./assets/img/4_enemie_boss_chicken/2_alert/G6.png",
			"./assets/img/4_enemie_boss_chicken/2_alert/G7.png",
			"./assets/img/4_enemie_boss_chicken/2_alert/G8.png",
			"./assets/img/4_enemie_boss_chicken/2_alert/G9.png",
			"./assets/img/4_enemie_boss_chicken/2_alert/G10.png",
			"./assets/img/4_enemie_boss_chicken/2_alert/G11.png",
			"./assets/img/4_enemie_boss_chicken/2_alert/G12.png",
		],
		attack: [],
		hurt: [
			"./assets/img/4_enemie_boss_chicken/4_hurt/G21.png",
			"./assets/img/4_enemie_boss_chicken/4_hurt/G22.png",
			"./assets/img/4_enemie_boss_chicken/4_hurt/G23.png",
		],

		dead: [
			"./assets/img/4_enemie_boss_chicken/5_dead/G24.png",
			"./assets/img/4_enemie_boss_chicken/5_dead/G25.png",
			"./assets/img/4_enemie_boss_chicken/5_dead/G26.png",
		],
	};

	/** Images of the normal chicken. */
	static CHICKEN = {
		move: [
			"./assets/img/3_enemies_chicken/chicken_normal/1_walk/1_w.png",
			"./assets/img/3_enemies_chicken/chicken_normal/1_walk/2_w.png",
			"./assets/img/3_enemies_chicken/chicken_normal/1_walk/3_w.png",
		],
		dead: ["./assets/img/3_enemies_chicken/chicken_normal/2_dead/dead.png"],
	};

	/** Images of the small chicken. */
	static CHICKEN_SMALL = {
		move: [
			"./assets/img/3_enemies_chicken/chicken_small/1_walk/1_w.png",
			"./assets/img/3_enemies_chicken/chicken_small/1_walk/2_w.png",
			"./assets/img/3_enemies_chicken/chicken_small/1_walk/3_w.png",
		],
		dead: ["./assets/img/3_enemies_chicken/chicken_small/2_dead/dead.png"],
	};

	/** Images of the clouds. */
	static CLOUD = {
		move: [
			"./assets/img/5_background/layers/4_clouds/1.png",
			"./assets/img/5_background/layers/4_clouds/2.png",
		],
	};

	/** Background images (empty, not used). */
	static BACKGROUND = {
		plain: [],
		red: [],
		color: [],
		sky: [],
	};

	/** Images of the status bars. The endboss images go from 100 to 0. */
	static STATUS_BAR = {
		health: [
			"./assets/img/7_statusbars/1_statusbar/2_statusbar_health/green/0.png",
			"./assets/img/7_statusbars/1_statusbar/2_statusbar_health/green/20.png",
			"./assets/img/7_statusbars/1_statusbar/2_statusbar_health/green/40.png",
			"./assets/img/7_statusbars/1_statusbar/2_statusbar_health/green/60.png",
			"./assets/img/7_statusbars/1_statusbar/2_statusbar_health/green/80.png",
			"./assets/img/7_statusbars/1_statusbar/2_statusbar_health/green/100.png",
		],
		coins: [
			"./assets/img/7_statusbars/1_statusbar/1_statusbar_coin/orange/0.png",
			"./assets/img/7_statusbars/1_statusbar/1_statusbar_coin/orange/20.png",
			"./assets/img/7_statusbars/1_statusbar/1_statusbar_coin/orange/40.png",
			"./assets/img/7_statusbars/1_statusbar/1_statusbar_coin/orange/60.png",
			"./assets/img/7_statusbars/1_statusbar/1_statusbar_coin/orange/80.png",
			"./assets/img/7_statusbars/1_statusbar/1_statusbar_coin/orange/100.png",
		],
		bottles: [
			"./assets/img/7_statusbars/1_statusbar/3_statusbar_bottle/blue/0.png",
			"./assets/img/7_statusbars/1_statusbar/3_statusbar_bottle/blue/20.png",
			"./assets/img/7_statusbars/1_statusbar/3_statusbar_bottle/blue/40.png",
			"./assets/img/7_statusbars/1_statusbar/3_statusbar_bottle/blue/60.png",
			"./assets/img/7_statusbars/1_statusbar/3_statusbar_bottle/blue/80.png",
			"./assets/img/7_statusbars/1_statusbar/3_statusbar_bottle/blue/100.png",
		],

		endboss: [
			"./assets/img/7_statusbars/2_statusbar_endboss/orange/orange100.png",
			"./assets/img/7_statusbars/2_statusbar_endboss/orange/orange80.png",
			"./assets/img/7_statusbars/2_statusbar_endboss/orange/orange60.png",
			"./assets/img/7_statusbars/2_statusbar_endboss/orange/orange40.png",
			"./assets/img/7_statusbars/2_statusbar_endboss/orange/orange20.png",
			"./assets/img/7_statusbars/2_statusbar_endboss/orange/orange0.png",
		],
	};

	/** Images of the salsa bottle (only straight, flying and splash are used). */
	static BOTTLES = {
		left: [],
		right: ["./assets/img/6_salsa_bottle/2_salsa_bottle_on_ground.png"],
		straight: ["./assets/img/6_salsa_bottle/salsa_bottle.png"],
		flying: [
			"./assets/img/6_salsa_bottle/bottle_rotation/1_bottle_rotation.png",
			"./assets/img/6_salsa_bottle/bottle_rotation/2_bottle_rotation.png",
			"./assets/img/6_salsa_bottle/bottle_rotation/3_bottle_rotation.png",
			"./assets/img/6_salsa_bottle/bottle_rotation/4_bottle_rotation.png",
		],
		splash: [
			"./assets/img/6_salsa_bottle/bottle_rotation/bottle_splash/1_bottle_splash.png",
			"./assets/img/6_salsa_bottle/bottle_rotation/bottle_splash/2_bottle_splash.png",
			"./assets/img/6_salsa_bottle/bottle_rotation/bottle_splash/3_bottle_splash.png",
			"./assets/img/6_salsa_bottle/bottle_rotation/bottle_splash/4_bottle_splash.png",
			"./assets/img/6_salsa_bottle/bottle_rotation/bottle_splash/5_bottle_splash.png",
			"./assets/img/6_salsa_bottle/bottle_rotation/bottle_splash/6_bottle_splash.png",
		],
	};

	/** Coin images (empty, not used). */
	static COINS = {
		ground: [],
	};
}
