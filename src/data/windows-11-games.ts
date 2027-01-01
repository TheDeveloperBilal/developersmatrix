// 2027 PC games by the Windows version, space and memory their store page lists.
//
// RULE FOR THIS FILE: every value is copied from the game's own Steam listing on
// the date in checkedOn. If the listing leaves a line blank or says TBD, the
// value here is null. Never fill a gap from a press report, a forum post or a guess.
// A fact from somewhere else goes in `note`, and names who said it.
//
// WHEN A LISTING CHANGES: update the entry and its checkedOn, add a line to
// CHANGE_LOG, and move UPDATED_ON. UPDATED_ON also drives the date on the page, in
// the schema and in the sitemap, so move it only when a fact on the page changed.
// If everything was rechecked and nothing moved, change LAST_CHECKED only.
//
// WHICH GAMES ARE IN: see HOW GAMES GET IN at the bottom.

export type WindowsFloor = '11' | '10' | 'unpublished';

export interface TrackedGame {
  /** Steam app id. null when the game has no Steam page. */
  steamId: number | null;
  /** Used as the row's anchor, so never change one that is live. */
  id: string;
  name: string;
  publisher: string;
  /**
   * Release date as an ISO day, or null when no day is announced. Use the day the
   * publisher announced. Steam shows a US visitor the day before when a game unlocks
   * at midnight in Europe or Asia, and that is not the date people search for.
   */
  date: string | null;
  /** Shown instead of a day when date is null. */
  dateText?: string;
  earlyAccess?: boolean;
  windows: WindowsFloor;
  /** The Windows line of the minimum spec, minus trademark signs and hyphens. null when it is blank. */
  windowsText: string | null;
  storageGb: number | null;
  ramGb: number | null;
  /** 'required' or 'recommended' only when the listing says so. */
  ssd: 'required' | 'recommended' | null;
  graphics: string | null;
  processor: string | null;
  /** One plain sentence a buyer would want to know. */
  note?: string;
  noteSource?: { label: string; url: string };
  /** Only when the listing names Secure Boot or TPM. No 2027 listing did on 31 December 2026. */
  secureBoot?: string;
  /** Which rule put the game in, see HOW GAMES GET IN. */
  pick: 'wishlist' | 'calendar' | 'noDay';
  checkedOn: string;
}

/** Last time a fact on the page changed. */
export const UPDATED_ON = '2027-01-01';
/** Last time every listing was read again. */
export const LAST_CHECKED = '2026-12-31';
export const PAGE_PATH = '/windows-11-games';
export const CSV_PATH = '/windows-11-games/data.csv';

const D = '2026-12-31';

export const trackedGames: TrackedGame[] = [
  {
    steamId: 2295170, id: 'emberville', pick: 'wishlist', name: 'Emberville', publisher: 'Cygnus Cross',
    date: '2027-01-07', earlyAccess: true,
    windows: '10', windowsText: 'Windows 10 or superior',
    storageGb: 6, ramGb: 8, ssd: 'recommended',
    graphics: 'Any DirectX 11 card', processor: 'Intel Core i5 3.2 GHz', checkedOn: D,
  },
  {
    steamId: 3751230, id: 'danganronpa-2x2', pick: 'calendar', name: 'Danganronpa 2x2', publisher: 'Spike Chunsoft',
    date: '2027-01-14',
    windows: '11', windowsText: 'Windows 11 (64 bit)',
    storageGb: 30, ramGb: 8, ssd: 'recommended',
    graphics: 'GTX 1660 6GB or RX 5600 XT 6GB', processor: 'Core i5-10500 or Ryzen 5 2600X',
    note: 'Automaton reported in October that the first spec sheet recommended an RTX 4070 and 32 GB of memory and was then cut back, so listings do move. The Digital Deluxe app takes the space needed to 40 GB.',
    noteSource: { label: 'Automaton, October 23', url: 'https://automaton-media.com/en/news/no-need-to-buy-one-billion-ram-danganronpa-2x2s-pc-specs-have-been-updated-to-more-visual-novel-appropriate-requirements/' },
    checkedOn: D,
  },
  {
    steamId: 4260840, id: 'stranger-than-heaven', pick: 'wishlist', name: 'Stranger Than Heaven', publisher: 'SEGA',
    date: '2027-01-15',
    windows: '11', windowsText: 'Windows 11',
    storageGb: 65, ramGb: 10, ssd: null,
    graphics: 'RTX 2060 6GB, RX 5600 XT 6GB or Arc A580 8GB', processor: 'Core i5-8400 or Ryzen 5 2500X',
    note: 'Steam lists Windows 11 as the minimum. The Xbox page for the same game names Windows 10/11 as a platform but shows no PC requirements, so go by Steam.',
    noteSource: { label: 'Xbox store page', url: 'https://www.xbox.com/en-US/games/stranger-than-heaven' },
    checkedOn: D,
  },
  {
    steamId: 4814120, id: 'ananta', pick: 'wishlist', name: 'Ananta', publisher: 'NetEase Games',
    date: '2027-01-15',
    windows: '10', windowsText: 'Windows 10/11 64 bit or later',
    storageGb: null, ramGb: null, ssd: null, graphics: null, processor: null,
    note: 'Steam still says TBD for the processor and graphics card. WindowsForum says the Chinese TapTap listing shows 40 GB and 16 GB of memory, which may not be the final worldwide spec.',
    noteSource: { label: 'WindowsForum on the TapTap listing', url: 'https://windowsforum.com/news/ananta-pc-system-requirements-taptap-lists-specs-as-steam-leaves-cpu-and-gpu-tbd.459046/' },
    checkedOn: D,
  },
  {
    steamId: 1637460, id: 'tankrat', pick: 'wishlist', name: 'TankRat', publisher: 'Kepler Interactive',
    date: '2027-01-15',
    windows: '10', windowsText: 'Windows 10',
    storageGb: 45, ramGb: 8, ssd: 'recommended',
    graphics: 'GTX 1070 Ti, RX 5700 XT or Arc A750', processor: 'Core i7-8700K or Ryzen 5 2700X',
    note: 'The listing says these requirements can still change before release.', checkedOn: D,
  },
  {
    steamId: 5072600, id: 'family-time', pick: 'wishlist', name: 'Family Time', publisher: 'sgthale',
    date: '2027-01-20',
    windows: '10', windowsText: '10',
    storageGb: 0.1, ramGb: 2, ssd: null,
    graphics: 'GTX 780', processor: 'Core i3-8100', checkedOn: D,
  },
  {
    steamId: 3078150, id: 'hawthorn', pick: 'wishlist', name: 'Hawthorn', publisher: 'NEARstudios',
    date: '2027-01-21', earlyAccess: true,
    windows: '10', windowsText: 'Windows 10 64 bit version or newer',
    storageGb: 12, ramGb: 8, ssd: null,
    graphics: 'GTX 1060 6GB or RX 580 8GB', processor: 'Core i5-6400 or Ryzen 5 1400', checkedOn: D,
  },
  {
    steamId: 3517740, id: 'frostrail', pick: 'wishlist', name: 'Frostrail', publisher: 'Shiro Unlimited',
    date: '2027-01-21', earlyAccess: true,
    windows: '10', windowsText: 'Windows 10 64 bits',
    storageGb: 25, ramGb: 16, ssd: null,
    graphics: 'RTX 3060 or RX 5600 XT', processor: 'Core i7-6700K or Ryzen 5 5500', checkedOn: D,
  },
  {
    steamId: 1853440, id: 'tropico-7', pick: 'calendar', name: 'Tropico 7', publisher: 'Kalypso Media',
    date: '2027-01-28',
    windows: '11', windowsText: 'Windows 11',
    storageGb: 40, ramGb: 16, ssd: null,
    graphics: 'RTX 2060 or RX 5600 XT, 6GB', processor: 'Core i5-10400F or Ryzen 5 2600X', checkedOn: D,
  },
  {
    steamId: 1846700, id: 'witchbrook', pick: 'wishlist', name: 'Witchbrook', publisher: 'Chucklefish',
    date: '2027-01-28',
    windows: '10', windowsText: 'Windows 10+, 64 bit only',
    storageGb: 2, ramGb: 8, ssd: null,
    graphics: 'DirectX 11 card with 4GB', processor: 'Any quad core', checkedOn: D,
  },
  {
    steamId: 2590240, id: 'metro-2039', pick: 'wishlist', name: 'Metro 2039', publisher: 'Deep Silver',
    date: '2027-02-04',
    windows: 'unpublished', windowsText: null,
    storageGb: null, ramGb: null, ssd: null, graphics: null, processor: null,
    note: 'Every line on Steam is blank. A spec table went up by accident in October, asking for 64 GB of memory in one tier, and the team called it a placeholder. All they have confirmed is that the game needs a card that can do ray tracing.',
    noteSource: { label: 'WindowsForum, December 14', url: 'https://windowsforum.com/news/metro-2039-pc-system-requirements-ray-tracing-required-full-specs-still-unannounced.456871/' },
    checkedOn: D,
  },
  {
    steamId: 2849490, id: 'outward-2', pick: 'wishlist', name: 'Outward 2', publisher: 'Nine Dots Publishing',
    date: '2027-02-08', earlyAccess: true,
    windows: '10', windowsText: 'Windows 10',
    storageGb: 25, ramGb: 8, ssd: null,
    graphics: 'GTX 960', processor: 'Ryzen 3 1300X',
    note: 'The listing says you can go below the minimum and play in its Potato mode.', checkedOn: D,
  },
  {
    steamId: 3558670, id: 'tomb-raider-legacy-of-atlantis', pick: 'wishlist', name: 'Tomb Raider: Legacy of Atlantis', publisher: 'Amazon Game Studios',
    date: '2027-02-12',
    windows: '11', windowsText: 'Windows 11',
    storageGb: 80, ramGb: 16, ssd: 'required',
    graphics: 'RTX 2070 8GB or RX 5700 8GB', processor: 'Core i5-10400 or Ryzen 5 3600', checkedOn: D,
  },
  {
    steamId: 3371050, id: 'zeverland', pick: 'wishlist', name: 'Zeverland', publisher: 'Quantum Quirks',
    date: '2027-02-17', earlyAccess: true,
    windows: '10', windowsText: 'Windows 10 (64 bit)',
    storageGb: 64, ramGb: 16, ssd: null,
    graphics: 'GTX 1050 Ti 4GB or RX 580', processor: 'Core i5-8400 or Ryzen 5 3400G', checkedOn: D,
  },
  {
    steamId: 2963950, id: 'persona-4-revival', pick: 'wishlist', name: 'Persona 4 Revival', publisher: 'SEGA',
    date: '2027-02-18',
    windows: '11', windowsText: 'Windows 11',
    storageGb: 65, ramGb: 16, ssd: null,
    graphics: 'GTX 1070 8GB or RX 590 8GB', processor: 'Core i7-10700K or Ryzen 5 3600',
    note: 'The graphics cards it asks for are old ones, so for many older PCs Windows is the harder line to meet.', checkedOn: D,
  },
  {
    steamId: 2769570, id: 'fable', pick: 'wishlist', name: 'Fable', publisher: 'Xbox Game Studios',
    date: '2027-02-23',
    windows: '10', windowsText: 'Windows 10 22H2',
    storageGb: 135, ramGb: 12, ssd: 'required',
    graphics: 'RTX 2060, RTX 5050, RX 6600 or Arc A580', processor: 'Core i7-6850K or Ryzen 5 2600',
    note: 'Any Windows 10 will not do. It has to be version 22H2.', checkedOn: D,
  },
  {
    steamId: 3710600, id: 'dark-heresy', pick: 'wishlist', name: 'Warhammer 40,000: Dark Heresy', publisher: 'Owlcat Games',
    date: '2027-02-25',
    windows: '10', windowsText: 'Windows 10',
    storageGb: 100, ramGb: 8, ssd: null,
    graphics: 'GTX 1060 or RX 580', processor: 'Core i5-7600 or Ryzen 5 1600', checkedOn: D,
  },
  {
    steamId: 1340720, id: 'state-of-decay-3', pick: 'wishlist', name: 'State of Decay 3', publisher: 'Secret Mode',
    date: '2027-03-02', earlyAccess: true,
    windows: '10', windowsText: 'Windows 10',
    storageGb: null, ramGb: null, ssd: null, graphics: null, processor: null,
    note: 'Windows 10 is the only line filled in so far. The parts are still blank.', checkedOn: D,
  },
  {
    steamId: 4507990, id: 'wo-long-2', pick: 'calendar', name: 'Wo Long 2: Wings of Ember', publisher: 'Koei Tecmo',
    date: '2027-03-04',
    windows: 'unpublished', windowsText: 'TBD',
    storageGb: null, ramGb: null, ssd: null, graphics: null, processor: null, checkedOn: D,
  },
  {
    steamId: 1963680, id: 'gundam-rogue-orbit', pick: 'calendar', name: 'Gundam Rogue Orbit', publisher: 'Bandai Namco',
    date: '2027-03-05',
    windows: 'unpublished', windowsText: null,
    storageGb: null, ramGb: null, ssd: null, graphics: null, processor: null, checkedOn: D,
  },
  {
    steamId: 3255110, id: 'grave-seasons', pick: 'wishlist', name: 'Grave Seasons', publisher: 'Blumhouse Games',
    date: '2027-03-09',
    windows: 'unpublished', windowsText: 'TBD',
    storageGb: null, ramGb: null, ssd: null, graphics: null, processor: null, checkedOn: D,
  },
  {
    steamId: 3703630, id: 'talos-principle-3', pick: 'calendar', name: 'The Talos Principle 3', publisher: 'Devolver Digital',
    date: '2027-03-11',
    windows: '11', windowsText: 'Windows 11 (24H2)',
    storageGb: 80, ramGb: 8, ssd: 'recommended',
    graphics: 'GTX 1070, RX 5700 or Arc A580', processor: '4 core at 2.5 GHz (Ryzen 5, Core i3 or i5)',
    note: 'It names version 24H2, so an older Windows 11 needs its updates first.', checkedOn: D,
  },
  {
    steamId: 2581850, id: 'humankind-2', pick: 'calendar', name: 'Humankind 2', publisher: 'Amplitude Studios',
    date: '2027-03-16',
    windows: '10', windowsText: 'Windows 10 (64 bit)',
    storageGb: 20, ramGb: 8, ssd: null,
    graphics: 'GTX 960 4GB or RX 5500 XT 8GB', processor: 'Core i5-4430 or FX-8350', checkedOn: D,
  },
  {
    steamId: 4245560, id: 'spyro-a-realm-beyond', pick: 'calendar', name: 'Spyro: A Realm Beyond', publisher: 'Activision',
    date: '2027-04-02',
    windows: '11', windowsText: 'Windows 11 64 Bit (latest update)',
    storageGb: 20, ramGb: 16, ssd: null,
    graphics: 'GTX 1060 6GB or RX 580', processor: 'Core i5-9500 or Ryzen 5 3600',
    note: 'The graphics cards it asks for are old ones, so many older PCs may meet every line except Windows.', checkedOn: D,
  },
  {
    steamId: 3230960, id: 'exodus', pick: 'wishlist', name: 'Exodus', publisher: 'Wizards of the Coast',
    date: '2027-04-07',
    windows: '10', windowsText: 'Windows 10 | Windows 11',
    storageGb: 110, ramGb: 16, ssd: null,
    graphics: 'RTX 2060 6GB or RX 6600 8GB', processor: 'Core i5-10400 or Ryzen 5 3600', checkedOn: D,
  },
  {
    steamId: 4354570, id: 'final-fantasy-vii-revelation', pick: 'wishlist', name: 'Final Fantasy VII Revelation', publisher: 'Square Enix',
    date: '2027-04-08',
    windows: '11', windowsText: 'Windows 11 64 bit',
    storageGb: 250, ramGb: 16, ssd: 'required',
    graphics: 'RTX 2060, RX 6600 or Arc A580', processor: 'Core i5-8400 or Ryzen 5 3600',
    note: 'The 250 GB has to be free on an SSD, so a hard disk with room to spare does not count.', checkedOn: D,
  },
  {
    steamId: 2153760, id: 'stronghold-4', pick: 'wishlist', name: 'Stronghold 4', publisher: 'Firefly Studios',
    date: '2027-04-20', earlyAccess: true,
    windows: '10', windowsText: 'Windows 10 or 11 (64 bit)',
    storageGb: 33, ramGb: 16, ssd: 'recommended',
    graphics: 'GTX 1060 3GB', processor: 'Core i5-4670', checkedOn: D,
  },
  {
    steamId: 4266320, id: 'injustice-3', pick: 'calendar', name: 'Injustice 3', publisher: 'Warner Bros. Games',
    date: '2027-04-27',
    windows: '10', windowsText: 'Windows 10 64 bit',
    storageGb: 100, ramGb: 8, ssd: null, graphics: null, processor: null,
    note: 'The processor and graphics card still say TBD.', checkedOn: D,
  },
  {
    steamId: 4767480, id: 'lords-of-the-fallen-2', pick: 'wishlist', name: 'Lords of the Fallen II', publisher: 'CI Games',
    date: '2027-04-29',
    windows: '11', windowsText: 'Windows 11',
    storageGb: null, ramGb: 12, ssd: null,
    graphics: 'RTX 2060 or RX 5700', processor: 'Core i5-8400 or Ryzen 5 2600',
    note: 'The listing gives no storage figure yet.', checkedOn: D,
  },
  {
    steamId: 2411680, id: 'back-4-blood-2', pick: 'calendar', name: 'Back 4 Blood 2', publisher: 'Turtle Rock Studios',
    date: '2027-05-27',
    windows: 'unpublished', windowsText: 'TBA',
    storageGb: null, ramGb: null, ssd: null, graphics: null, processor: null, checkedOn: D,
  },
  {
    steamId: 4045720, id: 'squadron-42', pick: 'calendar', name: 'Squadron 42', publisher: 'Roberts Space Industries',
    date: '2027-06-30',
    windows: '11', windowsText: 'Windows 11',
    storageGb: 200, ramGb: 16, ssd: 'required',
    graphics: 'RTX 2060 Super, RX 6600 or Arc A770, 8GB', processor: 'Core i5-10400 or Ryzen 5 3600', checkedOn: D,
  },
  {
    steamId: 1687540, id: 'showa-american-story', pick: 'wishlist', name: 'Showa American Story', publisher: '4Divinity',
    date: '2027-10-28',
    windows: 'unpublished', windowsText: 'TBD',
    storageGb: 50, ramGb: 8, ssd: null, graphics: null, processor: null,
    note: 'Space and memory are filled in, Windows is not.', checkedOn: D,
  },
  {
    steamId: 4824610, id: 'resident-evil-veronica', pick: 'noDay', name: 'Resident Evil Veronica', publisher: 'Capcom',
    date: null, dateText: '2027, no day yet',
    windows: 'unpublished', windowsText: 'TBD',
    storageGb: null, ramGb: null, ssd: null, graphics: null, processor: null,
    note: 'Capcom lists Windows 11 as the minimum for at least four of its 2026 games: Resident Evil Requiem, Monster Hunter Stories 3, Pragmata and Onimusha: Way of the Sword. It has not said what this one needs.',
    noteSource: { label: 'Pragmata on Steam', url: 'https://store.steampowered.com/app/3357650/' },
    checkedOn: D,
  },
  {
    steamId: 5006530, id: 'witcher-3-songs-of-the-past', pick: 'noDay', name: 'The Witcher 3: Songs of the Past', publisher: 'CD Projekt Red',
    date: null, dateText: '2027, no day yet',
    windows: '11', windowsText: '64 bit Windows 11',
    storageGb: 70, ramGb: 12, ssd: null,
    graphics: 'GTX 1660, RX 5500 XT 8GB or Arc A580', processor: 'Core i5-8400 or Ryzen 5 2600',
    note: 'An expansion that needs the main game. CD Projekt says Windows 11 becomes the minimum for the main game and for Cyberpunk 2077 too, because it no longer tests on Windows 10.',
    noteSource: { label: 'CD Projekt Red support', url: 'https://support.cdprojektred.com/en/witcher-3/pc/installation-sp/issue/2975/windows-10-end-of-support' },
    checkedOn: D,
  },
  {
    steamId: null, id: 'gta-6', pick: 'noDay', name: 'Grand Theft Auto VI', publisher: 'Rockstar Games',
    date: null, dateText: 'No PC version announced',
    windows: 'unpublished', windowsText: null,
    storageGb: null, ramGb: null, ssd: null, graphics: null, processor: null,
    note: 'Out on PS5 and Xbox Series X|S since November 19, 2026. There is no PC version, date or spec, so any chart you see is a guess.',
    checkedOn: D,
  },
];

/**
 * HOW GAMES GET IN. The rule is fixed so the counts cannot be bent by choosing
 * games that suit the headline. Printed on the page.
 *
 * 1. Steam's 100 most wishlisted upcoming Windows games, read on 31 December 2026:
 *    every one that names a day in 2027 (22 games).
 * 2. Ten bigger 2027 releases from PC Gamer's calendar that sit outside that 100.
 * 3. Three people ask about with no PC day yet: Resident Evil Veronica, The Witcher 3:
 *    Songs of the Past and GTA 6.
 */
export const pickCount = (p: TrackedGame['pick']) => trackedGames.filter((g) => g.pick === p).length;

export interface LogEntry {
  date: string;
  game?: string;
  text: string;
  source?: { label: string; url: string };
}

/** Newest first. Never edit or remove an old line: the history is the point. */
export const CHANGE_LOG: LogEntry[] = [
  {
    date: '2027-01-01',
    text: 'We moved seven dates to the day the publisher announced: Danganronpa 2x2, Stranger Than Heaven, Ananta, Outward 2, Persona 4 Revival, Gundam Rogue Orbit and Showa American Story. We had copied the day before, which is what Steam shows in the US when a game unlocks around midnight somewhere else. We also counted reviews for three more released games.',
  },
  {
    date: '2026-12-31',
    text: 'We started the tracker, read all 34 Steam listings and counted the Windows 10 reviews.',
  },
  {
    date: '2026-12-29', game: 'Warhammer 40,000: Dark Heresy',
    text: 'Moved from January 28 to February 25.',
    source: { label: 'Gematsu', url: 'https://www.gematsu.com/2026/12/warhammer-40000-dark-heresy-delayed-to-february-25-2027' },
  },
  {
    date: '2026-12-16', game: 'Stranger Than Heaven',
    text: 'SEGA published the PC specs, with Windows 11 as the minimum.',
    source: { label: 'DSOGaming', url: 'https://www.dsogaming.com/news/official-pc-system-requirements-for-stranger-than-heaven/' },
  },
  {
    date: '2026-10-23', game: 'Danganronpa 2x2',
    text: 'Specs cut back after the first sheet recommended an RTX 4070 and 32 GB of memory. Space went from 40 GB to 30 GB.',
    source: { label: 'Automaton', url: 'https://automaton-media.com/en/news/no-need-to-buy-one-billion-ram-danganronpa-2x2s-pc-specs-have-been-updated-to-more-visual-novel-appropriate-requirements/' },
  },
  {
    date: '2026-10-13', game: 'Metro 2039',
    text: 'A spec table appeared around the day preorders opened, then came down. The team called it a placeholder.',
    source: { label: 'WindowsForum', url: 'https://windowsforum.com/news/metro-2039-pc-system-requirements-ray-tracing-required-full-specs-still-unannounced.456871/' },
  },
];

/** Steam Hardware Survey, November 2026. Update the month and every figure together. */
export const STEAM_SURVEY = {
  month: 'November 2026',
  windows10: 20.28,
  windows11: 73.17,
  /** Sum of the rows below 250 GB: 0.94 + 16.22 + 24.01. */
  under250GbFree: 41.17,
  url: 'https://store.steampowered.com/hwsurvey/Steam-Hardware-Software-Survey-Welcome-to-Steam',
};

export const steamUrl = (id: number) => `https://store.steampowered.com/app/${id}/`;

/** Counts used in the copy, so no number on the page is typed by hand. */
export const trackerCounts = (() => {
  const on = (w: WindowsFloor) => trackedGames.filter((g) => g.windows === w).length;
  return { total: trackedGames.length, eleven: on('11'), ten: on('10'), unpublished: on('unpublished') };
})();

/** One line per game, for the CSV download. */
export function trackerCsv(): string {
  const cell = (v: string | number | null | undefined) => {
    const s = v == null ? '' : String(v);
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  const head = ['game', 'publisher', 'pc_date', 'early_access', 'lowest_windows', 'windows_line', 'storage_gb', 'memory_gb', 'ssd', 'secure_boot_or_tpm', 'minimum_graphics', 'minimum_processor', 'note', 'note_source', 'source', 'checked_on'];
  const rows = trackedGames.map((g) => [
    g.name, g.publisher, g.date ?? g.dateText, g.earlyAccess ? 'yes' : 'no',
    g.windows === 'unpublished' ? 'not published' : `Windows ${g.windows}`, g.windowsText,
    g.storageGb, g.ramGb, g.ssd ?? 'not stated', g.steamId ? (g.secureBoot ?? 'not mentioned') : '', g.graphics, g.processor, g.note, g.noteSource?.url,
    g.steamId ? steamUrl(g.steamId) : '', g.checkedOn,
  ]);
  return [head, ...rows].map((r) => r.map(cell).join(',')).join('\n') + '\n';
}

/* ------------------------------------------------------------------ */
/* Released games that list Windows 11 as the minimum, and what Steam's */
/* own review data says about people who own them on Windows 10.        */
/* Totals from scripts/steam-windows-10-reviews.ts. Never add names,    */
/* ids or quotes of reviewers. When a tracked game comes out, check     */
/* that its Windows line has not changed, then run the script for it.   */
/* ------------------------------------------------------------------ */

export const REVIEWS_COUNTED_ON = '2027-01-01';

export type ReviewCount = {
  steamId: number;
  name: string;
  /** Reviews whose attached PC ran Windows 10, and how many recommend the game. */
  reviews10: number;
  liked10: number;
  /** Of those, written after two hours of play or more. */
  over2h: number;
  reviews11: number;
  liked11: number;
  allReviews: number;
};

export const WINDOWS_10_REVIEWS: ReviewCount[] = [
  { steamId: 3764200, name: 'Resident Evil Requiem', reviews10: 2664, liked10: 2506, over2h: 2581, reviews11: 22655, liked11: 21851, allReviews: 211847 },
  { steamId: 3357650, name: 'Pragmata', reviews10: 2076, liked10: 1998, over2h: 1975, reviews11: 17727, liked11: 17249, allReviews: 62923 },
  { steamId: 2638890, name: 'Onimusha: Way of the Sword', reviews10: 827, liked10: 745, over2h: 798, reviews11: 8360, liked11: 7706, allReviews: 36552 },
  { steamId: 2272360, name: 'Dawn of War IV', reviews10: 466, liked10: 354, over2h: 425, reviews11: 3880, liked11: 3031, allReviews: 19946 },
  { steamId: 2852190, name: 'Monster Hunter Stories 3', reviews10: 301, liked10: 232, over2h: 280, reviews11: 2048, liked11: 1522, allReviews: 9981 },
  { steamId: 2947440, name: 'Silent Hill f', reviews10: 230, liked10: 172, over2h: 218, reviews11: 1875, liked11: 1455, allReviews: 32437 },
  { steamId: 3681010, name: 'Nioh 3', reviews10: 217, liked10: 118, over2h: 210, reviews11: 1556, liked11: 1146, allReviews: 21177 },
];
