import { type BoxDef } from "./types";

// The nine boxes and their drop tables. A drop's weight is relative to the
// other drops in its box; odds are weight divided by the box's total weight.
export const BOXES: readonly BoxDef[] = [
  {
    id: "quantum-cache",
    name: "Quantum Cache",
    game: "Chrono Nexus",
    kind: "crate",
    hue: 225,
    drops: [
      {
        id: "temporal-fragment",
        name: "Temporal Fragment",
        rarity: "common",
        weight: 15,
        description:
          "A fragment of time itself, this common item is said to be a piece of history torn from the fabric of reality.",
      },
      {
        id: "quantum-drive",
        name: "Quantum Drive",
        rarity: "common",
        weight: 13,
        description:
          "A compact device capable of distorting the fabric of space-time, used for high-speed interdimensional travel.",
      },
      {
        id: "dilation-helmet",
        name: "Dilation Helmet",
        rarity: "common",
        weight: 12,
        description:
          "A helmet designed to protect the wearer from time dilation effects, often used in high-speed temporal environments.",
      },
      {
        id: "redshift-scope",
        name: "Redshift Scope",
        rarity: "rare",
        weight: 10,
        description:
          "A rare scope that uses redshift technology to see into distant galaxies and observe the effects of cosmic expansion.",
      },
      {
        id: "singularity-stabilizer",
        name: "Singularity Stabilizer",
        rarity: "rare",
        weight: 10,
        description:
          "A stabilizer used to contain and regulate the power of singularities, an essential tool for safe space travel.",
      },
      {
        id: "chrono-gear",
        name: "Chrono Gear",
        rarity: "rare",
        weight: 6,
        description:
          "A rare gear that manipulates time in localized fields, granting the ability to slow or speed up moments.",
      },
      {
        id: "rare-circuitry",
        name: "Rare Circuitry",
        rarity: "rare",
        weight: 6,
        description:
          "Circuitry infused with quantum energy, a rare find that can be used to power advanced time-manipulating devices.",
      },
      {
        id: "warp-drive",
        name: "Warp Drive",
        rarity: "super rare",
        weight: 6,
        description:
          "A super rare drive capable of warping space-time to enable faster-than-light travel across vast distances.",
      },
      {
        id: "void-energy-capsule",
        name: "Void Energy Capsule",
        rarity: "super rare",
        weight: 6,
        description:
          "A capsule containing concentrated void energy, a powerful substance capable of bending reality.",
      },
      {
        id: "celestial-compass",
        name: "Celestial Compass",
        rarity: "super rare",
        weight: 6,
        description:
          "A celestial compass that guides the user through uncharted galaxies, pointing the way to hidden realms.",
      },
      {
        id: "eclipse-saber",
        name: "Eclipse Saber",
        rarity: "epic",
        weight: 2.25,
        description:
          "A blade forged during an eclipse, with the ability to harness and manipulate both light and dark energies.",
      },
      {
        id: "timekeeper-artifact",
        name: "Timekeeper Artifact",
        rarity: "epic",
        weight: 2,
        description:
          "An artifact said to be from a timekeeper's vault, granting its wielder control over moments and time itself.",
      },
      {
        id: "nova-reactor",
        name: "Nova Reactor",
        rarity: "epic",
        weight: 2,
        description:
          "A powerful reactor capable of generating nova-level explosions, used in the most advanced energy systems.",
      },
      {
        id: "eternal-nexus-core",
        name: "Eternal Nexus Core",
        rarity: "mythical",
        weight: 1.5,
        description:
          "A mythical core that serves as the heart of the eternal nexus, a place where time and space converge.",
      },
      {
        id: "stellar-forge-core",
        name: "Stellar Forge Core",
        rarity: "mythical",
        weight: 1.5,
        description:
          "A core forged in the heart of a dying star, containing the immense power required to create whole galaxies.",
      },
      {
        id: "infinity-tesseract",
        name: "Infinity Tesseract",
        rarity: "legendary",
        weight: 0.5,
        description:
          "A legendary tesseract that can hold infinite dimensions, granting its user access to parallel universes.",
      },
      {
        id: "dyson-sphere",
        name: "Dyson Sphere",
        rarity: "legendary",
        weight: 0.25,
        description:
          "A monumental structure that encompasses an entire star, harnessing its energy to power civilizations.",
      },
    ],
  },
  {
    id: "star-drop",
    name: "Star Drop",
    game: "Galaxy Adventures",
    kind: "starrdrop",
    hue: 80,
    drops: [
      {
        id: "stardust-pebble",
        name: "Stardust Pebble",
        rarity: "common",
        weight: 18,
        description:
          "A small yet shimmering pebble containing the essence of stardust, a common yet mesmerizing find.",
      },
      {
        id: "solar-flare-core",
        name: "Solar Flare Core",
        rarity: "common",
        weight: 17,
        description:
          "A glowing core, once ignited in the heart of a solar flare, now harnessed as a powerful energy source.",
      },
      {
        id: "asteroid-core",
        name: "Asteroid Core",
        rarity: "rare",
        weight: 12,
        description:
          "A rare fragment from a distant asteroid, imbued with cosmic energy and rock-solid durability.",
      },
      {
        id: "lunar-fragment",
        name: "Lunar Fragment",
        rarity: "rare",
        weight: 12,
        description:
          "A piece of the moon, mysterious and ancient, said to hold secrets of the lunar surface.",
      },
      {
        id: "galactic-particle",
        name: "Galactic Particle",
        rarity: "rare",
        weight: 12,
        description:
          "A rare particle that floats through space, carrying the energy of the entire galaxy within.",
      },
      {
        id: "nebula-crystal",
        name: "Nebula Crystal",
        rarity: "super rare",
        weight: 7,
        description:
          "A vibrant crystal from a nebula, glimmering with otherworldly light, known for its ability to channel energy.",
      },
      {
        id: "eclipse-lens",
        name: "Eclipse Lens",
        rarity: "super rare",
        weight: 7,
        description:
          "A rare lens that captures the energy of eclipses, said to have mystical properties.",
      },
      {
        id: "cosmic-relic",
        name: "Cosmic Relic",
        rarity: "epic",
        weight: 5,
        description:
          "An ancient relic from the cosmos, containing powers from civilizations long gone, cherished by explorers.",
      },
      {
        id: "gravity-wave-orb",
        name: "Gravity Wave Orb",
        rarity: "epic",
        weight: 5,
        description:
          "An orb pulsating with gravity waves, it has the ability to distort space-time and alter gravitational fields.",
      },
      {
        id: "black-hole-shard",
        name: "Black Hole Shard",
        rarity: "mythical",
        weight: 2.25,
        description:
          "A shard from a black hole, containing unimaginable density and the power to bend the very fabric of space.",
      },
      {
        id: "starforge-ingot",
        name: "Starforge Ingot",
        rarity: "mythical",
        weight: 1.25,
        description:
          "An ingot forged in the heart of a star, made of a material stronger than any found on Earth.",
      },
      {
        id: "galactic-crown",
        name: "Galactic Crown",
        rarity: "legendary",
        weight: 0.75,
        description:
          "A crown worn by the ruler of an ancient galaxy, now a symbol of unparalleled cosmic power.",
      },
      {
        id: "universal-keystone",
        name: "Universal Keystone",
        rarity: "legendary",
        weight: 0.75,
        description:
          "A powerful keystone that can unlock the secrets of the universe, said to control the flow of time and space.",
      },
    ],
  },
  {
    id: "mega-crystal",
    name: "Mega Crystal",
    game: "Transformers",
    kind: "summon",
    hue: 40,
    drops: [
      {
        id: "prowl",
        name: "Prowl",
        rarity: "common",
        weight: 6,
        description:
          "A reliable and tactical Autobot officer known for his leadership skills.",
      },
      {
        id: "sideswipe",
        name: "Sideswipe",
        rarity: "common",
        weight: 6,
        description:
          "A fearless Autobot warrior, known for his agility and martial arts skills.",
      },
      {
        id: "sunstreaker",
        name: "Sunstreaker",
        rarity: "common",
        weight: 6,
        description:
          "An Autobot known for his self-confidence and love for high-speed racing.",
      },
      {
        id: "blurr",
        name: "Blurr",
        rarity: "common",
        weight: 6,
        description:
          "A speedster Autobot, famed for his ability to talk as quickly as he can move.",
      },
      {
        id: "kup",
        name: "Kup",
        rarity: "common",
        weight: 6,
        description:
          "A veteran Autobot soldier with decades of experience, often serving as a mentor.",
      },
      {
        id: "blackout",
        name: "Blackout",
        rarity: "common",
        weight: 6,
        description:
          "A Decepticon helicopter with destructive power and a cold demeanor.",
      },
      {
        id: "grindor",
        name: "Grindor",
        rarity: "common",
        weight: 6,
        description:
          "A Decepticon with relentless combat skills and a focus on terrorizing his enemies.",
      },
      {
        id: "barricade",
        name: "Barricade",
        rarity: "common",
        weight: 6,
        description:
          "A Decepticon law enforcer who enjoys causing chaos and breaking the rules.",
      },
      {
        id: "arcee",
        name: "Arcee",
        rarity: "rare",
        weight: 7,
        description:
          "A fierce and skilled Autobot warrior known for her agility and resourcefulness.",
      },
      {
        id: "wheeljack",
        name: "Wheeljack",
        rarity: "rare",
        weight: 7,
        description:
          "An inventive and eccentric Autobot scientist, known for creating brilliant technology.",
      },
      {
        id: "cyclonus",
        name: "Cyclonus",
        rarity: "rare",
        weight: 7,
        description:
          "A loyal and strategic Decepticon, always ready for battle with precision.",
      },
      {
        id: "skorponok",
        name: "Skorponok",
        rarity: "rare",
        weight: 7,
        description:
          "A ruthless and powerful Decepticon, capable of devastating his enemies with his strength.",
      },
      {
        id: "jazz",
        name: "Jazz",
        rarity: "super rare",
        weight: 6,
        description:
          "An Autobot with unparalleled charisma and a love for excitement and adventure.",
      },
      {
        id: "ironhide",
        name: "Ironhide",
        rarity: "super rare",
        weight: 6,
        description:
          "A tough and battle-hardened Autobot, known for his resilience and unwavering loyalty.",
      },
      {
        id: "ratchet",
        name: "Ratchet",
        rarity: "super rare",
        weight: 6,
        description:
          "A compassionate and skilled Autobot medic, always putting others' well-being first.",
      },
      {
        id: "starscream",
        name: "Starscream",
        rarity: "super rare",
        weight: 5,
        description:
          "A power-hungry and treacherous Decepticon, constantly scheming to overthrow Megatron.",
      },
      {
        id: "skywarp",
        name: "Skywarp",
        rarity: "super rare",
        weight: 5,
        description:
          "A Decepticon with teleportation powers and a love for causing chaos.",
      },
      {
        id: "bumblebee",
        name: "Bumblebee",
        rarity: "epic",
        weight: 5,
        description:
          "A small but brave Autobot, known for his bravery and unbreakable spirit.",
      },
      {
        id: "hot-rod",
        name: "Hot Rod",
        rarity: "epic",
        weight: 5,
        description:
          "A young Autobot who aspires to become a great leader, with a love for speed and freedom.",
      },
      {
        id: "soundwave",
        name: "Soundwave",
        rarity: "epic",
        weight: 5,
        description:
          "A loyal Decepticon who commands a vast array of robotic minions and is a master of communication.",
      },
      {
        id: "shatter",
        name: "Shatter",
        rarity: "epic",
        weight: 3,
        description:
          "A fierce Decepticon with the ability to manipulate sound waves and cause destruction.",
      },
      {
        id: "breakdown",
        name: "Breakdown",
        rarity: "epic",
        weight: 3,
        description:
          "A Decepticon warrior, known for his ruthless nature and powerful combat skills.",
      },
      {
        id: "shockwave",
        name: "Shockwave",
        rarity: "mythical",
        weight: 2,
        description:
          "A cold and calculating Decepticon, known for his mastery of science and powerful weapons.",
      },
      {
        id: "ultra-magnus",
        name: "Ultra Magnus",
        rarity: "mythical",
        weight: 2,
        description:
          "An Autobot leader, recognized for his strength, leadership, and unyielding sense of duty.",
      },
      {
        id: "grimlock",
        name: "Grimlock",
        rarity: "mythical",
        weight: 2,
        description:
          "The mighty Dinobot leader, capable of tremendous strength and power in combat.",
      },
      {
        id: "rodimus-prime",
        name: "Rodimus Prime",
        rarity: "legendary",
        weight: 0.5,
        description:
          "A noble and brave leader who inherits the mantle of Prime, destined for greatness.",
      },
      {
        id: "optimus-prime",
        name: "Optimus Prime",
        rarity: "legendary",
        weight: 0.25,
        description:
          "The revered and wise Autobot leader, known for his courage, strength, and unshakeable morality.",
      },
      {
        id: "megatron",
        name: "Megatron",
        rarity: "legendary",
        weight: 0.25,
        description:
          "The ruthless and cunning leader of the Decepticons, driven by ambition to rule the universe.",
      },
    ],
  },
  {
    id: "treasure-horde",
    name: "Treasure Horde",
    game: "Adventure Saga",
    kind: "crate",
    hue: 140,
    drops: [
      {
        id: "bronze-coin",
        name: "Bronze Coin",
        rarity: "common",
        weight: 14,
        description:
          "A simple, tarnished coin used for small trades and purchases.",
      },
      {
        id: "rusty-key",
        name: "Rusty Key",
        rarity: "common",
        weight: 13,
        description:
          "A corroded key, hinting at a forgotten lock waiting to be opened.",
      },
      {
        id: "old-map",
        name: "Old Map",
        rarity: "common",
        weight: 12,
        description:
          "An ancient map with cryptic markings leading to hidden treasures.",
      },
      {
        id: "silver-dagger",
        name: "Silver Dagger",
        rarity: "rare",
        weight: 7,
        description:
          "A lightweight, gleaming dagger favored by skilled assassins.",
      },
      {
        id: "traveler-s-cloak",
        name: "Traveler's Cloak",
        rarity: "rare",
        weight: 7,
        description:
          "A durable cloak offering both protection and comfort for long journeys.",
      },
      {
        id: "ancient-scroll",
        name: "Ancient Scroll",
        rarity: "rare",
        weight: 7,
        description:
          "A delicate scroll inscribed with lost wisdom and mystical spells.",
      },
      {
        id: "battle-axe",
        name: "Battle Axe",
        rarity: "rare",
        weight: 7,
        description:
          "A heavy axe designed for crushing enemies in fierce combat.",
      },
      {
        id: "golden-chalice",
        name: "Golden Chalice",
        rarity: "super rare",
        weight: 5,
        description:
          "A lavishly adorned chalice, symbolizing wealth and nobility.",
      },
      {
        id: "ruby-ring",
        name: "Ruby Ring",
        rarity: "super rare",
        weight: 5,
        description: "A stunning ring with a ruby that glows with inner fire.",
      },
      {
        id: "sapphire-pendant",
        name: "Sapphire Pendant",
        rarity: "super rare",
        weight: 5,
        description:
          "A pendant containing a brilliant sapphire that radiates tranquility.",
      },
      {
        id: "emerald-amulet",
        name: "Emerald Amulet",
        rarity: "epic",
        weight: 3,
        description:
          "An amulet with a shimmering emerald said to grant great vitality.",
      },
      {
        id: "phoenix-feather",
        name: "Phoenix Feather",
        rarity: "epic",
        weight: 3,
        description:
          "A rare feather imbued with the essence of eternal rebirth.",
      },
      {
        id: "armor-of-ages",
        name: "Armor of Ages",
        rarity: "epic",
        weight: 3,
        description:
          "A legendary suit of armor crafted to withstand the ravages of time.",
      },
      {
        id: "obsidian-blade",
        name: "Obsidian Blade",
        rarity: "epic",
        weight: 3,
        description:
          "A blade forged from volcanic glass, sharp enough to cut through steel.",
      },
      {
        id: "crown-of-kings",
        name: "Crown of Kings",
        rarity: "mythical",
        weight: 2,
        description:
          "A majestic crown worn by ancient rulers, brimming with power.",
      },
      {
        id: "ogre-s-club",
        name: "Ogre's Club",
        rarity: "mythical",
        weight: 1.5,
        description: "A massive, crude club wielded by fearsome ogres.",
      },
      {
        id: "great-helm",
        name: "Great Helm",
        rarity: "mythical",
        weight: 1.5,
        description:
          "An imposing helm that symbolizes the strength of a great warrior.",
      },
      {
        id: "dragon-claw",
        name: "Dragon Claw",
        rarity: "legendary",
        weight: 0.5,
        description:
          "A relic said to be forged from the claw of a mythical dragon.",
      },
      {
        id: "eternal-helm",
        name: "Eternal Helm",
        rarity: "legendary",
        weight: 0.5,
        description:
          "A helm imbued with the power of immortality, worn by champions of legend.",
      },
    ],
  },
  {
    id: "aether-gate",
    name: "Aether Gate",
    game: "Gacha Adventures",
    kind: "summon",
    hue: 290,
    drops: [
      {
        id: "spirit-shard",
        name: "Spirit Shard",
        rarity: "common",
        weight: 14,
        description:
          "A fragment of pure spirit energy, faintly glowing with ethereal light.",
      },
      {
        id: "gleaming-pearl",
        name: "Gleaming Pearl",
        rarity: "common",
        weight: 14,
        description: "A perfectly smooth pearl radiating a soft, magical glow.",
      },
      {
        id: "galaxy-essence",
        name: "Galaxy Essence",
        rarity: "common",
        weight: 13,
        description:
          "A swirling core of cosmic energy, shimmering with star-like specks.",
      },
      {
        id: "inactive-runestone",
        name: "Inactive Runestone",
        rarity: "common",
        weight: 13,
        description:
          "A dull fragment of a runestone, holding potential energy within.",
      },
      {
        id: "mystic-charm",
        name: "Mystic Charm",
        rarity: "rare",
        weight: 8,
        description:
          "An ancient charm imbued with mysterious magical properties.",
      },
      {
        id: "crystalline-mirror",
        name: "Crystalline Mirror",
        rarity: "rare",
        weight: 8,
        description:
          "A reflective shard with an inner radiance, said to reveal hidden truths.",
      },
      {
        id: "active-runestone",
        name: "Active Runestone",
        rarity: "rare",
        weight: 8,
        description:
          "A glowing runestone fragment, brimming with arcane power.",
      },
      {
        id: "ethereal-fragment",
        name: "Ethereal Fragment",
        rarity: "super rare",
        weight: 5,
        description: "A shard of pure ether, almost intangible to the touch.",
      },
      {
        id: "twilight-orb",
        name: "Twilight Orb",
        rarity: "super rare",
        weight: 5,
        description:
          "A mysterious orb that captures the fleeting light of dusk.",
      },
      {
        id: "arcane-relic",
        name: "Arcane Relic",
        rarity: "epic",
        weight: 3,
        description: "An ancient relic pulsating with arcane energy.",
      },
      {
        id: "celestial-talisman",
        name: "Celestial Talisman",
        rarity: "epic",
        weight: 3,
        description:
          "A talisman imbued with celestial light, offering divine protection.",
      },
      {
        id: "runestone-rift",
        name: "Runestone Rift",
        rarity: "epic",
        weight: 3,
        description: "A fractured runestone, emanating chaotic magical energy.",
      },
      {
        id: "void-essence",
        name: "Void Essence",
        rarity: "mythical",
        weight: 1,
        description:
          "A dark and enigmatic essence from the depths of the void.",
      },
      {
        id: "abyssal-drive",
        name: "Abyssal Drive",
        rarity: "mythical",
        weight: 1,
        description: "A compact yet powerful core of abyssal energy.",
      },
      {
        id: "nether-crystal",
        name: "Nether Crystal",
        rarity: "legendary",
        weight: 0.5,
        description:
          "A radiant crystal said to be forged in the Nether's fiery depths.",
      },
      {
        id: "starlight-prism",
        name: "Starlight Prism",
        rarity: "legendary",
        weight: 0.5,
        description:
          "A dazzling prism that captures the brilliance of starlight.",
      },
    ],
  },
  {
    id: "chromatic-case",
    name: "Chromatic Case",
    game: "Battle Royale Legends",
    kind: "skin",
    hue: 65,
    drops: [
      {
        id: "infantryman",
        name: "Infantryman",
        rarity: "common",
        weight: 6,
        description: "A standard foot soldier, equipped with basic gear.",
      },
      {
        id: "hoplite",
        name: "Hoplite",
        rarity: "common",
        weight: 6,
        description: "A lightly armed spearman from ancient times.",
      },
      {
        id: "paladin",
        name: "Paladin",
        rarity: "common",
        weight: 6,
        description: "A medieval warrior clad in heavy armor.",
      },
      {
        id: "crusader",
        name: "Crusader",
        rarity: "common",
        weight: 6,
        description: "A holy warrior on a mission.",
      },
      {
        id: "laser-drone",
        name: "Laser Drone",
        rarity: "common",
        weight: 6,
        description: "An automated drone equipped with laser weaponry.",
      },
      {
        id: "cyber-scout",
        name: "Cyber Scout",
        rarity: "rare",
        weight: 5,
        description:
          "A fast and agile reconnaissance unit with cyber enhancements.",
      },
      {
        id: "elite-trooper",
        name: "Elite Trooper",
        rarity: "rare",
        weight: 5,
        description: "A highly trained and well-armed soldier.",
      },
      {
        id: "exo-suit",
        name: "Exo Suit",
        rarity: "rare",
        weight: 5,
        description: "A powered suit of armor enhancing strength and mobility.",
      },
      {
        id: "plasma-rifleman",
        name: "Plasma Rifleman",
        rarity: "rare",
        weight: 5,
        description: "A soldier wielding a high-energy plasma rifle.",
      },
      {
        id: "athenian-spearman",
        name: "Athenian Spearman",
        rarity: "rare",
        weight: 5,
        description: "An ancient warrior trained in phalanx tactics.",
      },
      {
        id: "calvaryman",
        name: "Calvaryman",
        rarity: "super rare",
        weight: 4,
        description: "A mounted warrior with high mobility and strength.",
      },
      {
        id: "spartan-captain",
        name: "Spartan Captain",
        rarity: "super rare",
        weight: 4,
        description: "A leader of Spartan warriors, famed for bravery.",
      },
      {
        id: "super-soldier",
        name: "Super Soldier",
        rarity: "super rare",
        weight: 4,
        description: "An enhanced soldier with superior combat abilities.",
      },
      {
        id: "empilot",
        name: "EMPilot",
        rarity: "super rare",
        weight: 4,
        description: "A pilot specialized in electromagnetic warfare.",
      },
      {
        id: "nanobot-guardian",
        name: "Nanobot Guardian",
        rarity: "super rare",
        weight: 4,
        description: "A protector unit swarming with nanobots.",
      },
      {
        id: "rogue-raider",
        name: "Rogue Raider",
        rarity: "super rare",
        weight: 4,
        description: "A rogue unit striking swiftly and unpredictably.",
      },
      {
        id: "voidwalker",
        name: "Voidwalker",
        rarity: "epic",
        weight: 2,
        description: "A mysterious entity traversing the void.",
      },
      {
        id: "barbarian-king",
        name: "Barbarian King",
        rarity: "epic",
        weight: 2,
        description: "A powerful leader of barbarian hordes.",
      },
      {
        id: "el-sa-ka-shocker",
        name: "El-Sa'ka Shocker",
        rarity: "epic",
        weight: 2,
        description: "A shock trooper wielding electrified weaponry.",
      },
      {
        id: "hoplite-phalanx",
        name: "Hoplite Phalanx",
        rarity: "epic",
        weight: 2,
        description: "A tightly organized group of hoplite warriors.",
      },
      {
        id: "dragon-dragoon",
        name: "Dragon Dragoon",
        rarity: "epic",
        weight: 2,
        description: "A warrior with the ferocity of a dragon.",
      },
      {
        id: "viking-berserker",
        name: "Viking Berserker",
        rarity: "epic",
        weight: 2,
        description: "A fearsome Viking driven by battle rage.",
      },
      {
        id: "legion-commander",
        name: "Legion Commander",
        rarity: "epic",
        weight: 2,
        description: "A master tactician leading Roman legions.",
      },
      {
        id: "neon-apex",
        name: "Neon Apex",
        rarity: "mythical",
        weight: 1.5,
        description: "A radiant machine, the pinnacle of technology.",
      },
      {
        id: "follower-of-ra",
        name: "Follower of Ra",
        rarity: "mythical",
        weight: 1.5,
        description: "A devotee of the Sun God, channeling divine power.",
      },
      {
        id: "king-leonidas",
        name: "King Leonidas",
        rarity: "mythical",
        weight: 1.25,
        description: "The legendary Spartan king known for his last stand.",
      },
      {
        id: "vortex-vanguard",
        name: "Vortex Vanguard",
        rarity: "mythical",
        weight: 1.25,
        description: "A warrior from the farthest reaches of the galaxy.",
      },
      {
        id: "cosmic-crusader",
        name: "Cosmic Crusader",
        rarity: "legendary",
        weight: 0.5,
        description: "A celestial champion, wielding cosmic powers.",
      },
      {
        id: "infinity-sentinel",
        name: "Infinity Sentinel",
        rarity: "legendary",
        weight: 0.5,
        description: "An eternal guardian of infinite dimensions.",
      },
      {
        id: "cleopatra",
        name: "Cleopatra",
        rarity: "legendary",
        weight: 0.25,
        description: "The iconic queen of ancient Egypt, shrouded in mystique.",
      },
      {
        id: "king-arthur",
        name: "King Arthur",
        rarity: "legendary",
        weight: 0.25,
        description: "The fabled king of Camelot, wielding Excalibur.",
      },
    ],
  },
  {
    id: "abyss-chest",
    name: "Abyss Chest",
    game: "Shadow Depths",
    kind: "runereveal",
    hue: 320,
    drops: [
      {
        id: "spectral-wraith",
        name: "Spectral Wraith",
        rarity: "common",
        weight: 8,
        description: "An ethereal being drifting through the shadows.",
      },
      {
        id: "skeleton-knight",
        name: "Skeleton Knight",
        rarity: "common",
        weight: 8,
        description: "A knight risen from the grave, clad in ancient armor.",
      },
      {
        id: "jack-o-lantern",
        name: "Jack'o'Lantern",
        rarity: "common",
        weight: 8,
        description: "A mischievous spirit trapped in a pumpkin.",
      },
      {
        id: "zombie",
        name: "Zombie",
        rarity: "common",
        weight: 8,
        description: "A reanimated corpse driven by hunger for flesh.",
      },
      {
        id: "abyssal-blade",
        name: "Abyssal Blade",
        rarity: "rare",
        weight: 6,
        description: "A ghostly swordsman that cuts through dimensions.",
      },
      {
        id: "nightmare-fiend",
        name: "Nightmare Fiend",
        rarity: "rare",
        weight: 6,
        description: "A creature born from the darkest nightmares.",
      },
      {
        id: "void-sentry",
        name: "Void Sentry",
        rarity: "rare",
        weight: 6,
        description: "A guard of the abyssal realms.",
      },
      {
        id: "mummy-guardian",
        name: "Mummy Guardian",
        rarity: "rare",
        weight: 6,
        description: "A mummified guardian protecting ancient tombs.",
      },
      {
        id: "armored-zombie",
        name: "Armored Zombie",
        rarity: "rare",
        weight: 6,
        description: "A zombie clad in rusted armor, still seeking battle.",
      },
      {
        id: "armored-skeleton-knight",
        name: "Armored Skeleton Knight",
        rarity: "rare",
        weight: 6,
        description: "A heavily armored undead warrior, risen from the grave.",
      },
      {
        id: "void-reaver",
        name: "Void Reaver",
        rarity: "super rare",
        weight: 4,
        description: "A warrior wielding the power of the void.",
      },
      {
        id: "headless-horseman",
        name: "Headless Horseman",
        rarity: "super rare",
        weight: 4,
        description: "A warrior wielding the power of the void.",
      },
      {
        id: "zombie-caster",
        name: "Zombie Caster",
        rarity: "super rare",
        weight: 4,
        description: "A zombie with the ability to cast dark spells.",
      },
      {
        id: "soul-collector",
        name: "Soul Collector",
        rarity: "super rare",
        weight: 4,
        description: "A grim entity harvesting lost souls.",
      },
      {
        id: "werewolf-alpha",
        name: "Werewolf Alpha",
        rarity: "super rare",
        weight: 3,
        description: "A cursed creature transforming under the full moon.",
      },
      {
        id: "sea-serpent",
        name: "Sea Serpent",
        rarity: "epic",
        weight: 2,
        description:
          "A monstrous serpent rising from the depths of a watery abyss.",
      },
      {
        id: "eclipse-bringer",
        name: "Eclipse Bringer",
        rarity: "epic",
        weight: 2,
        description: "A harbinger of eternal darkness.",
      },
      {
        id: "nether-drake",
        name: "Nether Drake",
        rarity: "epic",
        weight: 1.5,
        description: "A dragon of the abyss.",
      },
      {
        id: "great-bat",
        name: "Great Bat",
        rarity: "epic",
        weight: 1.5,
        description: "A monstrous bat soaring through the night.",
      },
      {
        id: "skeleton-marauder",
        name: "Skeleton Marauder",
        rarity: "epic",
        weight: 1,
        description: "A skeletal warrior pillaging the living.",
      },
      {
        id: "frankenborg",
        name: "Frankenborg",
        rarity: "epic",
        weight: 1,
        description:
          "A cyborg stitched together from various parts, made whole again?",
      },
      {
        id: "phantom-assassin",
        name: "Phantom Assassin",
        rarity: "epic",
        weight: 1,
        description: "An assassin from the shadows, striking unseen.",
      },
      {
        id: "void-revenant",
        name: "Void Revenant",
        rarity: "mythical",
        weight: 0.5,
        description: "A revenant returning from the void.",
      },
      {
        id: "witch-queen",
        name: "Witch Queen",
        rarity: "mythical",
        weight: 0.5,
        description: "A sorceress wielding wild incantations and magic.",
      },
      {
        id: "skeleton-horseman",
        name: "Skeleton Horseman",
        rarity: "mythical",
        weight: 0.5,
        description: "A spectral rider on a skeletal steed.",
      },
      {
        id: "vampire-lord",
        name: "Vampire Lord",
        rarity: "mythical",
        weight: 0.5,
        description: "A vampire lord wielding a blade of darkness.",
      },
      {
        id: "void-regent",
        name: "Void Regent",
        rarity: "legendary",
        weight: 0.25,
        description: "A ruler of the void, commanding dark legions.",
      },
      {
        id: "abyssal-lord",
        name: "Abyssal Lord",
        rarity: "legendary",
        weight: 0.25,
        description: "A ruler of the shadow realms.",
      },
      {
        id: "blackbeard",
        name: "Blackbeard",
        rarity: "legendary",
        weight: 0.25,
        description: "A fearsome pirate captain risen from the depths.",
      },
      {
        id: "skeleton-king",
        name: "Skeleton King",
        rarity: "legendary",
        weight: 0.25,
        description: "A regal undead monarch ruling over the abyss.",
      },
    ],
  },
  {
    id: "christmas-case",
    name: "Christmas Case",
    game: "Arctic Wars",
    kind: "runereveal",
    hue: 200,
    drops: [
      {
        id: "frost-guardian",
        name: "Frost Guardian",
        rarity: "common",
        weight: 12,
        description: "A protector born of icy winds.",
      },
      {
        id: "snow-wraith",
        name: "Snow Wraith",
        rarity: "common",
        weight: 12,
        description: "A ghostly figure wandering the tundra.",
      },
      {
        id: "blizzard-beast",
        name: "Blizzard Beast",
        rarity: "rare",
        weight: 10,
        description: "A monstrous creature that thrives in snowstorms.",
      },
      {
        id: "santa-s-bow-elves",
        name: "Santa's Bow Elves",
        rarity: "rare",
        weight: 10,
        description: "Hardworking elves crafting bows for Santa's sleigh.",
      },
      {
        id: "santa-s-sword-elves",
        name: "Santa's Sword Elves",
        rarity: "rare",
        weight: 10,
        description: "Elves forging swords for Santa's toy soldiers.",
      },
      {
        id: "polar-sentinel",
        name: "Polar Sentinel",
        rarity: "rare",
        weight: 9,
        description: "A guardian of the frozen wastelands.",
      },
      {
        id: "aurora-phantom",
        name: "Aurora Phantom",
        rarity: "super rare",
        weight: 6,
        description: "A spirit shimmering with the colors of the aurora.",
      },
      {
        id: "glacial-titan",
        name: "Glacial Titan",
        rarity: "super rare",
        weight: 6,
        description: "A colossal being sculpted from ancient ice.",
      },
      {
        id: "ice-revenant",
        name: "Ice Revenant",
        rarity: "super rare",
        weight: 6,
        description: "A spectral warrior of the frozen north.",
      },
      {
        id: "frost-reaver",
        name: "Frost Reaver",
        rarity: "epic",
        weight: 4,
        description: "A weapon imbued with the power of frost.",
      },
      {
        id: "yule-empress",
        name: "Yule Empress",
        rarity: "epic",
        weight: 4,
        description: "The regal embodiment of winter festivities.",
      },
      {
        id: "winter-soldier",
        name: "Winter Soldier",
        rarity: "epic",
        weight: 4,
        description:
          "A bionically-enhanced warrior trained...or manufactured in Siberia.",
      },
      {
        id: "icebound-behemoth",
        name: "Icebound Behemoth",
        rarity: "mythical",
        weight: 2,
        description: "A massive creature encased in ice.",
      },
      {
        id: "arctic-spirit",
        name: "Arctic Spirit",
        rarity: "mythical",
        weight: 2,
        description: "A mystical being embodying the essence of winter.",
      },
      {
        id: "krampus",
        name: "Krampus",
        rarity: "mythical",
        weight: 2,
        description:
          "A fearsome figure punishing the naughty during the holidays.",
      },
      {
        id: "frozen-king-north",
        name: "Frozen King (N)",
        rarity: "legendary",
        weight: 0.4,
        description: "Ruler of the icy realms of the North Pole.",
      },
      {
        id: "frozen-king-south",
        name: "Frozen King (S)",
        rarity: "legendary",
        weight: 0.4,
        description: "Ruler of the frozen lands of the South Pole.",
      },
      {
        id: "st-nick",
        name: "St. Nick",
        rarity: "legendary",
        weight: 0.2,
        description: "The jolly old deliverer of gifts and joy.",
      },
    ],
  },
  {
    id: "jungle-cache",
    name: "Jungle Cache",
    game: "Emerald Wilds",
    kind: "runereveal",
    hue: 155,
    drops: [
      {
        id: "leaf-stalker",
        name: "Leaf Stalker",
        rarity: "common",
        weight: 15,
        description: "A stealthy predator camouflaged in foliage.",
      },
      {
        id: "emerald-python",
        name: "Emerald Python",
        rarity: "common",
        weight: 15,
        description: "A serpent with scales that shimmer like emeralds.",
      },
      {
        id: "primal-spirit",
        name: "Primal Spirit",
        rarity: "rare",
        weight: 9,
        description: "An ancient force of raw nature.",
      },
      {
        id: "swamp-scout",
        name: "Swamp Scout",
        rarity: "rare",
        weight: 9,
        description: "An expert in navigating dense jungles.",
      },
      {
        id: "jaguar-spirit",
        name: "Jaguar Spirit",
        rarity: "rare",
        weight: 9,
        description: "A fierce guardian of the jungle's heart.",
      },
      {
        id: "vine-weaver",
        name: "Vine Weaver",
        rarity: "rare",
        weight: 9,
        description: "A creature skilled in crafting traps from vines.",
      },
      {
        id: "ancient-treant",
        name: "Ancient Treant",
        rarity: "super rare",
        weight: 6,
        description: "A wise and powerful tree entity.",
      },
      {
        id: "golden-panther",
        name: "Golden Panther",
        rarity: "super rare",
        weight: 6,
        description: "A majestic feline with a golden sheen.",
      },
      {
        id: "moss-monster",
        name: "Moss Monster",
        rarity: "super rare",
        weight: 6,
        description: "A creature blending seamlessly with the forest floor.",
      },
      {
        id: "jungle-titan",
        name: "Jungle Titan",
        rarity: "epic",
        weight: 4,
        description: "A massive beast ruling the jungle depths.",
      },
      {
        id: "mega-fungus",
        name: "Mega Fungus",
        rarity: "epic",
        weight: 4,
        description: "A colossal mushroom spreading through the forest floor.",
      },
      {
        id: "forest-guardian",
        name: "Forest Guardian",
        rarity: "epic",
        weight: 4,
        description: "A protector of the jungle's balance.",
      },
      {
        id: "emerald-phoenix",
        name: "Emerald Phoenix",
        rarity: "mythical",
        weight: 1,
        description: "A mythical bird with emerald feathers.",
      },
      {
        id: "warlock-of-the-woods",
        name: "Warlock of the Woods",
        rarity: "mythical",
        weight: 1,
        description: "A terrifying sorcerer with mastery over forest magic.",
      },
      {
        id: "sasquatch",
        name: "Sasquatch",
        rarity: "mythical",
        weight: 1,
        description: "A legendary ape-like creature of the wilderness.",
      },
      {
        id: "wild-king",
        name: "Wild King",
        rarity: "legendary",
        weight: 0.5,
        description: "The sovereign of the untamed plains.",
      },
      {
        id: "jungle-king",
        name: "Jungle King",
        rarity: "legendary",
        weight: 0.5,
        description: "The sovereign of the untamed jungle.",
      },
    ],
  },
];
