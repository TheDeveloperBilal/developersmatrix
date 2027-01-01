// Games database with PC system requirements.
//
// RULE FOR THIS FILE: every requirement below is copied from the publisher's own
// listing (Steam store page, or the publisher's support site) and each entry names
// that source in requirementsSource. Never fill a field with an estimate. If a
// publisher does not state a value, write "Not listed" rather than guessing.
// If a publisher has not released PC specs at all, set requirementsStatus to
// 'unannounced' (see GTA 6). If it publishes a minimum spec only, set
// recommendedPublished to false.
//
// The original official entries were checked against their sources on 30 September 2026.
// Entries added later were checked on the date stored in ADDED_ON.
// A date written out in an entry is the day the copy of the source it was compared
// with was saved, which can be a few days before the comparison itself.

export interface GameRequirement {
  os: string;
  processor: string;
  memory: string;
  graphics: string;
  directX: string;
  storage: string;
}

export interface Game {
  id: string;
  name: string;
  developer: string;
  publisher: string;
  releaseDate: string;
  genre: string[];
  rating: number;
  price: string;
  platforms: string[];
  imageUrl: string;
  description: string;
  minimumRequirements: GameRequirement;
  recommendedRequirements: GameRequirement;
  features: string[];
  tags: string[];
  trending?: boolean;
  popularity?: number; // 0-100 score, only used to order the picker
  // Short name people actually type into search, e.g. 'GTA 6' for Grand Theft Auto VI.
  searchName?: string;
  // Replaces the generated search result title when set (used for GTA 5).
  seoTitle?: string;
  /** Search description, when the generated one misses what people ask. */
  seoDescription?: string;
  // True while the game is not out yet: the page says "Coming" before the date.
  upcoming?: boolean;
  // For a publisher minimum older than anything in the hardware catalogue: the
  // score that stands for that part in the checker, and a short label for it.
  checkerFloor?: {
    cpu?: { score: number; label: string };
    gpu?: { score: number; label: string };
  };
  // 'unannounced' means the publisher has not released PC specs for this title.
  // Never fill the requirement fields with estimates when this is set: the page
  // renders an honest "not published" answer instead, and the checker skips it.
  requirementsStatus?: 'official' | 'unannounced';
  requirementsSource?: { label: string; url: string };
  // Date the requirements were last compared against the source.
  requirementsCheckedOn?: string;
  // false when the publisher lists a minimum spec only (Counter-Strike 2, Roblox).
  // The recommended fields then hold placeholders and the page says so.
  recommendedPublished?: boolean;
  // Replaces the default "no recommended spec" wording when that wording would
  // not fit the publisher's own framing (Roblox calls its only figures "recommended").
  recommendedMissingText?: string;
  // Extra conditions from the publisher's listing: SSD required, TPM, fps targets.
  requirementsNote?: string;
  // Hand written quick answer for titles whose specs do not fit the generic
  // sentence template (vague or tiered publisher wording).
  quickAnswer?: string;
  platformNote?: string;
  // Sourced, game specific facts for the "on PC" section of the game page.
  // Every point needs its own source; leave the field out rather than guess.
  pcNotes?: { text: string; source: { label: string; url: string; date: string } }[];
}

const CHECKED = 'September 30, 2026';
// Titles added later carry the date they were copied from their source.
const ADDED_ON = 'October 23, 2026';

const NOT_PUBLISHED = (who: string): GameRequirement => ({
  os: `Not published by ${who}`,
  processor: `Not published by ${who}`,
  memory: `Not published by ${who}`,
  graphics: `Not published by ${who}`,
  directX: `Not published by ${who}`,
  storage: `Not published by ${who}`,
});

export const gamesDatabase: Game[] = [
  // ==================== RECENT AND UPCOMING ====================
  {
    id: 'arc-raiders',
    name: 'ARC Raiders',
    developer: 'Embark Studios',
    publisher: 'Embark Studios',
    releaseDate: 'October 30, 2025',
    genre: ['Action', 'Extraction Shooter', 'Multiplayer'],
    rating: 0,
    price: '$39.99',
    platforms: ['PC', 'PS5', 'Xbox Series X|S'],
    imageUrl: '/images/games/generic-game.png',
    description: 'ARC Raiders is a multiplayer extraction shooter from Embark Studios. You scavenge a ruined future Earth, fight the machines of ARC and other players, and try to get out alive with what you found.',
    minimumRequirements: {
      os: 'Windows 10 or later, 64 bit',
      processor: 'Intel Core i5-6600K / AMD Ryzen 5 1600',
      memory: '12 GB RAM',
      graphics: 'NVIDIA GeForce GTX 1050 Ti / AMD Radeon RX 580 / Intel Arc A380',
      directX: 'Version 12',
      storage: 'Not listed by Embark Studios'
    },
    recommendedRequirements: {
      os: 'Windows 10 or later, 64 bit',
      processor: 'Intel Core i5-9600K / AMD Ryzen 5 3600',
      memory: '16 GB RAM',
      graphics: 'NVIDIA GeForce RTX 2070 / AMD Radeon RX 5700 XT / Intel Arc B570',
      directX: 'Version 12',
      storage: 'Not listed by Embark Studios'
    },
    requirementsStatus: 'official',
    requirementsSource: { label: 'ARC Raiders on Steam', url: 'https://store.steampowered.com/app/1808500/' },
    requirementsCheckedOn: 'January 1, 2027',
    requirementsNote: 'A broadband internet connection is required. Embark Studios does not state an install size on its Steam listing.',
    features: [
      'PvPvE extraction gameplay',
      'Solo or squad play',
      'Scavenging and crafting between raids'
    ],
    tags: ['Extraction', 'Shooter', 'Action', 'Multiplayer', 'Cooperative'],
    trending: true,
    popularity: 85,
    pcNotes: [
      { text: 'ARC Raiders became Steam Deck Verified in November 2025, about a month after launch. The change came from Valve\'s Proton 10 update rather than a patch from Embark; before that, Deck owners needed the community Proton GE build.', source: { label: 'Windows Central', url: 'https://www.windowscentral.com/gaming/good-news-arc-raiders-is-now-steam-deck-verified-after-the-proton-10-release', date: 'November 21, 2025' } },
      { text: 'Steam now rates the game Playable on Steam Deck, one step below Verified.', source: { label: 'ARC Raiders on Steam', url: 'https://store.steampowered.com/app/1808500/', date: 'checked January 1, 2027' } },
      { text: 'In May 2026 Embark said it was testing a new kernel level anti cheat for ARC Raiders. Until then it was one of only a handful of big shooters rated Platinum on ProtonDB, because its Easy Anti-Cheat setup worked on Linux.', source: { label: 'TechPowerUp', url: 'https://www.techpowerup.com/348897/arc-raiders-dev-tests-new-kernel-level-anti-cheat-solution-raising-questions-about-linux-support', date: 'May 8, 2026' } },
      { text: 'The staged switch to Denuvo Anti-Cheat stopped the game working on Linux and Steam Deck for many players until Valve updated Proton Hotfix in June 2026. If it fails to launch on SteamOS, make sure Proton Hotfix is up to date.', source: { label: 'GamingOnLinux', url: 'https://www.gamingonlinux.com/2026/06/valve-update-proton-hotfix-for-arc-raiders-compatibility-on-linux-steamos/', date: 'June 18, 2026' } },
    ],
  },
  {
    id: 'battlefield-6',
    name: 'Battlefield 6',
    developer: 'Battlefield Studios',
    publisher: 'Electronic Arts',
    releaseDate: 'October 10, 2025',
    genre: ['FPS', 'Military', 'Multiplayer'],
    rating: 0,
    price: '$69.99',
    platforms: ['PC', 'PS5', 'Xbox Series X|S'],
    imageUrl: '/images/games/generic-game.png',
    description: 'Battlefield 6 is the 2025 entry in the Battlefield series, built around large scale combined arms warfare, destructible environments and a modern military setting.',
    minimumRequirements: {
      os: 'Windows 10',
      processor: 'Intel Core i5-8400 / AMD Ryzen 5 2600',
      memory: '16 GB RAM',
      graphics: 'NVIDIA GeForce RTX 2060 / AMD Radeon RX 5600 XT 6GB / Intel Arc A380',
      directX: 'Version 12',
      storage: '55 GB available space'
    },
    recommendedRequirements: {
      os: 'Windows 11',
      processor: 'Intel Core i7-10700 / AMD Ryzen 7 3700X',
      memory: '16 GB RAM',
      graphics: 'NVIDIA GeForce RTX 3060 Ti / AMD Radeon RX 6700 XT / Intel Arc B580',
      directX: 'Version 12',
      storage: '80 GB available space'
    },
    requirementsStatus: 'official',
    requirementsSource: { label: 'Battlefield 6 on Steam', url: 'https://store.steampowered.com/app/2807960/' },
    requirementsCheckedOn: 'January 1, 2027',
    requirementsNote: 'TPM 2.0 and UEFI Secure Boot must be enabled, and the PC must be HVCI and VBS capable. These are anti cheat requirements, so an older PC can fail to launch the game even when its graphics card and processor are fast enough. A broadband internet connection is required.',
    features: [
      'Large scale multiplayer battles',
      'Destructible environments',
      'Modern military setting',
      'Single player campaign'
    ],
    tags: ['FPS', 'Multiplayer', 'Military', 'Action', 'Competitive'],
    trending: true,
    popularity: 95,
    pcNotes: [
      { text: 'Battlefield 6 does not run on Steam Deck or Linux. Its kernel level Javelin anti cheat does not work there, and EA executive Vince Zampella confirmed the game does not work on the Deck.', source: { label: 'Tom\'s Hardware', url: 'https://www.tomshardware.com/video-games/battlefield-6s-javelin-anti-cheat-secure-boot-requirement-could-kill-its-steam-deck-support', date: 'August 2, 2025' } },
    ],
  },
  {
    id: 'split-fiction',
    name: 'Split Fiction',
    developer: 'Hazelight Studios',
    publisher: 'Electronic Arts',
    releaseDate: 'March 6, 2025',
    genre: ['Action', 'Adventure', 'Cooperative'],
    rating: 0,
    price: '$49.99',
    platforms: ['PC', 'PS5', 'Xbox Series X|S', 'Switch 2'],
    imageUrl: '/images/games/generic-game.png',
    description: 'Split Fiction is a two player cooperative adventure from Hazelight Studios, the team behind It Takes Two. Two writers are trapped inside their own stories and jump between science fiction and fantasy worlds.',
    minimumRequirements: {
      os: 'Windows 10/11, 64 bit',
      processor: 'Intel Core i5-6600K / AMD Ryzen 5 2600X',
      memory: '16 GB RAM',
      graphics: 'NVIDIA GeForce GTX 970 4GB / AMD Radeon RX 470 4GB',
      directX: 'Version 12',
      storage: '85 GB available space'
    },
    recommendedRequirements: {
      os: 'Windows 10/11, 64 bit',
      processor: 'Intel Core i7-11700K / AMD Ryzen 7 5800X',
      memory: '16 GB RAM',
      graphics: 'NVIDIA GeForce RTX 3070 8GB / AMD Radeon RX 6700 XT 12GB',
      directX: 'Version 12',
      storage: '85 GB available space'
    },
    requirementsStatus: 'official',
    requirementsSource: { label: 'Split Fiction on Steam', url: 'https://store.steampowered.com/app/2001120/' },
    requirementsCheckedOn: 'January 1, 2027',
    requirementsNote: 'Hazelight rates the minimum spec at 1080p and 30 fps on the Low preset, and the recommended spec at 1440p and 60 fps on the High preset. A broadband internet connection is required.',
    features: [
      'Two player cooperative play only',
      'Online and split screen play',
      'Friend Pass lets a second player join free'
    ],
    tags: ['Cooperative', 'Adventure', 'Action', 'Multiplayer', 'Story Rich'],
    trending: true,
    popularity: 88,
    pcNotes: [
      { text: 'Split Fiction is Steam Deck Verified and runs natively through Steam, so the Steam version does not need the EA app. You only need a free EA account to play with a friend on another platform.', source: { label: 'EA: Split Fiction PC specs and Steam Deck', url: 'https://www.ea.com/games/split-fiction/split-fiction/news/steam-deck-verified-pc-specs', date: 'February 27, 2025' } },
      { text: 'Only one player needs to own the game. The free Friend\'s Pass lets a second player join for the whole game online, across PC, PS5 and Xbox.', source: { label: 'EA: Split Fiction Friend\'s Pass', url: 'https://www.ea.com/games/split-fiction/split-fiction/features/friends-pass-pc', date: 'checked December 11, 2026' } },
    ],
  },
  {
    id: 'clair-obscur-expedition-33',
    name: 'Clair Obscur: Expedition 33',
    developer: 'Sandfall Interactive',
    publisher: 'Kepler Interactive',
    releaseDate: 'April 24, 2025',
    genre: ['RPG', 'Turn Based', 'Fantasy'],
    rating: 0,
    price: '$49.99',
    platforms: ['PC', 'PS5', 'Xbox Series X|S'],
    imageUrl: '/images/games/generic-game.png',
    description: 'Clair Obscur: Expedition 33 is a turn based RPG with real time reactions, set in a dark fantasy world inspired by Belle Époque France. You lead Expedition 33 on a mission to destroy the Paintress.',
    minimumRequirements: {
      os: 'Windows 10',
      processor: 'Intel Core i7-8700K / AMD Ryzen 5 1600X',
      memory: '8 GB RAM',
      graphics: 'NVIDIA GeForce GTX 1060 6GB / AMD Radeon RX 5600 XT 6GB / Intel Arc A380 6GB',
      directX: 'Version 12',
      storage: '55 GB available space'
    },
    recommendedRequirements: {
      os: 'Windows 11',
      processor: 'Intel Core i7-12700K / AMD Ryzen 7 5800X',
      memory: '16 GB RAM',
      graphics: 'NVIDIA GeForce RTX 3060 Ti 8GB / AMD Radeon RX 6800 XT 16GB',
      directX: 'Version 12',
      storage: '55 GB available space'
    },
    requirementsStatus: 'official',
    requirementsSource: { label: 'Clair Obscur: Expedition 33 on Steam', url: 'https://store.steampowered.com/app/1903340/' },
    requirementsCheckedOn: 'January 1, 2027',
    requirementsNote: 'An SSD is required. Sandfall rates the minimum spec at 1080p and 30 fps on low settings, and the recommended spec at 1080p and 60 fps on high settings.',
    features: [
      'Turn based combat with real time dodges and parries',
      'Party of distinct characters',
      'Hand crafted world inspired by Belle Époque France'
    ],
    tags: ['RPG', 'Turn Based', 'Fantasy', 'Story Rich'],
    trending: true,
    popularity: 78,
    pcNotes: [
      { text: 'Clair Obscur has been Steam Deck Verified since December 2025, when Valve retested it after the Thank You update.', source: { label: 'GamingOnLinux', url: 'https://www.gamingonlinux.com/2025/12/clair-obscur-expedition-33-is-now-steam-deck-verified-with-a-big-update', date: 'December 12, 2025' } },
      { text: 'That update added AMD FSR 4 support, a HUD scale setting and controller remapping, and fixed a 30 fps cap on Steam Deck.', source: { label: 'GamingOnLinux', url: 'https://www.gamingonlinux.com/2025/12/clair-obscur-expedition-33-is-now-steam-deck-verified-with-a-big-update', date: 'December 12, 2025' } },
    ],
  },
  {
    id: 'path-of-exile-2',
    name: 'Path of Exile 2',
    developer: 'Grinding Gear Games',
    publisher: 'Grinding Gear Games',
    releaseDate: 'December 11, 2026 (early access from December 6, 2024)',
    genre: ['Action RPG', 'Dark Fantasy', 'Online'],
    rating: 0,
    price: 'Free to Play',
    platforms: ['PC', 'Mac', 'PS5', 'Xbox Series X|S'],
    imageUrl: '/images/games/generic-game.png',
    description: 'Path of Exile 2 is the sequel to Grinding Gear Games’ online action RPG. It left early access on December 11, 2026 and is now free to play, with a new campaign, new classes and a reworked combat system.',
    minimumRequirements: {
      os: 'Windows 10',
      processor: 'Intel Core i7-7700 / AMD Ryzen 5 2500X',
      memory: '8 GB RAM',
      graphics: 'NVIDIA GeForce GTX 960 3GB / AMD Radeon RX 470 / Intel Arc A380',
      directX: 'Version 12',
      storage: '155 GB available space'
    },
    recommendedRequirements: {
      os: 'Windows 10',
      processor: 'Intel Core i5-10500 / AMD Ryzen 7 3700X',
      memory: '16 GB RAM',
      graphics: 'NVIDIA GeForce RTX 2060 / AMD Radeon RX 5600 XT / Intel Arc A770',
      directX: 'Version 12',
      storage: '155 GB available space'
    },
    requirementsStatus: 'official',
    requirementsSource: { label: 'Path of Exile 2 on Steam', url: 'https://store.steampowered.com/app/2694490/' },
    requirementsCheckedOn: 'January 1, 2027',
    requirementsNote: 'A graphics card with at least 3 GB of video memory is required, and an SSD is recommended. A broadband internet connection is required. The storage figure went up with the full release: Steam listed 100 GB in November 2026 and lists 155 GB now. On Mac, Steam asks for macOS Ventura 13.0 or later with an Apple M1 Pro and 8 GB of memory at minimum, or an M2 Pro and 16 GB recommended.',
    features: [
      'New campaign and classes',
      'Reworked skill gem system',
      'Online cooperative play'
    ],
    tags: ['Action RPG', 'Loot', 'Dark Fantasy', 'Multiplayer'],
    trending: true,
    popularity: 92,
    pcNotes: [
      { text: 'Path of Exile 2 left early access on December 11, 2026. The game itself is now free to play, and the supporter packs sold on Steam, from $29.99 to $99.99, are optional.', source: { label: 'Path of Exile 2 on Steam', url: 'https://store.steampowered.com/app/2694490/', date: 'December 28, 2026' } },
      { text: 'Valve rated it Steam Deck Verified in September 2026. It had been rated Playable before that, mainly because of small text.', source: { label: 'RPG Site', url: 'https://www.rpgsite.net/news/21468-path-of-exile-2-steam-deck-verified-valve-rating', date: 'September 24, 2026' } },
    ],
  },
  {
    id: 'gta-6',
    name: 'Grand Theft Auto VI',
    developer: 'Rockstar Games',
    publisher: 'Rockstar Games',
    searchName: 'GTA 6',
    releaseDate: 'November 19, 2026',
    genre: ['Action', 'Adventure', 'Open World'],
    rating: 0,
    price: '$79.99',
    platforms: ['PS5', 'Xbox Series X|S'],
    platformNote: 'Out on PlayStation 5 and Xbox Series X|S since November 19, 2026. No PC version had been announced as of December 31, 2026.',
    imageUrl: '/images/games/gta6.png',
    description: 'Grand Theft Auto VI follows Lucia Caminos and Jason Duval through Leonida, Rockstar\'s version of Florida, with Vice City as its main city. It is out on PS5 and Xbox Series X|S, with no PC version announced.',
    requirementsStatus: 'unannounced',
    requirementsSource: { label: 'Rockstar Games', url: 'https://www.rockstargames.com/VI' },
    // Rockstar has published no PC specs for this title. These placeholders exist
    // so the type stays consistent. Do not replace them with estimates.
    minimumRequirements: {
      os: 'Not announced',
      processor: 'Not announced',
      memory: 'Not announced',
      graphics: 'Not announced',
      directX: 'Not announced',
      storage: 'Not announced'
    },
    recommendedRequirements: {
      os: 'Not announced',
      processor: 'Not announced',
      memory: 'Not announced',
      graphics: 'Not announced',
      directX: 'Not announced',
      storage: 'Not announced'
    },
    features: [
      'Set in Leonida, with Vice City as its main city',
      'Two leads: Lucia Caminos and Jason Duval',
      'Single player only for now; no online mode announced',
      '30 fps on every console, with no 60 fps mode (Digital Foundry)',
      'Metacritic score of 98, after opening at 99',
      'Game of the Year at The Game Awards 2026'
    ],
    tags: ['Open World', 'Action', 'Crime', 'Third-Person'],
    trending: true,
    popularity: 100
  },
  {
    id: 'minecraft',
    name: 'Minecraft',
    developer: 'Mojang Studios',
    publisher: 'Microsoft',
    releaseDate: 'November 18, 2011',
    genre: ['Sandbox', 'Survival', 'Adventure'],
    rating: 4.9,
    price: '$29.99',
    platforms: ['PC', 'PS5', 'PS4', 'Xbox Series X|S', 'Xbox One', 'Switch', 'Switch 2', 'Mobile'],
    imageUrl: '/images/games/generic-game.png',
    description: 'Minecraft is a sandbox game about exploring, gathering and building in procedurally generated worlds. These requirements are for Minecraft: Java Edition on PC.',
    minimumRequirements: {
      os: '64 bit operating system',
      processor: '4 core processor',
      memory: '8 GB RAM (12 GB with integrated graphics)',
      graphics: 'Vulkan 1.3 capable GPU with at least 2 GB VRAM',
      directX: 'Not listed (Java Edition uses Vulkan)',
      storage: 'Not listed by Mojang'
    },
    recommendedRequirements: {
      os: '64 bit operating system',
      processor: 'A stronger modern processor (no model named)',
      memory: '16 GB RAM',
      graphics: 'Graphics card with 6 GB VRAM',
      directX: 'Not listed (Java Edition uses Vulkan)',
      storage: 'Not listed by Mojang'
    },
    requirementsStatus: 'official',
    requirementsSource: { label: 'Minecraft.net: Java Edition system requirements', url: 'https://www.minecraft.net/en-us/article/minecraft-java-edition-system-requirements' },
    requirementsCheckedOn: 'December 30, 2026',
    requirementsNote: 'Mojang rates the minimum spec at 1080p and 30 fps on the Fast preset, and the recommended spec at 1080p and 60 fps on the Fancy preset. Mojang says Java Edition should still launch on weaker hardware, but performance and visuals are no longer guaranteed there. These figures are for Java Edition, not Bedrock Edition.',
    quickAnswer: 'Mojang updated the Minecraft: Java Edition requirements in July 2026. At minimum you need a 64 bit system with a 4 core processor, 8 GB of memory with a dedicated graphics card or 12 GB with integrated graphics, and a Vulkan 1.3 capable GPU with at least 2 GB of video memory. That targets 1080p at 30 fps on the Fast preset. For 1080p at 60 fps on Fancy, Mojang recommends 16 GB of memory and a graphics card with 6 GB of video memory.',
    features: [
      'Procedurally generated worlds',
      'Creative and Survival modes',
      'Multiplayer support',
      'Large modding community'
    ],
    tags: ['Sandbox', 'Survival', 'Creative', 'Multiplayer', 'Family Friendly'],
    trending: false,
    popularity: 96,
    pcNotes: [
      { text: 'In July 2026 Mojang raised the Java Edition requirements for the first time in more than 17 years. The new baseline asks for Vulkan 1.3 support, more memory and a stronger processor.', source: { label: 'Notebookcheck', url: 'https://www.notebookcheck.net/Mojang-raises-Minecraft-Java-Edition-s-system-requirements-for-the-first-time.1352555.0.html', date: 'July 27, 2026' } },
      { text: 'Java Edition 26.4, the Deep Freeze update, made Vulkan the default graphics backend. OpenGL is still used as a fallback on graphics cards without Vulkan 1.2 support.', source: { label: 'Minecraft.net: Java Edition 26.4', url: 'https://www.minecraft.net/en-us/article/minecraft-java-edition-26-4', date: 'December 8, 2026' } },
    ],
  },
  {
    id: 'roblox',
    name: 'Roblox',
    developer: 'Roblox Corporation',
    publisher: 'Roblox Corporation',
    releaseDate: 'September 1, 2006',
    genre: ['Sandbox', 'Platform', 'Social'],
    rating: 4.5,
    price: 'Free to Play',
    platforms: ['PC', 'Mac', 'Mobile', 'Xbox', 'PlayStation'],
    imageUrl: '/images/games/generic-game.png',
    description: 'Roblox is a platform where players join millions of experiences made by other users, or build their own with Roblox Studio.',
    minimumRequirements: {
      os: 'Windows 10 or Windows 11, 64 bit',
      processor: '1.6 GHz or faster processor made in 2005 or later',
      memory: '1 GB RAM',
      graphics: 'Graphics card with DirectX 10 feature level support',
      directX: 'Version 10 feature level or higher',
      storage: '300 MB available space'
    },
    recommendedRequirements: NOT_PUBLISHED('Roblox'),
    recommendedPublished: false,
    recommendedMissingText: 'Roblox publishes one set of figures, not separate minimum and recommended tiers. The specs shown here are its own suggested figures. Apart from the operating system and a graphics card with DirectX 10 support, Roblox sets no hard minimum.',
    requirementsStatus: 'official',
    requirementsSource: { label: 'Roblox Support: computer hardware and operating system requirements', url: 'https://en.help.roblox.com/hc/en-us/articles/203312800-Computer-Hardware-Operating-System-Requirements' },
    requirementsCheckedOn: 'December 29, 2026',
    requirementsNote: 'Roblox also suggests a computer less than five years old with a dedicated graphics card, and an internet connection of 4 to 8 Mb/s.',
    quickAnswer: 'Roblox needs very little. It runs on 64 bit Windows 10 or Windows 11 and requires a graphics card with DirectX 10 support. Roblox recommends at least 1 GB of memory, a 1.6 GHz or faster processor made in 2005 or later and 300 MB of free storage. For the smoothest play Roblox suggests a computer less than five years old with a dedicated graphics card.',
    features: [
      'Millions of user created experiences',
      'Built in creation tools',
      'Avatar customization',
      'Cross platform play'
    ],
    tags: ['Sandbox', 'Social', 'Platform', 'Free to Play', 'Family Friendly'],
    trending: false,
    popularity: 94,
    pcNotes: [
      { text: 'Roblox does not run on Linux or Steam Deck. Since an update in early 2024 the Windows client shows a "Wine is not supported" message, an intentional block that followed the rollout of its Hyperion anti cheat.', source: { label: 'GamingOnLinux', url: 'https://gamingonlinux.com/2024/03/game-over-for-roblox-on-linux-steam-deck-as-its-now-blocked/', date: 'March 1, 2024' } },
    ],
  },
  // ==================== ESTABLISHED TITLES ====================
  {
    id: 'cyberpunk-2077',
    name: 'Cyberpunk 2077',
    developer: 'CD Projekt RED',
    publisher: 'CD Projekt',
    releaseDate: 'December 10, 2020',
    genre: ['RPG', 'Action', 'Open World'],
    rating: 4.2,
    price: '$59.99',
    platforms: ['PC', 'Mac', 'PS5', 'Xbox Series X|S', 'Switch 2'],
    imageUrl: '/images/games/cyberpunk.png',
    description: 'Cyberpunk 2077 is an open world action RPG set in the megalopolis of Night City. You play as V, a mercenary chasing a one of a kind implant that is the key to immortality.',
    minimumRequirements: {
      os: 'Windows 10, 64 bit',
      processor: 'Intel Core i7-6700 / AMD Ryzen 5 1600',
      memory: '12 GB RAM',
      graphics: 'NVIDIA GeForce GTX 1060 6GB / AMD Radeon RX 580 8GB / Intel Arc A380',
      directX: 'Version 12',
      storage: '70 GB available space'
    },
    recommendedRequirements: {
      os: 'Windows 10, 64 bit',
      processor: 'Intel Core i7-12700 / AMD Ryzen 7 7800X3D',
      memory: '16 GB RAM',
      graphics: 'NVIDIA GeForce RTX 2060 SUPER / AMD Radeon RX 5700 XT / Intel Arc A770',
      directX: 'Version 12',
      storage: '70 GB available space'
    },
    requirementsStatus: 'official',
    requirementsSource: { label: 'Cyberpunk 2077 on Steam', url: 'https://store.steampowered.com/app/1091500/' },
    requirementsCheckedOn: 'January 1, 2027',
    requirementsNote: 'An SSD is required at both minimum and recommended settings. CD Projekt Red says Windows 11 will become the minimum, with no date yet, and that it will no longer test the game on Windows 10. On Mac, Steam asks for macOS 26.4 or later, an Apple M1, 16 GB of memory and 80 GB of space at minimum, or an M3 Pro and 18 GB of memory recommended.',
    features: [
      'Deep character customization',
      'Branching storylines with multiple endings',
      'Ray tracing and upscaling support',
      'Phantom Liberty expansion available'
    ],
    tags: ['RPG', 'Sci Fi', 'Open World', 'FPS', 'Story Rich'],
    trending: false,
    popularity: 82,
    pcNotes: [
      { text: 'In June 2023 CD Projekt RED announced it would stop supporting hard drives from its next major update. The minimum now asks for 70 GB on an SSD and targets 1080p at 30 fps on low settings.', source: { label: 'CD Projekt RED', url: 'https://www.cyberpunk.net/en/news/48271/update-to-pc-system-requirements', date: 'June 11, 2023' } },
      { text: 'Cyberpunk 2077 has been Steam Deck Verified since February 2023.', source: { label: 'Windows Central', url: 'https://www.windowscentral.com/gaming/you-can-now-explore-cyberpunk-2077s-night-city-on-steam-deck', date: 'February 28, 2023' } },
    ],
  },
  {
    id: 'elden-ring',
    name: 'Elden Ring',
    developer: 'FromSoftware',
    publisher: 'Bandai Namco',
    releaseDate: 'February 25, 2022',
    genre: ['Action RPG', 'Open World', 'Soulslike'],
    rating: 4.8,
    price: '$59.99',
    platforms: ['PC', 'PS5', 'PS4', 'Xbox Series X|S', 'Xbox One', 'Switch 2'],
    imageUrl: '/images/games/eldenring.png',
    description: 'Elden Ring is an open world action RPG from FromSoftware. Rise, Tarnished, and be guided by grace to become an Elden Lord in the Lands Between.',
    minimumRequirements: {
      os: 'Windows 10',
      processor: 'Intel Core i5-8400 / AMD Ryzen 3 3300X',
      memory: '12 GB RAM',
      graphics: 'NVIDIA GeForce GTX 1060 3GB / AMD Radeon RX 580 4GB',
      directX: 'Version 12',
      storage: '60 GB available space'
    },
    recommendedRequirements: {
      os: 'Windows 10/11',
      processor: 'Intel Core i7-8700K / AMD Ryzen 5 3600X',
      memory: '16 GB RAM',
      graphics: 'NVIDIA GeForce GTX 1070 8GB / AMD Radeon RX Vega 56 8GB',
      directX: 'Version 12',
      storage: '60 GB available space'
    },
    requirementsStatus: 'official',
    requirementsSource: { label: 'Elden Ring on Steam', url: 'https://store.steampowered.com/app/1245620/' },
    requirementsCheckedOn: CHECKED,
    features: [
      'Vast open world',
      'Many viable builds',
      'Online cooperative and PvP play',
      'Shadow of the Erdtree expansion available'
    ],
    tags: ['Soulslike', 'Open World', 'Difficult', 'RPG', 'Fantasy'],
    trending: false,
    popularity: 91,
    pcNotes: [
      { text: 'Elden Ring on PC is capped at 60 fps and has no native ultrawide support, so a faster GPU or a 144Hz monitor will not raise the frame rate above 60.', source: { label: 'PC Gamer', url: 'https://pcgamer.com/elden-ring-is-a-reminder-that-frame-rate-isnt-everything', date: 'March 16, 2022' } },
      { text: 'It has been Steam Deck Verified since launch day.', source: { label: 'Notebookcheck', url: 'https://www.notebookcheck.net/Steam-Deck-handles-Elden-Ring-with-aplomb-as-Bandai-Namco-promises-performance-improvements.604559.0.html', date: 'February 25, 2022' } },
    ],
  },
  {
    id: 'baldurs-gate-3',
    name: "Baldur's Gate 3",
    developer: 'Larian Studios',
    publisher: 'Larian Studios',
    releaseDate: 'August 3, 2023',
    genre: ['RPG', 'Turn Based', 'Strategy'],
    rating: 4.9,
    price: '$59.99',
    platforms: ['PC', 'PS5', 'Xbox Series X|S', 'Mac'],
    imageUrl: '/images/games/bg3.png',
    description: "Gather your party and return to the Forgotten Realms in a tale of fellowship and betrayal, sacrifice and survival, and the lure of absolute power.",
    minimumRequirements: {
      os: 'Windows 10, 64 bit',
      processor: 'Intel Core i5-4690 / AMD FX 8350',
      memory: '8 GB RAM',
      graphics: 'NVIDIA GeForce GTX 970 / AMD Radeon RX 480 / Intel Arc A380 (4 GB VRAM or more)',
      directX: 'Version 11',
      storage: '150 GB available space'
    },
    recommendedRequirements: {
      os: 'Windows 10, 64 bit',
      processor: 'Intel Core i7-8700K / AMD Ryzen 5 3600',
      memory: '16 GB RAM',
      graphics: 'NVIDIA GeForce RTX 2060 Super / AMD Radeon RX 5700 XT / Intel Arc A580 (8 GB VRAM or more)',
      directX: 'Version 11',
      storage: '150 GB available space'
    },
    requirementsStatus: 'official',
    requirementsSource: { label: "Baldur's Gate 3 on Steam", url: 'https://store.steampowered.com/app/1086940/' },
    requirementsCheckedOn: CHECKED,
    requirementsNote: 'An SSD is required at both minimum and recommended settings. Steam also lists the Snapdragon X Elite with Qualcomm Adreno X1 graphics at minimum. On Mac, it asks for macOS 14.7.1 or later, an Apple M1 and 8 GB of memory at minimum, or an M1 Pro and 16 GB recommended, with the same 150 GB of space.',
    features: [
      'D&D 5th Edition ruleset',
      'Online cooperative play for up to 4 players',
      'Choices with lasting consequences'
    ],
    tags: ['Turn Based', 'RPG', 'Fantasy', 'Cooperative', 'Story Rich'],
    trending: false,
    popularity: 93,
    pcNotes: [
      { text: 'Patch 8, the final major patch, arrived in April 2025 and added cross play between PC and consoles, a photo mode and 12 new subclasses.', source: { label: 'Larian Studios', url: 'https://baldursgate3.game/news/the-final-patch-new-subclasses-photo-mode-and-cross-play_138', date: 'April 15, 2025' } },
      { text: 'Baldur\'s Gate 3 is Steam Deck Verified, and Patch 8 set AMD FSR 2.2 to Quality by default on the Deck.', source: { label: 'GamingOnLinux', url: 'https://www.gamingonlinux.com/2025/04/the-final-baldurs-gate-3-patch-is-out-now-with-cross-play-photo-mode-new-subclasses/', date: 'April 2025' } },
    ],
  },
  {
    id: 'hogwarts-legacy',
    name: 'Hogwarts Legacy',
    developer: 'Avalanche Software',
    publisher: 'Warner Bros. Games',
    releaseDate: 'February 10, 2023',
    genre: ['Action RPG', 'Adventure', 'Open World'],
    rating: 4.5,
    price: '$59.99',
    platforms: ['PC', 'PS5', 'PS4', 'Xbox Series X|S', 'Xbox One', 'Switch', 'Switch 2'],
    imageUrl: '/images/games/hogwarts.png',
    description: 'Hogwarts Legacy is an open world action RPG set in the wizarding world of the 1800s, where you play a student who holds the key to an ancient secret.',
    minimumRequirements: {
      os: 'Windows 10, 64 bit',
      processor: 'Intel Core i5-6600 / AMD Ryzen 5 1400',
      memory: '16 GB RAM',
      graphics: 'NVIDIA GeForce GTX 960 4GB / AMD Radeon RX 470 4GB',
      directX: 'Version 12',
      storage: '85 GB available space'
    },
    recommendedRequirements: {
      os: 'Windows 10, 64 bit',
      processor: 'Intel Core i7-8700 / AMD Ryzen 5 3600',
      memory: '16 GB RAM',
      graphics: 'NVIDIA GeForce GTX 1080 Ti / AMD Radeon RX 5700 XT / Intel Arc A770',
      directX: 'Version 12',
      storage: '85 GB available space'
    },
    requirementsStatus: 'official',
    requirementsSource: { label: 'Hogwarts Legacy on Steam', url: 'https://store.steampowered.com/app/990080/' },
    requirementsCheckedOn: 'January 1, 2027',
    requirementsNote: 'The minimum spec targets 720p and 30 fps on low settings, where a hard drive is supported but an SSD is preferred. The recommended spec targets 1080p and 60 fps on high settings with an SSD.',
    features: [
      'Explore Hogwarts castle and the surrounding highlands',
      'Spells, potions and magical beasts',
      'Choices that shape your story'
    ],
    tags: ['Magic', 'Open World', 'RPG', 'Adventure', 'Fantasy'],
    trending: false,
    popularity: 85,
    pcNotes: [
      { text: 'A free PC update in January 2025 added official mod support, with a Creator Kit and an in game mod browser, along with NVIDIA DLSS 4 and new ray tracing features. Avalanche warned that some older visual mods may break after it.', source: { label: 'WB Games: Hogwarts Legacy patch notes', url: 'https://portkeygamessupport.wbgames.com/hc/en-us/articles/38047186194579', date: 'January 30, 2025' } },
      { text: 'A November 2026 update added optimized settings and a virtual keyboard for Steam Deck OLED and Steam Machine, plus DLSS 5 for GeForce RTX 50 series cards (off by default) and XeSS Multi Frame Generation.', source: { label: 'MIXED', url: 'https://mixed-news.com/en/hogwarts-legacy-pc-update-steam-deck-oled-machine-xess/', date: 'November 6, 2026' } },
    ],
  },
  {
    id: 'starfield',
    name: 'Starfield',
    developer: 'Bethesda Game Studios',
    publisher: 'Bethesda Softworks',
    releaseDate: 'September 6, 2023',
    genre: ['RPG', 'Space Sim', 'Open World'],
    rating: 4.0,
    price: '$49.99',
    platforms: ['PC', 'PS5', 'Xbox Series X|S'],
    imageUrl: '/images/games/generic-game.png',
    description: 'Starfield is a space RPG from Bethesda Game Studios, the creators of The Elder Scrolls V: Skyrim and Fallout 4, and the studio’s first new universe in over 25 years.',
    minimumRequirements: {
      os: 'Windows 10 version 21H1 or newer',
      processor: 'Intel Core i7-6800K / AMD Ryzen 5 2600X',
      memory: '16 GB RAM',
      graphics: 'NVIDIA GeForce GTX 1070 Ti / AMD Radeon RX 5700',
      directX: 'Version 12',
      storage: '125 GB available space'
    },
    recommendedRequirements: {
      os: 'Windows 10/11 with updates',
      processor: 'Intel Core i5-10600K / AMD Ryzen 5 3600X',
      memory: '16 GB RAM',
      graphics: 'NVIDIA GeForce RTX 2080 / AMD Radeon RX 6800 XT',
      directX: 'Version 12',
      storage: '125 GB available space'
    },
    requirementsStatus: 'official',
    requirementsSource: { label: 'Starfield on Steam', url: 'https://store.steampowered.com/app/1716740/' },
    requirementsCheckedOn: CHECKED,
    requirementsNote: 'An SSD is required at both minimum and recommended settings. The recommended spec also lists a broadband internet connection.',
    features: [
      'Explore over 1000 planets',
      'Build and customize spaceships',
      'Multiple factions and storylines',
      'Mod support via Creation Kit'
    ],
    tags: ['Space', 'RPG', 'Open World', 'Sci Fi', 'Exploration'],
    trending: false,
    popularity: 75,
    pcNotes: [
      { text: 'Starfield launched with AMD FSR 2 as its only upscaler. Update 1.8.86 added NVIDIA DLSS with frame generation, DLAA and Reflex in November 2023, about ten weeks after release.', source: { label: 'Windows Central', url: 'https://www.windowscentral.com/gaming/xbox/starfield-dlss-update-now-available-in-steam-beta-coming-later-this-month-for-all-xbox-and-pc-players', date: 'November 20, 2023' } },
      { text: 'A February 2024 patch added AMD FSR 3 and Intel XeSS, so all three major upscalers are now in the game.', source: { label: 'TechRadar', url: 'https://www.techradar.com/gaming/consoles-pc/starfields-latest-patch-adds-options-for-fsr-3-and-xess-support', date: 'February 2024' } },
    ],
  },
  {
    id: 'alan-wake-2',
    name: 'Alan Wake 2',
    developer: 'Remedy Entertainment',
    publisher: 'Epic Games Publishing',
    releaseDate: 'October 27, 2023',
    genre: ['Horror', 'Action', 'Adventure'],
    rating: 4.7,
    price: '$49.99',
    platforms: ['PC', 'PS5', 'Xbox Series X|S'],
    imageUrl: '/images/games/generic-game.png',
    description: 'Alan Wake 2 is a survival horror game from Remedy Entertainment. FBI agent Saga Anderson investigates ritualistic murders in Bright Falls while Alan Wake tries to write his way out of the Dark Place.',
    minimumRequirements: {
      os: 'Windows 10/11, 64 bit',
      processor: 'Intel Core i5-7600K / AMD equivalent',
      memory: '16 GB RAM',
      graphics: 'NVIDIA GeForce GTX 1070 / AMD Radeon RX 5600 XT',
      directX: 'Not listed',
      storage: '90 GB available space'
    },
    recommendedRequirements: {
      os: 'Windows 10/11, 64 bit',
      processor: 'AMD Ryzen 7 3700X / Intel equivalent',
      memory: '16 GB RAM or more',
      graphics: 'NVIDIA GeForce RTX 3060 / AMD Radeon RX 6600 XT',
      directX: 'Not listed',
      storage: '90 GB available space'
    },
    requirementsStatus: 'official',
    requirementsSource: { label: 'Epic Games Support: Alan Wake 2 system requirements', url: 'https://www.epicgames.com/help/alan-wake-2-c-202300000001644/c-Trending_0/what-are-the-minimum-system-requirements-for-alan-wake-2-a202300000012420' },
    requirementsCheckedOn: CHECKED,
    requirementsNote: 'An SSD is required at both minimum and recommended settings.',
    features: [
      'Two playable protagonists',
      'Psychological survival horror',
      'Ray tracing and upscaling support'
    ],
    tags: ['Horror', 'Thriller', 'Mystery', 'Third Person', 'Psychological'],
    trending: false,
    popularity: 86,
    pcNotes: [
      { text: 'At launch Alan Wake 2 relied on mesh shaders, which only GeForce RTX 20 and Radeon RX 6000 series cards and newer support. Patch 1.0.16.1 in March 2024 added a faster path for older cards and lowered the minimum GPU to the GTX 1070 and RX 5600 XT shown on this page.', source: { label: 'Wccftech', url: 'https://wccftech.com/alan-wake-2-revised-pc-requirements-patch-performance/', date: 'March 6, 2024' } },
      { text: 'Even after that patch, a GTX 10 series card will struggle to reach 60 fps, so treat the minimum spec as a 30 fps target.', source: { label: 'KitGuru', url: 'https://www.kitguru.net/gaming/matthew-wilson/remedy-ships-update-for-alan-wake-2-with-new-optimisations-to-support-older-gpus/', date: 'March 6, 2024' } },
    ],
  },
  {
    id: 'counter-strike-2',
    name: 'Counter-Strike 2',
    developer: 'Valve Corporation',
    publisher: 'Valve Corporation',
    releaseDate: 'September 27, 2023',
    genre: ['FPS', 'Competitive', 'Tactical'],
    rating: 4.5,
    price: 'Free to Play',
    platforms: ['PC', 'Linux'],
    imageUrl: '/images/games/generic-game.png',
    description: 'Counter-Strike 2 is Valve’s free to play tactical shooter and the successor to CS:GO, rebuilt on the Source 2 engine.',
    minimumRequirements: {
      os: 'Windows 10',
      processor: 'Intel Core i5 750 or better, with 4 hardware CPU threads',
      memory: '8 GB RAM',
      graphics: 'DirectX 11 compatible card with 1 GB VRAM or more and Shader Model 5.0 support',
      directX: 'Version 11',
      storage: '85 GB available space'
    },
    recommendedRequirements: NOT_PUBLISHED('Valve'),
    recommendedPublished: false,
    requirementsStatus: 'official',
    requirementsSource: { label: 'Counter-Strike 2 on Steam', url: 'https://store.steampowered.com/app/730/' },
    requirementsCheckedOn: 'January 1, 2027',
    requirementsNote: 'Valve publishes a minimum spec only. There is no official recommended spec for Counter-Strike 2. On Linux, Steam lists Ubuntu 20.04 with the same processor, memory and storage, and an AMD GCN or NVIDIA Kepler card or newer with current Vulkan drivers.',
    quickAnswer: 'Counter-Strike 2 has low official requirements. Valve asks for Windows 10, a processor with 4 hardware threads at the level of an Intel Core i5 750 or better, 8 GB of memory, a DirectX 11 graphics card with at least 1 GB of video memory and Shader Model 5.0 support, and 85 GB of free storage. Valve does not publish a recommended spec, so there is no official target for high frame rates.',
    features: [
      'Built on the Source 2 engine',
      'Sub tick server architecture',
      'Premier competitive mode',
      'CS Rating system'
    ],
    tags: ['FPS', 'Competitive', 'Esports', 'Free to Play', 'Tactical'],
    trending: false,
    popularity: 90,
    pcNotes: [
      { text: 'In October 2023 Valve warned that AMD\'s driver level Anti-Lag+ feature changed the game\'s code, and that turning it on in Counter-Strike 2 would lead to a VAC ban.', source: { label: 'PC Gamer', url: 'https://www.pcgamer.com/valve-warns-counter-strike-2-players-use-amds-anti-lag-feature-get-banned/', date: 'October 13, 2023' } },
      { text: 'AMD Anti-Lag 2 is built into the game instead and turns on by default on supported Radeon cards. Counter-Strike 2 was the first game to support both NVIDIA Reflex and Anti-Lag 2.', source: { label: 'Tom\'s Hardware', url: 'https://www.tomshardware.com/pc-components/gpu-drivers/amd-introduces-radeon-anti-lag-2-with-full-integration-for-counter-strike-2-the-nvidia-reflex-alternative-shouldnt-trigger-cheating-bans-this-time', date: 'May 23, 2024' } },
    ],
  },
  // ==================== ADDED 30 SEPTEMBER 2026 ====================
  {
    id: 'gta-5',
    name: 'Grand Theft Auto V Enhanced',
    searchName: 'GTA 5',
    // Changed 27 Oct 2026 (was "Can You Run GTA 5? PC Requirements"). The
    // queries that click say "enhanced". Compare clicks from 27 Oct to 10 Nov.
    seoTitle: 'GTA 5 Enhanced PC Requirements: Can You Run It?',
    seoDescription: 'GTA 5 Enhanced needs 105 GB on an SSD, 8 GB of memory and a GTX 1630. See what GTX 1650 and Iris Xe owners say, and check your own PC free.',
    developer: 'Rockstar North',
    publisher: 'Rockstar Games',
    releaseDate: 'March 4, 2025 (Enhanced edition on PC)',
    genre: ['Action', 'Adventure', 'Open World'],
    rating: 0,
    price: 'Varies by edition',
    platforms: ['PC', 'PS5', 'Xbox Series X|S'],
    imageUrl: '/images/games/generic-game.png',
    description: 'Grand Theft Auto V Enhanced is the current generation PC version of GTA V and GTA Online, with the visual and loading upgrades from the PS5 and Xbox Series X|S release.',
    minimumRequirements: {
      os: 'Windows 10 (build 1909 or newer)',
      processor: 'Intel Core i7-4770 / AMD FX-9590',
      memory: '8 GB RAM',
      graphics: 'NVIDIA GeForce GTX 1630 4GB / AMD Radeon RX 6400 4GB',
      directX: 'Not listed',
      storage: '105 GB available space'
    },
    recommendedRequirements: {
      os: 'Windows 11',
      processor: 'Intel Core i5-9600K / AMD Ryzen 5 3600',
      memory: '16 GB RAM (dual channel)',
      graphics: 'NVIDIA GeForce RTX 3060 8GB / AMD Radeon RX 6600 XT 8GB',
      directX: 'Not listed',
      storage: '105 GB available space'
    },
    requirementsStatus: 'official',
    requirementsSource: { label: 'Rockstar Support: GTA V PC system requirements', url: 'https://support.rockstargames.com/articles/lMQXeP2Z1mN3g9oZiBZFR/grand-theft-auto-v-pc-system-requirements' },
    requirementsCheckedOn: CHECKED,
    quickAnswer: 'To run Grand Theft Auto V Enhanced at minimum settings you need an Intel Core i7-4770 or AMD FX-9590, 8 GB of memory, an NVIDIA GeForce GTX 1630 or AMD Radeon RX 6400 with 4 GB of video memory, and 105 GB of free space on an SSD. For comfortable frame rates Rockstar recommends an Intel Core i5-9600K or AMD Ryzen 5 3600, 16 GB of dual channel memory and an NVIDIA GeForce RTX 3060 or AMD Radeon RX 6600 XT.',
    requirementsNote: 'An SSD is required even at minimum, and Rockstar recommends a DirectStorage compatible drive. These are the requirements for the Enhanced edition. The older Legacy edition of GTA V on PC has lower requirements.',
    features: [
      'GTA V story mode and GTA Online',
      'Current generation visual upgrades',
      'Faster loading on SSDs'
    ],
    tags: ['Open World', 'Action', 'Crime', 'Multiplayer'],
    trending: true,
    popularity: 97,
    pcNotes: [
      { text: 'The Enhanced edition is a free upgrade for anyone who already owns GTA V on PC. The older version stays in the Rockstar launcher as GTA V Legacy, and it has lower requirements, so it is the fallback if your PC is below the Enhanced minimum.', source: { label: 'TechPowerUp', url: 'https://www.techpowerup.com/333659/rockstar-games-launches-free-upgrade-for-grand-theft-auto-v-on-pc', date: 'March 5, 2025' } },
      { text: 'Enhanced adds ray traced shadows, reflections, ambient occlusion and global illumination, plus NVIDIA DLSS and AMD FSR upscaling.', source: { label: 'TechPowerUp', url: 'https://www.techpowerup.com/333659/rockstar-games-launches-free-upgrade-for-grand-theft-auto-v-on-pc', date: 'March 5, 2025' } },
      { text: 'You can move your Story Mode and GTA Online progress across from the Legacy version.', source: { label: 'TechPowerUp', url: 'https://www.techpowerup.com/333659/rockstar-games-launches-free-upgrade-for-grand-theft-auto-v-on-pc', date: 'March 5, 2025' } },
    ],
  },
  {
    id: 'red-dead-redemption-2',
    name: 'Red Dead Redemption 2',
    developer: 'Rockstar Games',
    publisher: 'Rockstar Games',
    releaseDate: 'November 5, 2019 (PC)',
    genre: ['Action', 'Adventure', 'Open World'],
    rating: 0,
    price: '$59.99',
    platforms: ['PC', 'PS4', 'Xbox One'],
    imageUrl: '/images/games/generic-game.png',
    description: 'Red Dead Redemption 2 follows outlaw Arthur Morgan and the Van der Linde gang across a vast open world at the end of the American frontier era.',
    minimumRequirements: {
      os: 'Windows 10, 64 bit',
      processor: 'Intel Core i5-2500K / AMD FX-6300',
      memory: '8 GB RAM',
      graphics: 'NVIDIA GeForce GTX 770 2GB / AMD Radeon R9 280 3GB',
      directX: 'Not listed',
      storage: '150 GB available space'
    },
    recommendedRequirements: {
      os: 'Windows 10, 64 bit',
      processor: 'Intel Core i7-4770K / AMD Ryzen 5 1500X',
      memory: '12 GB RAM',
      graphics: 'NVIDIA GeForce GTX 1060 6GB / AMD Radeon RX 480 4GB',
      directX: 'Not listed',
      storage: '150 GB available space'
    },
    requirementsStatus: 'official',
    requirementsSource: { label: 'Red Dead Redemption 2 on Steam', url: 'https://store.steampowered.com/app/1174180/' },
    requirementsCheckedOn: CHECKED,
    requirementsNote: 'A broadband internet connection is listed at both tiers. The same figures appear on Rockstar’s own support site.',
    features: [
      'Story mode and Red Dead Online',
      'Large open world',
      'Detailed simulation of camp life and wildlife'
    ],
    tags: ['Open World', 'Western', 'Action', 'Story Rich'],
    trending: false,
    popularity: 89,
    pcNotes: [
      { text: 'Rockstar added NVIDIA DLSS in July 2021. NVIDIA says it raises frame rates by up to 45% at 4K.', source: { label: 'NVIDIA', url: 'https://www.nvidia.com/en-us/geforce/news/red-dead-redemption-2-nvidia-dlss-upgrade-out-now/', date: 'July 13, 2021' } },
      { text: 'Title Update 1.31 added AMD FSR 2.0 and NVIDIA Reflex. Reflex only cuts lag when you play with a controller, not with mouse and keyboard.', source: { label: 'Rockstar Support: Title Update 1.31 notes', url: 'https://support.rockstargames.com/articles/rUl4IN127UGX3yFC9UGLy/red-dead-redemption-2-title-update-1-31-notes-ps4-xbox-one-pc', date: 'September 6, 2022' } },
    ],
  },
  {
    id: 'valorant',
    name: 'Valorant',
    developer: 'Riot Games',
    publisher: 'Riot Games',
    releaseDate: 'June 2, 2020',
    genre: ['FPS', 'Competitive', 'Tactical'],
    rating: 0,
    price: 'Free to Play',
    platforms: ['PC', 'PS5', 'Xbox Series X|S'],
    imageUrl: '/images/games/generic-game.png',
    description: 'Valorant is Riot Games’ free to play 5 versus 5 tactical shooter, mixing precise gunplay with character abilities.',
    minimumRequirements: {
      os: 'Windows 10 (build 19041 or newer) or Windows 11, 64 bit',
      processor: 'Intel Core i3-540 / AMD Athlon 200GE',
      memory: '4 GB RAM',
      graphics: 'Intel HD 4000 / AMD Radeon R5 220 (1 GB VRAM if dedicated)',
      directX: 'Version 11',
      storage: 'Not listed by Riot'
    },
    recommendedRequirements: {
      os: 'Windows 10 (build 19041 or newer) or Windows 11, 64 bit',
      processor: 'Intel Core i3-4150 / AMD Ryzen 3 1200',
      memory: 'Not listed separately (4 GB minimum)',
      graphics: 'NVIDIA GeForce GT 730 / AMD Radeon R7 240',
      directX: 'Version 11',
      storage: 'Not listed by Riot'
    },
    requirementsStatus: 'official',
    requirementsSource: { label: 'Riot Games Support: Valorant PC specs', url: 'https://support.riotgames.com/en-us/valorant/support-tools/minimum-recommended-pc-specs' },
    requirementsCheckedOn: 'December 31, 2026',
    requirementsNote: 'Riot rates the minimum spec at 30 fps and the recommended spec at 60 fps. For 144 fps it lists an Intel Core i5-9400F or AMD Ryzen 5 2600X with an NVIDIA GeForce GTX 1050 Ti, AMD Radeon R7 370 or Intel Arc A310. The processor must support SSE 4.2 or AVX, and on Windows 11 the Vanguard anti cheat needs TPM 2.0 and UEFI Secure Boot. Windows 10 players ranked Ascendant or higher need both too, except in Korea. Virtual machines and cloud gaming are not supported.',
    quickAnswer: 'Valorant runs on very modest hardware. For 30 fps Riot asks for an Intel Core i3-540 or AMD Athlon 200GE, 4 GB of memory and Intel HD 4000 or AMD Radeon R5 220 graphics. For 60 fps it recommends an Intel Core i3-4150 or AMD Ryzen 3 1200 with an NVIDIA GeForce GT 730 or AMD Radeon R7 240. For 144 fps it suggests an Intel Core i5-9400F or AMD Ryzen 5 2600X with a GTX 1050 Ti class card.',
    features: [
      '5 versus 5 tactical rounds',
      'Agents with unique abilities',
      'Ranked competitive mode'
    ],
    tags: ['FPS', 'Competitive', 'Esports', 'Free to Play', 'Tactical'],
    trending: true,
    popularity: 94,
    pcNotes: [
      { text: 'Patch 11.02 moved Valorant from Unreal Engine 4.27 to Unreal Engine 5.3. Riot said the change brings small performance gains and cuts the install to about half its old size on disk.', source: { label: 'Riot Games: Patch Notes 11.02', url: 'https://playvalorant.com/en-us/news/game-updates/valorant-patch-notes-11-02/', date: 'July 29, 2025' } },
    ],
  },
  {
    id: 'fortnite',
    name: 'Fortnite',
    developer: 'Epic Games',
    publisher: 'Epic Games',
    releaseDate: 'July 25, 2017',
    genre: ['Battle Royale', 'Shooter', 'Multiplayer'],
    rating: 0,
    price: 'Free to Play',
    platforms: ['PC', 'Linux (beta)', 'PS5', 'PS4', 'Xbox Series X|S', 'Xbox One', 'Switch', 'Switch 2', 'Mobile'],
    imageUrl: '/images/games/generic-game.png',
    description: 'Fortnite is Epic Games’ free to play battle royale, with building, creative modes and a large library of player made islands.',
    minimumRequirements: {
      os: 'Windows 10 version 22H2, 64 bit',
      processor: 'Intel Core i3-3225 3.3 GHz',
      memory: '8 GB RAM',
      graphics: 'Intel HD 4000 / AMD Radeon Vega 8',
      directX: 'Not listed',
      storage: 'Not listed by Epic'
    },
    recommendedRequirements: {
      os: 'Windows 10/11, 64 bit',
      processor: 'Intel Core i5-7300U 3.5 GHz / AMD Ryzen 3 3300U',
      memory: '16 GB RAM or more',
      graphics: 'NVIDIA GeForce GTX 960 / AMD Radeon R9 280 (2 GB VRAM, DirectX 11)',
      directX: 'Version 11',
      storage: 'NVMe SSD'
    },
    requirementsStatus: 'official',
    requirementsSource: { label: 'Epic Games Support: Fortnite system requirements', url: 'https://www.epicgames.com/help/fortnite-c5719335176219/technical-support-c5719372265755/what-are-the-system-requirements-for-fortnite-on-pc-and-mac-a5720377103003' },
    requirementsCheckedOn: 'December 30, 2026',
    requirementsNote: 'Epic does not state an install size for Fortnite on PC. It recommends an NVMe SSD.',
    quickAnswer: 'Fortnite runs on almost any modern PC. The minimum is an Intel Core i3-3225, 8 GB of memory and Intel HD 4000 or AMD Radeon Vega 8 graphics on 64 bit Windows 10. For smoother play Epic recommends an Intel Core i5-7300U or AMD Ryzen 3 3300U, 16 GB of memory, an NVIDIA GeForce GTX 960 or AMD Radeon R9 280 with 2 GB of video memory, and an NVMe SSD.',
    features: [
      'Battle royale with building',
      'Zero Build modes',
      'Creative islands made by players'
    ],
    tags: ['Battle Royale', 'Shooter', 'Free to Play', 'Multiplayer'],
    trending: true,
    popularity: 96,
    pcNotes: [
      { text: 'Fortnite has been in beta on Linux since early December 2026. Epic says it tested Bazzite, CachyOS, Fedora, Omarchy and Ubuntu, and Secure Boot has to be on. Tournaments are not supported there yet.', source: { label: 'GamingOnLinux', url: 'https://www.gamingonlinux.com/2026/12/fortnite-arrives-on-linux-in-beta-but-not-for-steamos-yet/', date: 'December 2, 2026' } },
      { text: 'It does not run on Steam Deck or Steam Machine yet. Epic says those devices do not support the Secure Boot features its new anti cheat needs.', source: { label: 'GamingOnLinux', url: 'https://www.gamingonlinux.com/2026/12/fortnite-arrives-on-linux-in-beta-but-not-for-steamos-yet/', date: 'December 2, 2026' } },
      { text: 'Fortnite has an opt in Performance Mode for PCs that meet the minimum specs. It lowers visual quality to cut memory use and lighten the load on the processor and graphics card.', source: { label: 'Fortnite news', url: 'https://www.fortnite.com/news/fortnite-performance-mode-boosts-pc-fps', date: 'April 30, 2021' } },
      { text: 'Switch it on in the game\'s settings menu, then restart Fortnite for it to take effect.', source: { label: 'Fortnite news', url: 'https://www.fortnite.com/news/fortnite-performance-mode-boosts-pc-fps', date: 'April 30, 2021' } },
      { text: 'In Epic\'s own examples, two laptops went from 24 to 61 fps and from 18 to 45 fps. Treat those as examples, not a promise for your PC.', source: { label: 'Fortnite news', url: 'https://www.fortnite.com/news/fortnite-performance-mode-boosts-pc-fps', date: 'April 30, 2021' } },
    ],
  },
  {
    id: 'marvel-rivals',
    name: 'Marvel Rivals',
    developer: 'NetEase Games',
    publisher: 'NetEase Games',
    releaseDate: 'December 6, 2024',
    genre: ['Hero Shooter', 'Multiplayer', 'Action'],
    rating: 0,
    price: 'Free to Play',
    platforms: ['PC', 'PS5', 'PS4', 'Xbox Series X|S'],
    imageUrl: '/images/games/generic-game.png',
    description: 'Marvel Rivals is a free to play 6 versus 6 team shooter where you play as Marvel heroes and villains on destructible maps.',
    minimumRequirements: {
      os: 'Windows 10, 64 bit (1909 or newer)',
      processor: 'Intel Core i5-6600K / AMD Ryzen 5 1600X',
      memory: '16 GB RAM',
      graphics: 'NVIDIA GeForce GTX 1060 / AMD Radeon RX 580 / Intel Arc A380',
      directX: 'Version 12',
      storage: '70 GB available space'
    },
    recommendedRequirements: {
      os: 'Windows 10, 64 bit (1909 or newer)',
      processor: 'Intel Core i5-10400 / AMD Ryzen 5 5600X',
      memory: '16 GB RAM',
      graphics: 'NVIDIA GeForce RTX 2060 Super / AMD Radeon RX 5700 XT / Intel Arc A750',
      directX: 'Version 12',
      storage: '70 GB available space'
    },
    requirementsStatus: 'official',
    requirementsSource: { label: 'Marvel Rivals on Steam', url: 'https://store.steampowered.com/app/2767030/' },
    requirementsCheckedOn: 'January 1, 2027',
    requirementsNote: 'NetEase recommends installing the game on an SSD. A broadband internet connection is required.',
    features: [
      '6 versus 6 team battles',
      'Destructible environments',
      'Team up abilities between heroes'
    ],
    tags: ['Hero Shooter', 'Free to Play', 'Multiplayer', 'Competitive'],
    trending: true,
    popularity: 90,
    pcNotes: [
      { text: 'Marvel Rivals is officially Windows only on PC. Around New Year 2025 its anti cheat wrongly banned players running it through compatibility layers on Steam Deck, Linux and Mac, some until the year 2124. NetEase reversed the bans and apologised.', source: { label: 'AppleInsider', url: 'https://appleinsider.com/articles/25/01/04/netease-reverses-bans-on-macos-linux-players-of-marvel-rivals', date: 'January 4, 2025' } },
    ],
  },
  {
    id: 'apex-legends',
    name: 'Apex Legends',
    developer: 'Respawn Entertainment',
    publisher: 'Electronic Arts',
    releaseDate: 'February 4, 2019',
    genre: ['Battle Royale', 'FPS', 'Multiplayer'],
    rating: 0,
    price: 'Free to Play',
    platforms: ['PC', 'PS5', 'PS4', 'Xbox Series X|S', 'Xbox One', 'Switch 2'],
    imageUrl: '/images/games/generic-game.png',
    description: 'Apex Legends is a free to play battle royale shooter from Respawn Entertainment, built around squads of Legends with distinct abilities.',
    minimumRequirements: {
      os: 'Windows 10, 64 bit',
      processor: 'Intel Core i3-6300 / AMD FX-4350',
      memory: '6 GB RAM',
      graphics: 'NVIDIA GeForce GTX 950 / AMD Radeon HD 7790 2GB',
      directX: 'Version 12',
      storage: '75 GB available space'
    },
    recommendedRequirements: {
      os: 'Windows 10, 64 bit',
      processor: 'AMD Ryzen 5 / equivalent',
      memory: '8 GB RAM',
      graphics: 'NVIDIA GeForce GTX 970 / AMD Radeon R9 290',
      directX: 'Version 12',
      storage: '75 GB available space'
    },
    requirementsStatus: 'official',
    requirementsSource: { label: 'Apex Legends on Steam', url: 'https://store.steampowered.com/app/1172470/' },
    requirementsCheckedOn: 'January 1, 2027',
    requirementsNote: 'Each additional language pack adds roughly 3.8 GB. A broadband internet connection is required. Steam says the game uses EA\'s kernel level Javelin anti cheat, which you have to remove yourself after uninstalling the game.',
    features: [
      'Squad based battle royale',
      'Legends with unique abilities',
      'Ranked and casual modes'
    ],
    tags: ['Battle Royale', 'FPS', 'Free to Play', 'Multiplayer'],
    trending: false,
    popularity: 87,
    pcNotes: [
      { text: 'Apex Legends does not run on Steam Deck or Linux. EA blocked Linux in October 2024, saying it could not tell a real Steam Deck from cheat software pretending to be one, and the game is now rated Unsupported on Deck.', source: { label: 'PC Gamer', url: 'https://pcgamer.com/games/battle-royale/apex-legends-ditches-steam-deck-support-ea-says-linux-is-a-path-for-a-variety-of-impactful-exploits-and-cheats', date: 'October 31, 2024' } },
      { text: 'EA says you can still play it on a Steam Deck if you install Windows on the device.', source: { label: 'EA Forums', url: 'https://forums.ea.com/blog/apex-legends-game-info-hub-en/dev-team-update-linux--anti-cheat/9468053', date: 'checked January 1, 2027' } },
    ],
  },
  {
    id: 'monster-hunter-wilds',
    name: 'Monster Hunter Wilds',
    developer: 'Capcom',
    publisher: 'Capcom',
    releaseDate: 'February 28, 2025',
    genre: ['Action RPG', 'Hunting', 'Cooperative'],
    rating: 0,
    price: '$39.99',
    platforms: ['PC', 'PS5', 'Xbox Series X|S', 'Switch 2'],
    imageUrl: '/images/games/generic-game.png',
    description: 'Monster Hunter Wilds is Capcom’s open world hunting action RPG. You track and fight large monsters alone or with up to three other hunters.',
    minimumRequirements: {
      os: 'Windows 10/11, 64 bit',
      processor: 'Intel Core i5-10400 / Intel Core i3-12100 / AMD Ryzen 5 3600',
      memory: '16 GB RAM',
      graphics: 'NVIDIA GeForce GTX 1660 6GB / AMD Radeon RX 5500 XT 8GB',
      directX: 'Version 12',
      storage: '75 GB available space'
    },
    recommendedRequirements: {
      os: 'Windows 10/11, 64 bit',
      processor: 'Intel Core i5-10400 / Intel Core i3-12100 / AMD Ryzen 5 3600',
      memory: '16 GB RAM',
      graphics: 'NVIDIA GeForce RTX 2060 Super 8GB / AMD Radeon RX 6600 8GB',
      directX: 'Version 12',
      storage: '75 GB available space'
    },
    requirementsStatus: 'official',
    requirementsSource: { label: 'Monster Hunter Wilds on Steam', url: 'https://store.steampowered.com/app/2246340/' },
    requirementsCheckedOn: 'January 1, 2027',
    requirementsNote: 'An SSD is required. Capcom rates the minimum spec at 1080p upscaled from 720p at 30 fps on the Lowest preset, and the recommended spec at 1080p and 60 fps on Medium with frame generation turned on.',
    features: [
      'Open world hunting grounds',
      'Cooperative hunts for up to four players',
      'Fourteen weapon types'
    ],
    tags: ['Action RPG', 'Cooperative', 'Hunting', 'Multiplayer'],
    trending: true,
    popularity: 86,
    pcNotes: [
      { text: 'Capcom released a free Monster Hunter Wilds Benchmark on Steam before launch. It is a 29 GB download, runs for about six minutes and lets you check your PC before buying.', source: { label: 'TechPowerUp', url: 'https://techpowerup.com/332188/capcom-releases-monster-hunter-wilds-pc-performance-benchmark-tool', date: 'February 6, 2025' } },
      { text: 'After a PC performance patch on January 27, 2026, players reported smoother frame rates and better stability.', source: { label: 'Windows Central', url: 'https://www.windowscentral.com/gaming/pc-gaming/monster-hunter-wilds-pc-performance-patch-is-a-resounding-success', date: 'January 29, 2026' } },
      { text: 'Valve rates the game Steam Deck Verified, its top rating for the handheld.', source: { label: 'Monster Hunter Wilds on Steam', url: 'https://store.steampowered.com/app/2246340/', date: 'checked January 1, 2027' } },
    ],
  },
  {
    id: 'black-myth-wukong',
    name: 'Black Myth: Wukong',
    developer: 'Game Science',
    publisher: 'Game Science',
    releaseDate: 'August 20, 2024',
    genre: ['Action RPG', 'Adventure', 'Mythology'],
    rating: 0,
    price: '$59.99',
    platforms: ['PC', 'PS5', 'Xbox Series X|S'],
    imageUrl: '/images/games/generic-game.png',
    description: 'Black Myth: Wukong is an action RPG based on the Chinese classic Journey to the West, where you play as the Destined One.',
    minimumRequirements: {
      os: 'Windows 10, 64 bit',
      processor: 'Intel Core i5-8400 / AMD Ryzen 5 1600',
      memory: '16 GB RAM',
      graphics: 'NVIDIA GeForce GTX 1060 6GB / AMD Radeon RX 580 8GB',
      directX: 'Version 11',
      storage: '130 GB available space'
    },
    recommendedRequirements: {
      os: 'Windows 10, 64 bit',
      processor: 'Intel Core i7-9700 / AMD Ryzen 5 5500',
      memory: '16 GB RAM',
      graphics: 'NVIDIA GeForce RTX 2060 / AMD Radeon RX 5700 XT / Intel Arc A750',
      directX: 'Version 12',
      storage: '130 GB available space'
    },
    requirementsStatus: 'official',
    requirementsSource: { label: 'Black Myth: Wukong on Steam', url: 'https://store.steampowered.com/app/2358720/' },
    requirementsCheckedOn: 'January 1, 2027',
    requirementsNote: 'At minimum a hard drive is supported and an SSD is recommended. At the recommended tier an SSD is required. Game Science tested both specs with DLSS, FSR or XeSS upscaling turned on.',
    features: [
      'Boss focused combat',
      'Transformations and spells',
      'Based on Journey to the West'
    ],
    tags: ['Action RPG', 'Soulslike', 'Mythology', 'Story Rich'],
    trending: false,
    popularity: 84,
    pcNotes: [
      { text: 'Game Science released a free Black Myth: Wukong Benchmark Tool on Steam eight days before launch. It is separate from the game and not playable, but it renders a real in game scene, so you can test your PC before buying.', source: { label: 'Steam: Black Myth: Wukong Benchmark Tool', url: 'https://store.steampowered.com/app/3132990/Black_Myth_Wukong_Benchmark_Tool/', date: 'August 12, 2024' } },
      { text: 'The PC version has full ray tracing (path tracing) and supports NVIDIA DLSS 3 with frame generation, as well as AMD FSR, Intel XeSS and Unreal Engine TSR for upscaling.', source: { label: 'NVIDIA', url: 'https://www.nvidia.com/en-us/geforce/news/black-myth-wukong-full-ray-tracing-dlss-3/', date: 'August 20, 2024' } },
    ],
  },
  {
    id: 'hollow-knight-silksong',
    name: 'Hollow Knight: Silksong',
    developer: 'Team Cherry',
    publisher: 'Team Cherry',
    releaseDate: 'September 4, 2025',
    genre: ['Metroidvania', 'Action', 'Indie'],
    rating: 0,
    price: '$19.99',
    platforms: ['PC', 'Mac', 'Linux', 'Switch', 'Switch 2', 'PS5', 'PS4', 'Xbox Series X|S', 'Xbox One'],
    imageUrl: '/images/games/generic-game.png',
    description: 'Hollow Knight: Silksong is the sequel to Hollow Knight. You play as Hornet, climbing through a new kingdom of silk and song.',
    minimumRequirements: {
      os: 'Windows 10 version 21H1 or newer',
      processor: 'Intel Core i3-3240 / AMD FX-4300',
      memory: '4 GB RAM',
      graphics: 'NVIDIA GeForce GTX 560 Ti 1GB / AMD Radeon HD 7750 1GB',
      directX: 'Version 10',
      storage: '8 GB available space'
    },
    recommendedRequirements: {
      os: 'Windows 10 version 21H1 or newer',
      processor: 'Intel Core i5-3470',
      memory: '8 GB RAM',
      graphics: 'NVIDIA GeForce GTX 1050 2GB / AMD Radeon R9 380 2GB',
      directX: 'Version 10',
      storage: '8 GB available space'
    },
    requirementsStatus: 'official',
    requirementsSource: { label: 'Hollow Knight: Silksong on Steam', url: 'https://store.steampowered.com/app/1030300/' },
    requirementsCheckedOn: 'January 1, 2027',
    requirementsNote: 'On Mac, Steam asks for macOS Big Sur 11 or later, an Intel Core i3 and 4 GB of memory at minimum, or an Intel Core i5 or Apple M1 and 8 GB recommended. On Linux it lists Ubuntu 22.04 or 24.04 with the same parts as on Windows. The game needs 8 GB of space on every system.',
    features: [
      'Hand drawn 2D world',
      'Fast, acrobatic combat',
      'Large interconnected map'
    ],
    tags: ['Metroidvania', 'Indie', 'Platformer', 'Difficult'],
    trending: true,
    popularity: 83,
    pcNotes: [
      { text: 'Silksong is Steam Deck Verified, and Valve tested the native Linux version rather than running it through Proton.', source: { label: 'GamingOnLinux', url: 'https://www.gamingonlinux.com/2025/08/hollow-knight-silksong-is-now-steam-deck-verified', date: 'August 22, 2025' } },
    ],
  },
  {
    id: 'borderlands-4',
    name: 'Borderlands 4',
    developer: 'Gearbox Software',
    publisher: '2K',
    releaseDate: 'September 12, 2025',
    genre: ['Looter Shooter', 'Action RPG', 'Cooperative'],
    rating: 0,
    price: '$69.99',
    platforms: ['PC', 'PS5', 'Xbox Series X|S'],
    imageUrl: '/images/games/generic-game.png',
    description: 'Borderlands 4 is the next looter shooter from Gearbox Software, set on the new planet Kairos, with solo or cooperative play.',
    minimumRequirements: {
      os: 'Windows 10/11, 64 bit',
      processor: 'Intel Core i7-9700 / AMD Ryzen 7 2700X',
      memory: '16 GB RAM',
      graphics: 'NVIDIA GeForce RTX 2070 / AMD Radeon RX 5700 XT / Intel Arc A580',
      directX: 'Not listed',
      storage: '100 GB available space'
    },
    recommendedRequirements: {
      os: 'Windows 10/11, 64 bit',
      processor: 'Intel Core i7-12700 / AMD Ryzen 7 5800X',
      memory: '32 GB RAM',
      graphics: 'NVIDIA GeForce RTX 3080 / AMD Radeon RX 6800 XT / Intel Arc B580',
      directX: 'Not listed',
      storage: '100 GB available space'
    },
    requirementsStatus: 'official',
    requirementsSource: { label: 'Borderlands 4 on Steam', url: 'https://store.steampowered.com/app/1285190/' },
    requirementsCheckedOn: CHECKED,
    requirementsNote: 'At minimum Gearbox requires 8 CPU cores and 8 GB of video memory. An SSD is required at both tiers.',
    features: [
      'Procedurally generated loot',
      'Four new Vault Hunters',
      'Online and split screen cooperative play'
    ],
    tags: ['Looter Shooter', 'Cooperative', 'FPS', 'RPG'],
    trending: true,
    popularity: 84,
    pcNotes: [
      { text: 'Borderlands 4 launched in September 2025 with widespread PC performance complaints and a Mixed Steam rating. Six months later Gearbox said it had made major improvements but still had more to do, so check recent patch notes before judging it on old reviews.', source: { label: 'GamesRadar+', url: 'https://www.gamesradar.com/games/borderlands/6-months-after-borderlands-4-launch-gearbox-admits-we-have-more-to-do-to-fix-ongoing-pc-performance-issues-but-promises-were-in-it-for-the-long-haul/', date: 'March 25, 2026' } },
    ],
  },
  {
    id: 'elden-ring-nightreign',
    name: 'Elden Ring Nightreign',
    developer: 'FromSoftware',
    publisher: 'Bandai Namco',
    releaseDate: 'May 30, 2025',
    genre: ['Action RPG', 'Cooperative', 'Roguelike'],
    rating: 0,
    price: '$39.99',
    platforms: ['PC', 'PS5', 'PS4', 'Xbox Series X|S', 'Xbox One'],
    imageUrl: '/images/games/generic-game.png',
    description: 'Elden Ring Nightreign is a standalone cooperative spin off of Elden Ring, where teams of three survive a shrinking map and face a boss as each night falls.',
    minimumRequirements: {
      os: 'Windows 10',
      processor: 'Intel Core i5-10600 / AMD Ryzen 5 5500',
      memory: '12 GB RAM',
      graphics: 'NVIDIA GeForce GTX 1060 3GB / AMD Radeon RX 580 4GB',
      directX: 'Version 12',
      storage: '30 GB available space'
    },
    recommendedRequirements: {
      os: 'Windows 11',
      processor: 'Intel Core i5-11500 / AMD Ryzen 5 5600',
      memory: '16 GB RAM',
      graphics: 'NVIDIA GeForce GTX 1070 8GB / AMD Radeon RX Vega 56 8GB',
      directX: 'Version 12',
      storage: '30 GB available space'
    },
    requirementsStatus: 'official',
    requirementsSource: { label: 'Elden Ring Nightreign on Steam', url: 'https://store.steampowered.com/app/2622380/' },
    requirementsCheckedOn: CHECKED,
    features: [
      'Three player cooperative runs',
      'New playable characters',
      'Standalone, no Elden Ring purchase needed'
    ],
    tags: ['Soulslike', 'Cooperative', 'Roguelike', 'Action RPG'],
    trending: false,
    popularity: 82,
    pcNotes: [
      { text: 'Like Elden Ring, Nightreign is capped at 60 fps on PC, and its pre rendered cutscenes play at 30 fps. There is no option to swap the default anti aliasing for an upscaler such as FSR or DLAA.', source: { label: 'PC Gamer', url: 'https://www.pcgamer.com/hardware/elden-ring-nightreign-pc-performance-analysis-a-bare-bones-console-port-with-glitches-a-plenty', date: 'May 28, 2025' } },
      { text: 'In PC Gamer\'s testing, some Radeon cards (RX 6750 XT and RX 7900 XT) were stuck at 30 fps. Forcing vsync off in AMD\'s Adrenalin software removed that cap but caused heavy screen tearing.', source: { label: 'PC Gamer', url: 'https://www.pcgamer.com/hardware/elden-ring-nightreign-pc-performance-analysis-a-bare-bones-console-port-with-glitches-a-plenty', date: 'May 28, 2025' } },
    ],
  },
  // ==================== ADDED 23 OCTOBER 2026 ====================
  // Each entry below was copied from its source on 23 October 2026.
  {
    id: 'resident-evil-requiem',
    name: 'Resident Evil Requiem',
    seoTitle: 'Resident Evil Requiem PC Requirements: Windows 10, GTX 1650',
    seoDescription: 'Capcom asks for Windows 11 and a GTX 1660, yet 2,664 Steam reviews came from Windows 10 PCs and 139 from GTX 1650 owners. See the full specs.',
    developer: 'Capcom',
    publisher: 'Capcom',
    releaseDate: 'February 27, 2026',
    genre: ['Horror', 'Survival', 'Action'],
    rating: 0,
    price: '$69.99',
    platforms: ['PC', 'PS5', 'Xbox Series X|S', 'Switch 2'],
    imageUrl: '/images/games/generic-game.png',
    description: 'Resident Evil Requiem is the ninth main game in Capcom\'s survival horror series, built around FBI analyst Grace Ashcroft and a return to Raccoon City.',
    minimumRequirements: {
      os: 'Windows 11, 64 bit',
      processor: 'Intel Core i5-8500 / AMD Ryzen 5 3500',
      memory: '16 GB RAM',
      graphics: 'NVIDIA GeForce GTX 1660 6GB / AMD Radeon RX 5500 XT 8GB',
      directX: 'Version 12',
      storage: 'Not listed by Capcom'
    },
    recommendedRequirements: {
      os: 'Windows 11, 64 bit',
      processor: 'Intel Core i7-8700 / AMD Ryzen 5 5500',
      memory: '16 GB RAM',
      graphics: 'NVIDIA GeForce RTX 2060 Super 8GB / AMD Radeon RX 6600 8GB',
      directX: 'Version 12',
      storage: 'Not listed by Capcom'
    },
    requirementsStatus: 'official',
    requirementsSource: { label: 'Resident Evil Requiem on Steam', url: 'https://store.steampowered.com/app/3764200/' },
    requirementsCheckedOn: ADDED_ON,
    requirementsNote: 'Capcom says an SSD is required. Its minimum spec targets 1080p upscaled from 640p at 30 fps, and its recommended spec targets 1080p upscaled from 720p at 60 fps.',
    features: [
      'Survival horror in first or third person',
      'New lead character, Grace Ashcroft',
      'Return to Raccoon City'
    ],
    tags: ['Horror', 'Survival', 'Story Rich', 'Capcom'],
    trending: true,
    popularity: 90,
    pcNotes: [
      { text: 'Path tracing works only on NVIDIA RTX cards and has to be used with DLSS or DLAA. The game supports both DLSS and AMD FSR 4 with frame generation, but not Intel XeSS.', source: { label: 'Overclock3D', url: 'https://overclock3d.net/reviews/software/resident-evil-requiem-pc-tech-review/1', date: 'February 28, 2026' } },
      { text: 'It supports native ultrawide aspect ratios and HDR on PC.', source: { label: 'PCGamesN', url: 'https://www.pcgamesn.com/resident-evil-requiem/best-settings', date: 'checked December 11, 2026' } },
    ],
  },
  {
    id: 'crimson-desert',
    name: 'Crimson Desert',
    developer: 'Pearl Abyss',
    publisher: 'Pearl Abyss',
    releaseDate: 'March 19, 2026',
    genre: ['Action', 'Adventure', 'Open World'],
    rating: 0,
    price: '$69.99',
    platforms: ['PC', 'Mac', 'PS5', 'Xbox Series X|S'],
    imageUrl: '/images/games/generic-game.png',
    description: 'Crimson Desert is an open world action adventure from Pearl Abyss, the studio behind Black Desert. You play as Kliff, a mercenary fighting his way across the continent of Pywel.',
    minimumRequirements: {
      os: 'Windows 10, 64 bit',
      processor: 'Intel Core i5-8500 / AMD Ryzen 5 2600X',
      memory: '16 GB RAM',
      graphics: 'NVIDIA GeForce GTX 1060 / AMD Radeon RX 5500 XT',
      directX: 'Version 12',
      storage: '180 GB available space'
    },
    recommendedRequirements: {
      os: 'Windows 10, 64 bit',
      processor: 'Intel Core i5-11600K / AMD Ryzen 5 5600',
      memory: '16 GB RAM',
      graphics: 'NVIDIA GeForce RTX 2080 / AMD Radeon RX 6700 XT',
      directX: 'Version 12',
      storage: '180 GB available space'
    },
    requirementsStatus: 'official',
    requirementsSource: { label: 'Crimson Desert on Steam', url: 'https://store.steampowered.com/app/3321460/' },
    requirementsCheckedOn: 'January 1, 2027',
    requirementsNote: 'An SSD is required at both tiers. The storage figure has grown: Steam listed 150 GB in October 2026 and lists 180 GB now. On Mac, Steam asks for macOS 15.0 or later, 16 GB of memory and an Apple M2 Pro, M3 or M4 at minimum, or an M3 Pro, M4 Pro or M5 recommended.',
    features: [
      'Large open world with mounted combat',
      'Single player story',
      'Built on Pearl Abyss\'s own BlackSpace Engine'
    ],
    tags: ['Open World', 'Action', 'Adventure', 'Fantasy'],
    trending: true,
    popularity: 88,
    pcNotes: [
      { text: 'Crimson Desert runs on Pearl Abyss\'s own BlackSpace Engine and launched on Mac alongside PC and consoles. On Mac a "For this Mac" preset picks the settings and resolution for your hardware.', source: { label: 'Worthplaying', url: 'https://worthplaying.com/article/2026/3/10/news/149265-crimson-desert-reveals-pc-system-requirements-and-console-performance-specifications', date: 'March 10, 2026' } },
      { text: 'In DSOGaming\'s review testing it ran smoothly on PC with no major stuttering, and turning on ray tracing cost only 3 to 4 fps.', source: { label: 'DSOGaming PC performance analysis', url: 'https://www.dsogaming.com/?p=193525', date: 'March 2026' } },
    ],
  },
  {
    id: 'kingdom-come-deliverance-2',
    name: 'Kingdom Come: Deliverance II',
    searchName: 'Kingdom Come Deliverance 2',
    developer: 'Warhorse Studios',
    publisher: 'Deep Silver',
    releaseDate: 'February 4, 2025',
    genre: ['RPG', 'Open World', 'Medieval'],
    rating: 0,
    price: '$59.99',
    platforms: ['PC', 'PS5', 'Xbox Series X|S'],
    imageUrl: '/images/games/generic-game.png',
    description: 'Kingdom Come: Deliverance II is a story driven medieval RPG from Warhorse Studios. It continues Henry\'s story in 15th century Bohemia, with realistic combat and no magic.',
    minimumRequirements: {
      os: 'Windows 10 or newer, 64 bit',
      processor: 'Intel Core i5-8400 / AMD Ryzen 5 2600',
      memory: '16 GB RAM',
      graphics: 'NVIDIA GeForce GTX 1060 6GB / AMD Radeon RX 580',
      directX: 'Not listed',
      storage: '100 GB available space'
    },
    recommendedRequirements: {
      os: 'Windows 10 or newer, 64 bit',
      processor: 'Intel Core i7-13700K / AMD Ryzen 7 7800X3D',
      memory: '32 GB RAM',
      graphics: 'NVIDIA GeForce RTX 4070 / AMD Radeon RX 7800 XT',
      directX: 'Not listed',
      storage: '100 GB available space'
    },
    requirementsStatus: 'official',
    requirementsSource: { label: 'Kingdom Come: Deliverance II on Steam', url: 'https://store.steampowered.com/app/1771300/' },
    requirementsCheckedOn: ADDED_ON,
    requirementsNote: 'An SSD is required at both tiers. The recommended spec is unusually high, with 32 GB of memory and a high end processor.',
    features: [
      'Historical open world RPG',
      'First person melee combat',
      'Choices that change the story'
    ],
    tags: ['RPG', 'Open World', 'Medieval', 'Story Rich'],
    trending: false,
    popularity: 87,
    pcNotes: [
      { text: 'Warhorse built the game on a heavily modified version of CryEngine, and it is a big step up in optimization and performance over the first game.', source: { label: 'GamingBolt', url: 'https://gamingbolt.com/kingdom-come-deliverance-2-tech-analysis-ps5-vs-pc-comparison-graphics-overview-and-more', date: 'February 5, 2025' } },
      { text: 'On Steam Deck the game defaults to the Low preset at 800p with no upscaling.', source: { label: 'overkill.wtf', url: 'https://overkill.wtf/kingdom-come-deliverance-2-best-settings-steam-deck', date: 'February 3, 2025' } },
    ],
  },
  {
    id: 'assassins-creed-shadows',
    name: 'Assassin\'s Creed Shadows',
    developer: 'Ubisoft Quebec',
    publisher: 'Ubisoft',
    releaseDate: 'March 20, 2025',
    genre: ['Action RPG', 'Open World', 'Stealth'],
    rating: 0,
    price: '$69.99',
    platforms: ['PC', 'Mac', 'PS5', 'Xbox Series X|S', 'Switch 2'],
    imageUrl: '/images/games/generic-game.png',
    description: 'Assassin\'s Creed Shadows is set in feudal Japan and lets you switch between two leads, the shinobi Naoe and the samurai Yasuke.',
    minimumRequirements: {
      os: 'Windows 10/11, 64 bit',
      processor: 'Intel Core i7-8700K / AMD Ryzen 5 3600',
      memory: '16 GB RAM',
      graphics: 'NVIDIA GeForce GTX 1650 4GB / AMD Radeon RX 5500 XT 8GB / Intel Arc A380 6GB',
      directX: 'Version 12',
      storage: '115 GB available space'
    },
    recommendedRequirements: {
      os: 'Windows 10/11, 64 bit',
      processor: 'Intel Core i5-11600K / AMD Ryzen 5 5600X',
      memory: '16 GB RAM',
      graphics: 'NVIDIA GeForce RTX 3060 Ti 8GB / AMD Radeon RX 6700 XT 12GB / Intel Arc B580 12GB',
      directX: 'Version 12',
      storage: '115 GB available space'
    },
    requirementsStatus: 'official',
    requirementsSource: { label: 'Assassin\'s Creed Shadows on Steam', url: 'https://store.steampowered.com/app/3159330/' },
    requirementsCheckedOn: ADDED_ON,
    requirementsNote: 'The game must be installed on an SSD. Intel Arc cards need Resizable BAR turned on.',
    features: [
      'Two playable leads with different styles',
      'Open world feudal Japan',
      'Seasons and weather that change the map'
    ],
    tags: ['Open World', 'Stealth', 'Action RPG', 'Historical'],
    trending: false,
    popularity: 86,
    pcNotes: [
      { text: 'Assassin\'s Creed Shadows was Steam Deck Verified at launch, although Ubisoft had said a month earlier that the Deck did not meet its minimum hardware requirements.', source: { label: 'TechPowerUp', url: 'https://www.techpowerup.com/334131/assassins-creed-shadows-gets-steam-deck-verified-rating-ahead-of-launch-graphics-settings-locked-until-later-update', date: 'March 14, 2025' } },
      { text: 'It supports DLSS 3.7, FSR 3.1 and XeSS 2 for both upscaling and frame generation, and you can mix them, for example upscaling with one and generating frames with another.', source: { label: 'Ubisoft: Assassin\'s Creed Shadows tech Q&A', url: 'https://www.ubisoft.com/en-gb/game/assassins-creed/news/4XbPPtFyQEtIMWrA9xVDmZ/assassins-creed-shadows-tech-qa', date: 'March 12, 2025' } },
    ],
  },
  {
    id: 'call-of-duty-black-ops-7',
    name: 'Call of Duty: Black Ops 7',
    searchName: 'Black Ops 7',
    developer: 'Treyarch and Raven Software',
    publisher: 'Activision',
    releaseDate: 'November 14, 2025',
    genre: ['FPS', 'Military', 'Multiplayer'],
    rating: 0,
    price: '$69.99',
    platforms: ['PC', 'PS5', 'PS4', 'Xbox Series X|S', 'Xbox One'],
    imageUrl: '/images/games/generic-game.png',
    description: 'Call of Duty: Black Ops 7 is the 2025 Call of Duty from Treyarch and Raven Software, with a cooperative campaign, multiplayer and Zombies.',
    minimumRequirements: {
      os: 'Windows 10, 64 bit (latest update)',
      processor: 'Intel Core i5-6600 / AMD Ryzen 5 1400',
      memory: '8 GB RAM',
      graphics: 'NVIDIA GeForce GTX 970 / GTX 1060 / AMD Radeon RX 470 / Intel Arc A580',
      directX: 'Not listed',
      storage: 'Not listed by Activision'
    },
    recommendedRequirements: {
      os: 'Windows 11, 64 bit (latest update)',
      processor: 'Intel Core i7-6700K / AMD Ryzen 5 1600X',
      memory: '12 GB RAM',
      graphics: 'NVIDIA GeForce RTX 3060 / AMD Radeon RX 6600 XT / Intel Arc B580',
      directX: 'Not listed',
      storage: 'Not listed by Activision'
    },
    requirementsStatus: 'official',
    requirementsSource: { label: 'Black Ops 7 PC page on callofduty.com', url: 'https://www.callofduty.com/blackops7/pc' },
    requirementsCheckedOn: ADDED_ON,
    requirementsNote: 'An SSD is required. Activision asks for 3 GB of video memory at minimum and 8 GB for the recommended spec. TPM 2.0 and Secure Boot must be turned on, the processor must support AVX, and Intel Arc cards need Resizable BAR.',
    features: [
      'Campaign playable solo or in cooperative',
      'Multiplayer and Zombies',
      'Recommended spec targets 60 fps on high settings'
    ],
    tags: ['FPS', 'Multiplayer', 'Zombies', 'Military'],
    trending: true,
    popularity: 91,
    pcNotes: [
      { text: 'Black Ops 7 does not run on Steam Deck or Linux. Its Ricochet anti cheat is listed as broken under Proton, like the other recent Call of Duty games.', source: { label: 'GamingOnLinux anti cheat list', url: 'https://www.gamingonlinux.com/anticheat/vendor/ricochet-anti-cheat/', date: 'August 7, 2025' } },
    ],
  },
  // ==================== ADDED 28 OCTOBER 2026 ====================
  // Each entry below was copied from its source on 28 October 2026.
  {
    id: 'phantom-blade-zero',
    name: 'Phantom Blade Zero',
    seoTitle: 'Phantom Blade Zero System Requirements: Can You Run It?',
    developer: 'S-GAME',
    publisher: 'S-GAME',
    releaseDate: 'October 29, 2026',
    genre: ['Action RPG', 'Action', 'Martial Arts'],
    rating: 0,
    price: '$59.99',
    platforms: ['PC', 'PS5'],
    imageUrl: '/images/games/generic-game.png',
    description: 'Phantom Blade Zero is a wuxia action RPG from S-GAME built on Unreal Engine 5. You play as Soul, a warrior with only sixty six days left to live.',
    minimumRequirements: {
      os: 'Windows 10/11, 64 bit',
      processor: 'Intel Core i7-8700K / AMD Ryzen 5 3600',
      memory: '16 GB RAM',
      graphics: 'NVIDIA GeForce GTX 1660 6GB / AMD Radeon RX 5500 XT 8GB',
      directX: 'Version 12',
      storage: '145 GB available space'
    },
    recommendedRequirements: {
      os: 'Windows 10/11, 64 bit',
      processor: 'Intel Core i5-10600K / AMD Ryzen 5 5600X',
      memory: '16 GB RAM',
      graphics: 'NVIDIA GeForce RTX 3060 Ti 8GB / AMD Radeon RX 6700 XT 12GB',
      directX: 'Version 12',
      storage: '145 GB available space'
    },
    requirementsStatus: 'official',
    requirementsSource: { label: 'Phantom Blade Zero on Steam', url: 'https://store.steampowered.com/app/4115450/' },
    requirementsCheckedOn: 'January 1, 2027',
    requirementsNote: 'S-GAME says the minimum spec targets 1080p at 30 fps and the recommended spec 1440p at 60 fps, both with upscaling turned on. An SSD is required. Steam now lists the storage figure, 145 GB, which was missing before launch.',
    features: [
      'Fast martial arts combat',
      'Wuxia story set in the Phantom World',
      'Built on Unreal Engine 5'
    ],
    tags: ['Action RPG', 'Martial Arts', 'Soulslike', 'Single Player'],
    trending: true,
    popularity: 89,
    pcNotes: [
      { text: 'Phantom Blade Zero came out on October 29, 2026 on PS5 and on PC through Steam and the Epic Games Store.', source: { label: 'Wikipedia: Phantom Blade Zero', url: 'https://en.wikipedia.org/wiki/Phantom_Blade_Zero', date: 'checked December 1, 2026' } },
      { text: 'It supports NVIDIA DLSS 4.5. S-GAME\'s top tier, full path tracing at 4K and 60 fps, calls for an RTX 5080.', source: { label: 'KeenGamer', url: 'https://www.keengamer.com/articles/news/phantom-blade-zero-release-confirmed-for-october-29/', date: 'October 10, 2026' } },
    ],
  },
  {
    id: 'football-manager-27',
    name: 'Football Manager 27',
    seoTitle: 'Football Manager 27 System Requirements: Can You Run It?',
    developer: 'Sports Interactive',
    publisher: 'SEGA',
    releaseDate: 'November 10, 2026',
    genre: ['Simulation', 'Sports', 'Strategy'],
    rating: 0,
    price: '$59.99',
    platforms: ['PC', 'Mac', 'PS5', 'Xbox Series X|S', 'Mobile'],
    imageUrl: '/images/games/generic-game.png',
    description: 'Football Manager 27 is the latest football management sim from Sports Interactive, out on PC and Mac since November 10, 2026. You run a club from the tactics board to the transfer market.',
    minimumRequirements: {
      os: 'Windows 10 or 11 with all updates',
      processor: 'Intel Core i3-530 / AMD FX-4100',
      memory: '6 GB RAM',
      graphics: 'NVIDIA GeForce GTX 960 / AMD Radeon R9 380 / Intel HD Graphics 530',
      directX: 'Version 11',
      storage: '20 GB available space'
    },
    recommendedRequirements: {
      os: 'Windows 11 with all updates, 64 bit',
      processor: 'Intel Core i5-9600 / AMD Ryzen 5 2600',
      memory: '12 GB RAM',
      graphics: 'NVIDIA GeForce RTX 2060 / AMD Radeon RX 5600 XT',
      directX: 'Version 11',
      storage: '20 GB available space'
    },
    requirementsStatus: 'official',
    requirementsSource: { label: 'Football Manager 27 on Steam', url: 'https://store.steampowered.com/app/4530370/' },
    requirementsCheckedOn: 'January 1, 2027',
    requirementsNote: 'These are the desktop parts. For laptops, Sports Interactive lists an Intel Core i3-330M or AMD A6-5200 with a GeForce GTX 960M, Radeon R9 M375 or Intel HD 530 at minimum, and an Intel Core i5-1035G7 or AMD Ryzen 7 3750H with a GeForce RTX 2060 Mobile or Radeon RX 6600M recommended. The processor must support SSE4.2 and SSSE3, and the graphics card needs 1 GB of video memory at minimum and 2 GB recommended. On Mac, Steam asks for macOS 13 or later with an Apple M1 or Intel Core M and 6 GB of memory at minimum, or macOS 14 or later with an M1 and 12 GB recommended. Both need 20 GB of space.',
    quickAnswer: 'Football Manager 27 runs on modest hardware. The desktop minimum is an Intel Core i3-530 or AMD FX-4100, 6 GB of memory and a GeForce GTX 960, Radeon R9 380 or Intel HD 530 integrated graphics, with 20 GB of free space. For the recommended experience aim for an Intel Core i5-9600 or AMD Ryzen 5 2600, 12 GB of memory and a GeForce RTX 2060 or Radeon RX 5600 XT. Laptop parts are listed under the specs.',
    features: [
      'Club management from tactics to transfers',
      'Runs on Windows and Mac',
      'Integrated graphics supported at minimum'
    ],
    tags: ['Football', 'Management', 'Simulation', 'Strategy'],
    trending: true,
    popularity: 88,
    pcNotes: [
      { text: 'Football Manager 27 came out on November 10, 2026 on Steam, the Epic Games Store and the Xbox PC app, and the PC and Mac version is built in Unity.', source: { label: 'Football Manager 27 official site', url: 'https://www.footballmanager.com/fm27', date: 'checked December 1, 2026' } },
    ],
  },
  {
    id: 'enshrouded',
    name: 'Enshrouded',
    seoTitle: 'Enshrouded System Requirements: Can You Run It?',
    developer: 'Keen Games',
    publisher: 'Keen Games',
    releaseDate: 'October 15, 2026 (1.0 release)',
    genre: ['Survival', 'Action RPG', 'Cooperative'],
    rating: 0,
    price: '$39.99',
    platforms: ['PC', 'PS5'],
    imageUrl: '/images/games/generic-game.png',
    description: 'Enshrouded is a solo and cooperative survival action RPG. You fight back the Shroud, a corrupting fog, and build anywhere in a fully terraformable world.',
    minimumRequirements: {
      os: 'Windows 10',
      processor: 'Intel Core i5-6400 / AMD Ryzen 5 1500X',
      memory: '16 GB RAM',
      graphics: 'NVIDIA GeForce GTX 1060 6GB / AMD Radeon RX 580 / Intel Arc A380',
      directX: 'Not listed',
      storage: '60 GB available space'
    },
    recommendedRequirements: {
      os: 'Windows 10',
      processor: 'Intel Core i7-8700 / AMD Ryzen 7 2700X',
      memory: '16 GB RAM',
      graphics: 'NVIDIA GeForce RTX 2070 Super / AMD Radeon RX 6700 XT / Intel Arc A770',
      directX: 'Not listed',
      storage: '60 GB available space'
    },
    requirementsStatus: 'official',
    requirementsSource: { label: 'Enshrouded on Steam', url: 'https://store.steampowered.com/app/1203620/' },
    requirementsCheckedOn: 'January 1, 2027',
    requirementsNote: 'Keen Games asks for a graphics card with at least 6 GB of video memory at both tiers and recommends an SSD. Both tiers list a broadband internet connection.',
    features: [
      'Solo or cooperative survival',
      'Build anywhere in a terraformable world',
      'Full 1.0 release in October 2026'
    ],
    tags: ['Survival', 'Building', 'Cooperative', 'Action RPG'],
    trending: true,
    popularity: 86,
    pcNotes: [
      { text: 'Enshrouded left early access on October 15, 2026, after launching in early access on January 24, 2024.', source: { label: 'Host Havoc', url: 'https://hosthavoc.com/blog/enshrouded-1-0-release-date', date: 'October 19, 2026' } },
      { text: 'Up to 16 players can share one world in multiplayer on PC.', source: { label: 'Wikipedia: Enshrouded', url: 'https://en.wikipedia.org/wiki/Enshrouded', date: 'checked December 1, 2026' } },
    ],
  },
  {
    id: 'call-of-duty-modern-warfare-4',
    name: 'Call of Duty: Modern Warfare 4',
    searchName: 'Modern Warfare 4',
    seoTitle: 'Modern Warfare 4 System Requirements: Can You Run It?',
    developer: 'Infinity Ward',
    publisher: 'Activision',
    releaseDate: 'October 23, 2026',
    genre: ['FPS', 'Military', 'Multiplayer'],
    rating: 0,
    price: '$69.99',
    platforms: ['PC', 'PS5', 'Xbox Series X|S', 'Switch 2'],
    imageUrl: '/images/games/generic-game.png',
    description: 'Call of Duty: Modern Warfare 4 is the 2026 Call of Duty from Infinity Ward, with Beenox leading the PC version. The campaign is set during a war on the Korean Peninsula.',
    minimumRequirements: {
      os: 'Windows 10, 64 bit (latest update)',
      processor: 'Intel Core i5-6600 / AMD Ryzen 5 1400',
      memory: '8 GB RAM',
      graphics: 'NVIDIA GeForce GTX 970 / GTX 1060 / AMD Radeon RX 470 / Intel Arc A580',
      directX: 'Version 12',
      storage: '115 GB available space'
    },
    recommendedRequirements: {
      os: 'Windows 11, 64 bit (latest update)',
      processor: 'Intel Core i7-8700K / AMD Ryzen 5 3600',
      memory: '16 GB RAM',
      graphics: 'NVIDIA GeForce RTX 3060 Ti / AMD Radeon RX 6600 XT / Intel Arc B580',
      directX: 'Version 12',
      storage: '115 GB available space'
    },
    requirementsStatus: 'official',
    requirementsSource: { label: 'Modern Warfare 4 PC specs on callofduty.com', url: 'https://www.callofduty.com/blog/2026/09/call-of-duty-modern-warfare-4-pc-trailer-tech-specs-features' },
    requirementsCheckedOn: 'December 30, 2026',
    requirementsNote: 'An SSD is required. Activision asks for 3 GB of video memory at minimum and 8 GB for the recommended spec, which targets 90 fps on high settings in multiplayer. A ray tracing tier asks for an Intel Core i7-10700K or AMD Ryzen 7 3700X, 32 GB of memory and a GeForce RTX 5070 Ti or Radeon RX 9070 XT. TPM 2.0 and Secure Boot must be on, the processor must support AVX, and Intel Arc cards need Resizable BAR. Steam lists a GeForce RTX 3060 for the recommended tier, while Activision lists an RTX 3060 Ti, so we show Activision\'s figure.',
    features: [
      'Campaign, multiplayer and DMZ style modes',
      'Beenox led PC version',
      'Ray tracing tier for high end PCs'
    ],
    tags: ['FPS', 'Multiplayer', 'Military', 'Call of Duty'],
    trending: true,
    popularity: 92,
    pcNotes: [
      { text: 'Beenox built the PC version with Infinity Ward. It has more than 800 settings and a PC only Enhanced FOV option, which widens the view at the edges of the screen without changing the centre.', source: { label: 'Call of Duty blog', url: 'https://www.callofduty.com/blog/2026/09/call-of-duty-modern-warfare-4-pc-trailer-tech-specs-features', date: 'September 29, 2026' } },
      { text: 'It supports NVIDIA DLSS 4.5, with real time ray tracing across the campaign, multiplayer and DMZ.', source: { label: 'Call of Duty: Modern Warfare 4 PC page', url: 'https://www.callofduty.com/modernwarfare4/pc', date: 'checked December 11, 2026' } },
    ],
  },
  {
    id: 'forza-horizon-6',
    name: 'Forza Horizon 6',
    seoTitle: 'Forza Horizon 6 System Requirements: Can You Run It?',
    developer: 'Playground Games',
    publisher: 'Xbox Game Studios',
    releaseDate: 'May 19, 2026',
    genre: ['Racing', 'Open World', 'Multiplayer'],
    rating: 0,
    price: '$69.99',
    platforms: ['PC', 'Xbox Series X|S'],
    imageUrl: '/images/games/generic-game.png',
    description: 'Forza Horizon 6 is the open world racing game from Playground Games, set in Japan with more than 550 real world cars.',
    minimumRequirements: {
      os: 'Windows 10 22H2 or newer',
      processor: 'Intel Core i5-8400 / AMD Ryzen 5 1600',
      memory: '16 GB RAM',
      graphics: 'NVIDIA GeForce GTX 1650 / AMD Radeon RX 6500 XT / Intel Arc A380',
      directX: 'Version 12',
      storage: '167 GB available space'
    },
    recommendedRequirements: {
      os: 'Windows 10 22H2 or newer',
      processor: 'Intel Core i5-12400F / AMD Ryzen 5 5600X',
      memory: '16 GB RAM',
      graphics: 'NVIDIA GeForce RTX 3060 Ti / AMD Radeon RX 6700 XT / Intel Arc A580',
      directX: 'Version 12',
      storage: '167 GB available space'
    },
    requirementsStatus: 'official',
    requirementsSource: { label: 'Forza Horizon 6 on Steam', url: 'https://store.steampowered.com/app/2483190/' },
    requirementsCheckedOn: 'January 1, 2027',
    requirementsNote: 'An SSD is required at both tiers. Both tiers list a broadband internet connection.',
    features: [
      'Open world Japan',
      'More than 550 real world cars',
      'Solo and online play'
    ],
    tags: ['Racing', 'Open World', 'Cars', 'Multiplayer'],
    trending: true,
    popularity: 88,
    pcNotes: [
      { text: 'Forza Horizon 6 was Steam Deck Verified at launch and is optimized for other PC handhelds, including the Xbox ROG Ally and Ally X.', source: { label: 'Forza.net', url: 'https://forza.net/news/forza-horizon-6-steam-deck', date: 'May 12, 2026' } },
      { text: 'Progress carries over between platforms with cross save, including the PS5 version when it arrives.', source: { label: 'Gameranx', url: 'https://gameranx.com/updates/id/562664/article/forza-horizon-6-will-be-steam-deck-verified-at-launch/', date: 'May 13, 2026' } },
      { text: 'The PS5 version launches on January 26, 2027. Premium Edition owners can start on January 21, the same day the first expansion, Racers Paradise, and a free update come out.', source: { label: 'Forza news on Steam', url: 'https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1851729137130811', date: 'December 14, 2026' } },
    ],
  },
  {
    id: 'the-sims-4',
    name: 'The Sims 4',
    seoTitle: 'The Sims 4 System Requirements: Can You Run It?',
    developer: 'Maxis',
    publisher: 'Electronic Arts',
    releaseDate: 'September 2, 2014',
    genre: ['Simulation', 'Life Sim', 'Casual'],
    rating: 0,
    price: 'Free (base game)',
    platforms: ['PC', 'Mac', 'PS5', 'PS4', 'Xbox Series X|S', 'Xbox One'],
    imageUrl: '/images/games/generic-game.png',
    description: 'The Sims 4 is the life simulation game from Maxis. You create Sims, build their homes and play out their lives. The base game has been free since 2022.',
    minimumRequirements: {
      os: 'Windows 10, 64 bit',
      processor: 'Intel Core i3-3220 / AMD Ryzen 3 1200',
      memory: '4 GB RAM',
      graphics: 'NVIDIA GeForce 6600 / ATI Radeon X1300 / Intel GMA X4500 (128 MB video memory, Pixel Shader 3.0)',
      directX: 'Version 11',
      storage: '26 GB available space'
    },
    recommendedRequirements: {
      os: 'Windows 10, 64 bit',
      processor: 'Intel Core i5 (4 cores) / AMD Ryzen 5',
      memory: '8 GB RAM',
      graphics: 'NVIDIA GeForce GTX 650 / AMD Radeon HD 7750 (1 GB video memory)',
      directX: 'Version 11',
      storage: '51 GB available space'
    },
    requirementsStatus: 'official',
    requirementsSource: { label: 'The Sims 4 on Steam', url: 'https://store.steampowered.com/app/1222670/' },
    requirementsCheckedOn: 'January 1, 2027',
    // EA's minimum graphics cards are from 2004 to 2008, older than anything in
    // the hardware catalogue, so every card in the checker meets them. The
    // recommended GTX 650 / HD 7750 then decides the suggested settings.
    checkerFloor: {
      gpu: { score: 2, label: 'GeForce 6600, Radeon X1300 or Intel GMA X4500 class' }
    },
    requirementsNote: 'EA asks for a graphics chip with 128 MB of video memory and Pixel Shader 3.0 support at minimum, and 1 GB of video memory recommended. Every graphics card in our checker is newer than EA\'s minimum. Plan for at least 1 GB of extra space for custom content and saved games, and a broadband connection for online features.',
    quickAnswer: 'The Sims 4 runs on almost any Windows 10 PC. EA\'s minimum is an Intel Core i3-3220 or AMD Ryzen 3 1200, 4 GB of memory and a graphics chip with 128 MB of video memory, and the game needs 26 GB of space. For smoother play EA recommends a four core Intel Core i5 or AMD Ryzen 5, 8 GB of memory and a GeForce GTX 650 or Radeon HD 7750, with 51 GB of space.',
    features: [
      'Create Sims and build homes',
      'Free base game',
      'Runs on low end PCs and laptops'
    ],
    tags: ['Life Sim', 'Simulation', 'Building', 'Casual'],
    trending: true,
    popularity: 92,
    pcNotes: [
      { text: 'The Sims 4 runs through the EA app, even when you start it from Steam. When EA replaced Origin with the EA app, the game stopped working on Steam Deck until Valve reviewed it again and marked it Playable in January 2023.', source: { label: 'GamingOnLinux', url: 'https://gamingonlinux.com/2023/01/valve-marks-some-ea-games-playable-on-steam-deck-again-like-sims-4-jedi-fallen-order', date: 'January 24, 2023' } },
      { text: 'Steam now lists the game as Unsupported on Steam Deck.', source: { label: 'The Sims 4 on Steam', url: 'https://store.steampowered.com/app/1222670/', date: 'checked January 1, 2027' } },
      { text: 'On Mac the game also needs the EA app, which requires macOS Catalina or later.', source: { label: 'EA Help', url: 'https://help.ea.com/sv/articles/the-sims/the-sims-4/base-game-install/', date: 'checked December 11, 2026' } },
    ],
  }
];

// Round 54 (Dec 2026): only game pages with something of their own stay in
// Google's index. A page with sourced PC notes (pcNotes) qualifies, plus GTA 6,
// which has its own sourced section on console performance and PC status. The
// rest still work for visitors but carry noindex and stay out of the sitemap.
// Add pcNotes to a game and its page is indexable again.
const INDEXABLE_WITHOUT_NOTES = new Set(['gta-6']);
export const isGameIndexable = (game: Game) =>
  (game.pcNotes?.length ?? 0) > 0 || INDEXABLE_WITHOUT_NOTES.has(game.id);

// Helper functions
export const getTrendingGames = () => gamesDatabase.filter(game => game.trending);
export const getGameById = (id: string) => gamesDatabase.find(game => game.id === id);
export const searchGames = (query: string) =>
  gamesDatabase.filter(game =>
    game.name.toLowerCase().includes(query.toLowerCase()) ||
    game.genre.some(g => g.toLowerCase().includes(query.toLowerCase())) ||
    game.tags.some(t => t.toLowerCase().includes(query.toLowerCase()))
  );
export const getGamesByGenre = (genre: string) =>
  gamesDatabase.filter(game =>
    game.genre.some(g => g.toLowerCase() === genre.toLowerCase())
  );

// Export for backward compatibility
export const popularGames = gamesDatabase;
// Game is declared above in this file, so it needs no re-export.
