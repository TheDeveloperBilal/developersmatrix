import { MetadataRoute } from 'next';
import { blogPosts } from '@/data/blog';
import { tools } from '@/data/tools';
import { getIndexableTrends } from '@/data/trends-data';
import { siteConfig } from '@/data/config';
import { gamesDatabase, isGameIndexable } from '@/data/games-database';
import { PAGE_PATH as WINDOWS_11_GAMES, UPDATED_ON as WINDOWS_11_GAMES_DATE } from '@/data/windows-11-games';

// ---------------------------------------------------------------------------
// Last meaningful content update for every page that has no date of its own.
// Blog posts and trend pages carry their own dateModified / updatedAt.
//
// Change a date here only when the words, data or features on that page
// change. Layout, styling and bug fixes do not count. Google trusts lastmod
// only while it stays accurate, and the IndexNow job submits every URL whose
// lastmod changes after a production deploy.
// ---------------------------------------------------------------------------
const PAGE_DATES: Record<string, string> = {
  // 1 Jan 2027: rebuilt around the game checker, with the minimum specs of every game on the page.
  '/': '2027-01-01',
  '/about': '2026-10-09',
  '/connect': '2026-12-24',
  '/contact': '2026-10-13',
  // 24 Dec 2026: wording corrected (no accounts, no newsletter, no AI model behind the tools).
  '/cookies': '2026-12-24',
  // 1 Jan 2027: says what analytics records when someone runs the Website Audit.
  '/privacy': '2027-01-01',
  '/terms': '2026-12-24',
  // 1 Jan 2027: every claim checked against its source again, wrong ones corrected.
  '/gta-6': '2027-01-01',
  // 1 Jan 2027: corrected titles and summaries on the listed reports.
  '/trends': '2027-01-01',
  '/tools': '2026-12-01',
  '/services/website-audit': '2026-11-23',
  // 31 Dec 2026: new entries in the corrections list.
  '/editorial-policy': '2027-01-01',
  '/how-we-test-tools': '2026-12-01',

  // 1 Jan 2027: every claim checked again. Tool prices, the tips list and what we record corrected.
  '/tools/website-audit': '2027-01-01',
  '/tools/ai-content-detector': '2026-12-01',
  '/tools/ai-resume-builder': '2026-12-24',
  '/tools/ai-cover-letter-generator': '2026-12-24',
  '/tools/ai-interview-simulator': '2026-12-24',
  '/tools/budget-planner': '2026-12-01',
  '/tools/habit-tracker': '2026-12-01',
  '/tools/productivity-planner': '2026-12-01',
  '/tools/salary-estimator': '2026-12-01',
  '/tools/startup-idea-generator': '2026-12-01',
  '/tools/ai-email-assistant': '2026-12-01',
  '/tools/ai-prompt-library': '2026-12-01',
  // 31 Dec 2026: new sections on current game specs and upgrading in early 2027.
  '/tools/can-you-run-it': '2027-01-01',
  '/tools/bottleneck-calculator': '2027-01-01',
  '/tools/fps-calculator': '2027-01-01',
  // 1 Jan 2027: reads versioned bot names and Applebot's fallback, bot list checked again.
  '/tools/ai-crawler-checker': '2027-01-01',
};

// Every /tools/can-you-run-it/[game] page shares one template and one data file.
// 24 Dec 2026: every game page lists the graphics cards that pass, has the checker
// built in, and lost the questions that were the same on every page.
const GAME_PAGES_DATE = '2026-12-24';
// Game pages whose own facts changed after that. A new "checked" date alone does not count.
const GAME_DATES: Record<string, string> = {
  // January 2027 fact check: consoles added, notes corrected, Windows 10 and
  // GTX 1650 answers, and card lists sorted with real results for older cards.
  'arc-raiders': '2027-01-01',
  'battlefield-6': '2027-01-01',
  'split-fiction': '2027-01-01',
  'path-of-exile-2': '2027-01-01',
  'gta-6': '2027-01-01',
  'minecraft': '2027-01-01',
  'roblox': '2027-01-01',
  'cyberpunk-2077': '2027-01-01',
  'elden-ring': '2027-01-01',
  'baldurs-gate-3': '2027-01-01',
  'hogwarts-legacy': '2027-01-01',
  'starfield': '2027-01-01',
  'alan-wake-2': '2027-01-01',
  'gta-5': '2027-01-01',
  'fortnite': '2027-01-01',
  'marvel-rivals': '2027-01-01',
  'apex-legends': '2027-01-01',
  'monster-hunter-wilds': '2027-01-01',
  'black-myth-wukong': '2027-01-01',
  'hollow-knight-silksong': '2027-01-01',
  'elden-ring-nightreign': '2027-01-01',
  'resident-evil-requiem': '2027-01-01',
  'crimson-desert': '2027-01-01',
  'kingdom-come-deliverance-2': '2027-01-01',
  'assassins-creed-shadows': '2027-01-01',
  'call-of-duty-black-ops-7': '2027-01-01',
  'phantom-blade-zero': '2027-01-01',
  'football-manager-27': '2027-01-01',
  'enshrouded': '2027-01-01',
  'call-of-duty-modern-warfare-4': '2027-01-01',
  'forza-horizon-6': '2027-01-01',
  'the-sims-4': '2027-01-01',
  // Storage, Mac and Linux specs or anti cheat rules updated in December.
  'counter-strike-2': '2026-12-31',
  'valorant': '2026-12-31',
};

// Used only if a page is added without a date above, so it never gets a fake "today".
const FALLBACK_DATE = '2026-07-24';

const dateFor = (path: string) => new Date(PAGE_DATES[path] ?? FALLBACK_DATE);
const newest = (dates: Date[]) => new Date(Math.max(...dates.map((d) => d.getTime())));

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url;

  // Blog posts: real content dates, noindex posts excluded
  const posts = blogPosts.filter((post) => !post.noindex);
  const blogPages: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.dateModified || post.publishedAt),
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));

  // Trend pages: only indexable trends, with their own updatedAt dates
  const trends = getIndexableTrends();
  const trendPages: MetadataRoute.Sitemap = trends.map((trend) => ({
    url: `${baseUrl}/trends/${trend.slug}`,
    lastModified: new Date(trend.updatedAt || trend.publishedAt),
    changeFrequency: 'weekly' as const,
    priority: trend.featured ? 0.75 : 0.7,
  }));

  // The blog index changes whenever a post does
  const blogIndexDate = newest(blogPages.map((p) => p.lastModified as Date));

  const staticPages: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: dateFor('/'), changeFrequency: 'daily', priority: 1 },
    { url: `${baseUrl}/about`, lastModified: dateFor('/about'), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/editorial-policy`, lastModified: dateFor('/editorial-policy'), changeFrequency: 'monthly', priority: 0.6 },
    { url: `${baseUrl}/how-we-test-tools`, lastModified: dateFor('/how-we-test-tools'), changeFrequency: 'monthly', priority: 0.6 },
    { url: `${baseUrl}/blog`, lastModified: blogIndexDate, changeFrequency: 'daily', priority: 0.9 },
    { url: `${baseUrl}/connect`, lastModified: dateFor('/connect'), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/contact`, lastModified: dateFor('/contact'), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/cookies`, lastModified: dateFor('/cookies'), changeFrequency: 'yearly', priority: 0.3 },
    { url: `${baseUrl}/gta-6`, lastModified: dateFor('/gta-6'), changeFrequency: 'daily', priority: 0.9 },
    // Its date lives with its data, so a changed listing moves page, schema and sitemap together.
    { url: `${baseUrl}${WINDOWS_11_GAMES}`, lastModified: new Date(WINDOWS_11_GAMES_DATE), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/trends`, lastModified: dateFor('/trends'), changeFrequency: 'weekly', priority: 0.7 },
    { url: `${baseUrl}/tools`, lastModified: dateFor('/tools'), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/privacy`, lastModified: dateFor('/privacy'), changeFrequency: 'yearly', priority: 0.3 },
    { url: `${baseUrl}/terms`, lastModified: dateFor('/terms'), changeFrequency: 'yearly', priority: 0.3 },
  ];

  // Tool pages
  const toolPages: MetadataRoute.Sitemap = tools.map((tool) => ({
    url: `${baseUrl}${tool.path}`,
    lastModified: dateFor(tool.path),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));

  // Tool pages that are live but not listed in src/data/tools.ts.
  // Without these entries they never reach the sitemap even though they are
  // linked internally. Move them into tools.ts if they are ever added there.
  const unlistedToolPages: MetadataRoute.Sitemap = ['/tools/website-audit', '/tools/ai-content-detector']
    .filter((path) => !toolPages.some((page) => page.url === `${baseUrl}${path}`))
    .map((path) => ({
      url: `${baseUrl}${path}`,
      lastModified: dateFor(path),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    }));

  // Service pages
  const servicePages: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/services/website-audit`,
      lastModified: dateFor('/services/website-audit'),
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    },
  ];

  // Game requirement pages under the Can You Run It tool. Only pages with
  // content of their own are indexable (see isGameIndexable, Round 54).
  const gamePages: MetadataRoute.Sitemap = gamesDatabase.filter(isGameIndexable).map((game) => ({
    url: `${baseUrl}/tools/can-you-run-it/${game.id}`,
    lastModified: new Date(GAME_DATES[game.id] ?? GAME_PAGES_DATE),
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));

  return [...staticPages, ...blogPages, ...toolPages, ...unlistedToolPages, ...servicePages, ...trendPages, ...gamePages];
}
