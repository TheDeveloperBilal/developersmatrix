/**
 * Counts Steam reviews written from Windows 10 PCs, for the table on /windows-11-games.
 *
 *   bun scripts/steam-windows-10-reviews.ts            the games already in the table
 *   bun scripts/steam-windows-10-reviews.ts 3751230    any other app id, by number
 *
 * It prints totals only. Copy them into WINDOWS_10_REVIEWS in
 * src/data/windows-11-games.ts and move REVIEWS_COUNTED_ON.
 * Read the game's own store page first: a game only belongs in the table while
 * Windows 11 is its listed minimum.
 * Docs: https://partner.steamgames.com/doc/webapi/IUserReviewsService
 */
import { WINDOWS_10_REVIEWS } from '../src/data/windows-11-games';

const API = 'https://api.steampowered.com/IUserReviewsService/GetAppReviews/v1/';
const TWO_HOURS = 120; // Steam counts play time in minutes
const PAGE = 100;

type Review = { recommendationid: string; author: { playtime_at_review?: number } };
type Answer = { query_summary?: { total_reviews?: number; total_positive?: number }; reviews?: Review[]; cursor?: string };

async function ask(appid: number, os: string | null, size: number, cursor = '*'): Promise<Answer> {
  const input = { appid, filter: 1, num_per_page: size, purchase_type: 1, languages: ['all'], cursor, ...(os && { hardware_os: os }) };
  const res = await fetch(`${API}?input_json=${encodeURIComponent(JSON.stringify(input))}`);
  if (!res.ok) throw new Error(`Steam answered ${res.status} for ${appid}`);
  return ((await res.json()) as { response: Answer }).response;
}

async function count(appid: number) {
  const [all, eleven] = await Promise.all([ask(appid, null, 1), ask(appid, 'Windows 11', 1)]);
  const played = new Map<string, number>();
  let ten: Answer['query_summary'];
  let cursor = '*';
  for (;;) {
    const page = await ask(appid, 'Windows 10', PAGE, cursor);
    ten ??= page.query_summary;
    const before = played.size;
    for (const r of page.reviews ?? []) played.set(r.recommendationid, r.author.playtime_at_review ?? 0);
    if (!page.cursor || played.size === before) break;
    cursor = page.cursor;
  }
  return {
    steamId: appid,
    reviews10: ten?.total_reviews ?? 0,
    liked10: ten?.total_positive ?? 0,
    over2h: [...played.values()].filter((m) => m >= TWO_HOURS).length,
    reviews11: eleven.query_summary?.total_reviews ?? 0,
    liked11: eleven.query_summary?.total_positive ?? 0,
    allReviews: all.query_summary?.total_reviews ?? 0,
    pagesRead: played.size,
  };
}

const asked = process.argv.slice(2).map(Number).filter(Boolean);
const ids = asked.length ? asked : WINDOWS_10_REVIEWS.map((g) => g.steamId);
console.log(JSON.stringify(await Promise.all(ids.map(count)), null, 2));
