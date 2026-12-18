import { MetadataRoute } from 'next';
import { blogPosts } from '@/data/blog';
import { tools } from '@/data/tools';
import { getIndexableTrends } from '@/data/trends-data';
import { siteConfig } from '@/data/config';
import { gamesDatabase, isGameIndexable } from '@/data/games-database';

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
  // 18 Dec 2026: GTA 6 card and ticker carry Take-Two's launch sales.
  '/': '2026-12-18',
  '/about': '2026-10-09',
  '/connect': '2026-10-15',
  '/contact': '2026-10-13',
  // Legal pages and the audit service page were rewritten in Round 50 (23 Nov 2026).
  '/cookies': '2026-11-23',
  '/privacy': '2026-11-23',
  '/terms': '2026-11-23',
  // 18 Dec 2026: launch sales, patch notes and the PC takedown notices added.
  '/gta-6': '2026-12-18',
  '/trends': '2026-12-11',
  '/tools': '2026-12-01',
  '/services/website-audit': '2026-11-23',
  '/editorial-policy': '2026-12-18',
  '/how-we-test-tools': '2026-12-01',

  '/tools/website-audit': '2026-12-01',
  '/tools/ai-content-detector': '2026-12-01',
  '/tools/ai-resume-builder': '2026-12-01',
  '/tools/ai-cover-letter-generator': '2026-12-01',
  '/tools/ai-interview-simulator': '2026-12-01',
  '/tools/budget-planner': '2026-12-01',
  '/tools/habit-tracker': '2026-12-01',
  '/tools/productivity-planner': '2026-12-01',
  '/tools/salary-estimator': '2026-12-01',
  '/tools/startup-idea-generator': '2026-12-01',
  '/tools/ai-email-assistant': '2026-12-01',
  '/tools/ai-prompt-library': '2026-12-01',
  '/tools/can-you-run-it': '2026-12-01',
  '/tools/bottleneck-calculator': '2026-12-01',
  '/tools/fps-calculator': '2026-12-01',
  '/tools/ai-crawler-checker': '2026-12-01',
};

// Every /tools/can-you-run-it/[game] page shares one template and one data file.
// Round 52 (1 Dec 2026): shorter shared explanation on every game page.
const GAME_PAGES_DATE = '2026-12-01';
// Game pages changed after that date.
const GAME_DATES: Record<string, string> = {
  'football-manager-27': '2026-12-01',
  // Round 43: FPS results section on the 10 games with measured data.
  'fortnite': '2026-12-01',
  'gta-5': '2026-12-01',
  // 18 Dec 2026: Take-Two takedown notice wording on PC status.
  'gta-6': '2026-12-18',
  'counter-strike-2': '2026-12-11',
  'apex-legends': '2026-12-11',
  'cyberpunk-2077': '2026-12-01',
  'arc-raiders': '2026-12-11',
  'black-myth-wukong': '2026-12-11',
  'assassins-creed-shadows': '2026-12-11',
  'alan-wake-2': '2026-12-11',
  'clair-obscur-expedition-33': '2026-12-01',
  // Round 55: sourced PC notes, so these pages are indexable again.
  'minecraft': '2026-12-11',
  'red-dead-redemption-2': '2026-12-11',
  'valorant': '2026-12-11',
  // Round 57: Tier 2 batch 1, sourced PC notes.
  'elden-ring': '2026-12-11',
  'baldurs-gate-3': '2026-12-11',
  'roblox': '2026-12-11',
  // Round 58: Tier 2 batch 2, sourced PC notes.
  'hogwarts-legacy': '2026-12-11',
  'starfield': '2026-12-11',
  'marvel-rivals': '2026-12-11',
  'monster-hunter-wilds': '2026-12-11',
  'kingdom-come-deliverance-2': '2026-12-11',
  'borderlands-4': '2026-12-11',
  'elden-ring-nightreign': '2026-12-11',
  'battlefield-6': '2026-12-11',
  // Round 59: Tier 2 batch 3, sourced PC notes.
  'split-fiction': '2026-12-11',
  'path-of-exile-2': '2026-12-11',
  'resident-evil-requiem': '2026-12-11',
  'crimson-desert': '2026-12-11',
  'call-of-duty-black-ops-7': '2026-12-11',
  'call-of-duty-modern-warfare-4': '2026-12-11',
  'forza-horizon-6': '2026-12-11',
  'the-sims-4': '2026-12-11',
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
    lastModified: new Date([GAME_DATES[game.id], GAME_PAGES_DATE].filter(Boolean).sort().pop() as string),
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));

  return [...staticPages, ...blogPages, ...toolPages, ...unlistedToolPages, ...servicePages, ...trendPages, ...gamePages];
}
