// Reads the hardware named in a publisher's requirement text. The Can You Run It
// checker uses it to find the part a visitor is compared with, and the game
// pages use it to sort common parts against the published specs.

import type { Game } from '@/data/games-database';
import { matchAllHardware, matchHardware, type HardwareItem, type HardwareKind } from './catalogue';
import { GPU_RATES } from './frame-rates';

// When a publisher describes the minimum part in words rather than naming one
// ("4 core processor", "DirectX 11 card with 1 GB"), the requirement is always
// low end, so it is scored as entry level rather than mid range.
export const UNKNOWN_REQUIREMENT_SCORE = 10;

/** First number in a requirement line, used for memory ("16 GB RAM"). */
export function parseRequirement(req: string): number {
  const match = req.match(/(\d+)/);
  return match ? parseInt(match[1], 10) : 0;
}

// Publishers list several parts they treat as equal ("GTX 1060 / RX 580"), and
// often the parts are not equally fast. Any of them is enough to run the game
// in the publisher's own words, so the visitor is compared with the slowest
// listed part. Comparing only with the first part used to fail visitors whose
// exact processor or graphics card the publisher names.
// One exception: an Intel Arc card on the same line is often far slower than
// the NVIDIA and AMD cards next to it, so it only sets the bar for visitors
// with Intel graphics.
export function requiredPart(text: string, kind: HardwareKind, yours: HardwareItem): HardwareItem | null {
  const listed = matchAllHardware(text, kind);
  if (listed.length === 0) return null;
  let pool = listed;
  if (kind === 'gpu') {
    const intel = listed.filter((part) => part.brand === 'Intel');
    const others = listed.filter((part) => part.brand !== 'Intel');
    if (yours.brand === 'Intel' && intel.length > 0) pool = intel;
    else if (others.length > 0) pool = others;
  }
  return pool.reduce((lowest, part) => (part.score < lowest.score ? part : lowest));
}

// Cards that are common in PCs today, slowest first inside each brand. Game
// pages sort these against the publisher's spec. Every name must exist in the
// hardware catalogue, or the build stops.
const COMMON_CARDS = [
  'Intel Iris Xe Graphics',
  'NVIDIA GeForce GTX 1050 Ti',
  'NVIDIA GeForce GTX 1650',
  'NVIDIA GeForce GTX 1060',
  'NVIDIA GeForce GTX 1660 Super',
  'NVIDIA GeForce RTX 2060',
  'NVIDIA GeForce RTX 3050',
  'NVIDIA GeForce RTX 3060',
  'NVIDIA GeForce RTX 4060',
  'NVIDIA GeForce RTX 5060',
  'NVIDIA GeForce RTX 4070',
  'NVIDIA GeForce RTX 5070',
  'AMD Radeon RX 580',
  'AMD Radeon RX 6600',
  'AMD Radeon RX 7600',
  'AMD Radeon RX 9060 XT',
  'AMD Radeon RX 7800 XT',
];

/**
 * recommended: as fast as the recommended card, or faster.
 * minimum: as fast as the minimum card, short of the recommended one.
 * borderline: within a few percent of the minimum, or level with one listed
 *   card while slower than the one from its own brand.
 * below: clearly slower than every minimum card it can be compared with.
 */
export type Fit = 'recommended' | 'minimum' | 'borderline' | 'below';

export interface CardFit {
  /** Common cards in each group. */
  groups: Record<Fit, string[]>;
  /** False when the publisher names no recommended card we can compare with. */
  hasRecommended: boolean;
}

// Average 1080p speed from the frame rate table: Tom's Hardware results where
// the card was tested, our own estimate where it was not. The gap between two
// cards moves by a few percent from game to game, so close calls are not called.
const SPEED = new Map(GPU_RATES.map((r) => [r.name, r.fps[0]]));
const SAME_SPEED = 0.95;
const CLOSE = 0.9;

function speedOf(card: HardwareItem): number {
  const speed = SPEED.get(card.name);
  if (speed === undefined) throw new Error(`"${card.name}" has no entry in the frame rate table`);
  return speed;
}

/** Speed next to the slowest listed card, and next to the one from the same brand. */
function speedAgainst(text: string, card: HardwareItem): { any: number; own: number } | null {
  const any = requiredPart(text, 'gpu', card);
  if (!any) return null;
  const sameBrand = matchAllHardware(text, 'gpu').filter((c) => c.brand === card.brand);
  const own = sameBrand.length > 0 ? sameBrand.reduce((low, c) => (c.score < low.score ? c : low)) : any;
  return { any: speedOf(card) / speedOf(any), own: speedOf(card) / speedOf(own) };
}

/**
 * Sorts common graphics cards by how they compare with a game's published
 * specs. Returns null when the publisher describes the minimum in words only:
 * sorting real cards against a guess would look like a fact.
 */
export function commonCardsFor(game: Game): CardFit | null {
  const minText = game.minimumRequirements.graphics;
  const recText = game.recommendedPublished !== false ? game.recommendedRequirements.graphics : '';
  const groups: Record<Fit, string[]> = { recommended: [], minimum: [], borderline: [], below: [] };
  let hasRecommended = false;

  for (const name of COMMON_CARDS) {
    const card = matchHardware(name, 'gpu');
    if (!card || card.name !== name) throw new Error(`"${name}" is not in the hardware catalogue`);

    const min = speedAgainst(minText, card);
    if (!min) return null;
    const rec = speedAgainst(recText, card);
    if (rec) hasRecommended = true;

    if (min.any < CLOSE) groups.below.push(name);
    else if (min.any < SAME_SPEED || min.own < SAME_SPEED) groups.borderline.push(name);
    else if (rec && Math.min(rec.any, rec.own) >= SAME_SPEED) groups.recommended.push(name);
    else groups.minimum.push(name);
  }
  return { groups, hasRecommended };
}
