import { NextResponse } from 'next/server';

// Curated, sourced GTA 6 news for the /gta-6 hub.
// This used to call an AI web search SDK that does not run on Vercel, so every
// visitor got a hardcoded fallback with wrong prices. These items are checked
// against the original announcements. Add new items at the top when Rockstar or
// Take-Two announce something.
const NEWS = [
  {
    title: 'Dataminers find two unreleased graphics options',
    snippet: 'VICE reports that dataminers found settings to reduce the darkening at the edges of the screen and to turn off the yellow weather filter. Neither is live, Rockstar has not confirmed them, and there is no date for the next update.',
    url: 'https://www.vice.com/en/article/gta-6-update-leak-new-graphics-settings/',
    source: 'VICE',
    date: 'December 2026',
  },
  {
    title: 'Circana: the biggest US game launch by dollar sales',
    snippet: 'Circana\'s November report ranks GTA 6 as the biggest video game launch in US history by dollar sales, in a month with record spending of $7.14 billion. The report gives no unit count for the game.',
    url: 'https://www.videogameschronicle.com/news/gta-6-smashes-us-sales-records-fuelling-the-games-industrys-biggest-november-on-record/',
    source: 'Video Games Chronicle on Circana',
    date: 'December 2026',
  },
  {
    title: 'GTA 6 wins Game of the Year at The Game Awards',
    snippet: 'On December 10, three weeks after release, GTA 6 won Game of the Year and eight awards in total, including Best Game Direction, Best Narrative and Best Performance for Manni L. Perez.',
    url: 'https://www.tweaktown.com/news/115228/gta-6-wins-game-of-the-year-and-eight-awards-at-the-game-awards-2026/index.html',
    source: 'TweakTown',
    date: 'December 2026',
  },
  {
    title: 'Kotaku: online mode likely not before summer 2027',
    snippet: 'Several unnamed sources told Kotaku that the GTA 6 online mode is still in development and likely will not arrive until summer 2027 or later. Rockstar has not announced the mode and did not respond to Kotaku.',
    url: 'https://kotaku.com/sources-grand-theft-auto-6s-multiplayer-mode-might-not-arrive-until-summer-2027-or-later-2001006683',
    source: 'Kotaku',
    date: 'December 2026',
  },
  {
    title: 'Title update 930.087.001: the latest patch',
    snippet: 'Rockstar\'s December 8 notes for PS5 and Xbox Series X|S list 13 fixes, including Fully Catered, Power Play, The Cartel Heist, autosaves and wanted levels. The November 30 notes on the same page cover blocked missions and a large number of crashes.',
    url: 'https://support.rockstargames.com/articles/2Xfk96a8GyQSMKFrogTzNL/gtavi-title-update-930-087-001-notes-ps5-xbox-series-x-or-s',
    source: 'Rockstar Support',
    date: 'December 2026',
  },
  {
    title: 'Digital Foundry finds no graphics downgrade after the patch',
    snippet: 'A comparison of the launch version and the November 23 update on PS5 Pro, PS5 and Xbox Series X showed the same image quality and performance. The change players noticed came from the weather.',
    url: 'https://www.gtaboom.com/digital-foundry-says-the-gta-6-patch-downgrade-was-just-the-weather-7ddb',
    source: 'GTA BOOM on Digital Foundry',
    date: 'December 2026',
  },
  {
    title: 'Take-Two takedown notices mention its own "commercial release" on PC',
    snippet: 'On December 1 Take-Two sent GitHub copyright notices against fan projects that turn the console versions into a PC build "prior to Take-Two\'s commercial release". It hints at a PC version, but Rockstar has not announced one and there is no date.',
    url: 'https://github.com/github/dmca/blob/master/2026/12/2026-12-01-take-two-2.md',
    source: 'GitHub DMCA repository',
    date: 'December 2026',
  },
  {
    title: 'First patch after launch fixes crashes and stuck weather',
    snippet: 'Rockstar\'s November 23 update fixes crashes, weather that did not change, autosave, and phone calls that did not come through, including calls that open missions.',
    url: 'https://support.rockstargames.com/articles/sN5pEdFYZdlvijKXd6xpJ/grand-theft-auto-vi-launch-updates-ps5-xbox-series-x-or-s',
    source: 'Rockstar Support',
    date: 'November 2026',
  },
  {
    title: 'Take-Two: $3.79 billion in day one retail sales',
    snippet: 'On November 20 Take-Two said GTA 6 sold 32.5 million units before release and took an estimated $3.79 billion in day one retail sales worldwide through the end of November 19, a record for any entertainment launch. Both figures are company estimates.',
    url: 'https://www.take2games.com/ir/news/grand-theft-auto-vi-shatters-entertainment-box-office-records',
    source: 'Take-Two Interactive',
    date: 'November 2026',
  },
  {
    title: 'GTA 6 is out on PS5 and Xbox Series X|S',
    snippet: 'GTA 6 unlocked at midnight local time on November 19, 2026, starting in New Zealand at 11:00 UTC on November 18. US stores unlocked at one moment nationwide, midnight Eastern, which was 9:00 p.m. Pacific. It launched as a single player game, with no PC version.',
    url: 'https://www.vice.com/en/article/gta-6-us-canada-launch-ps5-download-size-game-sharing/',
    source: 'VICE',
    date: 'November 2026',
  },
  {
    title: 'GTA 6 scores 99 on Metacritic, tying the all time record',
    snippet: 'Reviews went live on November 18. The 99 score, from 109 critic reviews on the day, ties The Legend of Zelda: Ocarina of Time for the highest Metacritic score ever and beats Grand Theft Auto IV, Rockstar\'s previous best at 98.',
    url: 'https://www.forbes.com/sites/paultassi/2026/11/18/the-gta-6-metacritic-review-score-is-in-and-ties-an-all-time-record/',
    source: 'Forbes',
    date: 'November 2026',
  },
  {
    title: 'Digital Foundry: 30 fps on every console, steadiest on PS5 Pro',
    snippet: 'Every console version targets 30 fps with no 60 fps mode. PS5, PS5 Pro and Series X render at 1440p; the Pro adds ray traced shadows and holds 30 fps best, while the base PS5 can dip to about 23 fps in heavy explosions and Series S renders at 720p.',
    url: 'https://www.gtaboom.com/digital-foundry-finds-that-gta-6-indeed-runs-best-on-ps5-pro-b72f',
    source: 'GTA BOOM on Digital Foundry',
    date: 'November 2026',
  },
  {
    title: 'GamesBeat: PC version planned for early 2027',
    snippet: 'Four anonymous sources told GamesBeat that Rockstar plans a PC version for the first three months of 2027. Rockstar did not respond and has not announced a PC version.',
    url: 'https://gamesbeat.com/grand-theft-auto-vis-pc-release-is-slated-for-q1-2027/',
    source: 'GamesBeat',
    date: 'October 2026',
  },
  {
    title: 'GTA 6 prices: Standard and Ultimate editions',
    snippet: 'In the US the Standard Edition costs $79.99 and the Ultimate Edition $99.99, set when preorders opened on June 25, 2026. Boxed copies contain a download code.',
    url: 'https://www.rockstargames.com/newswire/article/517oa135328155/grand-theft-auto-vi-pre-orders-begin-on-june-25',
    source: 'Rockstar Newswire',
    date: 'June 2026',
  },
];

export async function GET() {
  return NextResponse.json(
    { news: NEWS },
    { headers: { 'Cache-Control': 'public, max-age=3600, s-maxage=86400' } }
  );
}
