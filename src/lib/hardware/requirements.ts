// Sorts common graphics cards against a game's published specs, for the game
// pages. The scoring itself lives in check.ts. This file loads the frame rate
// table, so keep it out of anything that runs in the browser.

import type { Game } from '@/data/games-database';
import { matchAllHardware, matchHardware, type HardwareItem } from './catalogue';
import { GPU_RATES } from './frame-rates';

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
  const listed = matchAllHardware(text, 'gpu');
  if (listed.length === 0) return null;
  const slowest = (cards: HardwareItem[]) => Math.min(...cards.map(speedOf));
  // Intel cards are often far slower than the cards next to them on the line,
  // so they only set the bar for other Intel cards (see requiredPart).
  const sameBrand = listed.filter((c) => c.brand === card.brand);
  const others = listed.filter((c) => c.brand !== 'Intel');
  const any = slowest(card.brand === 'Intel' && sameBrand.length > 0 ? sameBrand : others.length > 0 ? others : listed);
  const own = sameBrand.length > 0 ? slowest(sameBrand) : any;
  return { any: speedOf(card) / any, own: speedOf(card) / own };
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
