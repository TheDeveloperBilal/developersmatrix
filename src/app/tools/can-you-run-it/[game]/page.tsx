import type { ReactNode } from 'react';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import {
  Cpu,
  MemoryStick,
  MonitorSmartphone,
  HardDrive,
  Layers,
  Gauge,
  ArrowRight,
  ChevronRight,
  CalendarDays,
  Building2,
} from 'lucide-react';
import { gamesDatabase, isGameIndexable, type Game, type GameRequirement } from '@/data/games-database';
import { relatedGames } from '@/data/related-games';
import { REVIEWS_COUNTED_ON, WINDOWS_10_REVIEWS } from '@/data/windows-11-games';
import { siteConfig } from '@/data/config';
import { FAQSchema, BreadcrumbSchema } from '@/components/seo/SchemaMarkup';
import { matchHardware } from '@/lib/hardware/catalogue';
import { shortName, slugify } from '@/lib/hardware/bottleneck';
import { parseRequirement } from '@/lib/hardware/check';
import { commonCardsFor, type Fit } from '@/lib/hardware/requirements';
import QuickPcCheck from '@/components/sections/quick-pc-check';
import { TEST_CPU, gameById } from '@/lib/hardware/fps';
import { GAME_RATES_SOURCE_DATE } from '@/lib/hardware/game-rates';

// Three common current cards, as Tom's Hardware measured them in the game.
const FPS_CARDS = ['NVIDIA GeForce RTX 5060', 'NVIDIA GeForce RTX 5070', 'AMD Radeon RX 9070 XT'];
const FPS_DATE = new Date(`${GAME_RATES_SOURCE_DATE}T12:00:00Z`).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

const COUNTED = new Date(`${REVIEWS_COUNTED_ON}T12:00:00Z`).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
const requiem10 = WINDOWS_10_REVIEWS.find((g) => g.name === 'Resident Evil Requiem')!;
const inline = 'font-medium text-purple-700 dark:text-purple-300 underline underline-offset-2';

/* Answers to what people type about one game, shown under its spec table.
   Review totals come from Steam's own review data (scripts/steam-windows-10-reviews.ts
   has the method). They show that a game runs for some owners, never how fast. */
const ASKED: Record<string, { id: string; q: string; a: ReactNode }[]> = {
  'resident-evil-requiem': [
    {
      id: 'windows-10',
      q: 'Does Resident Evil Requiem run on Windows 10?',
      a: (
        <>
          Capcom lists Windows 11 and does not promise that it works on Windows 10. It still runs for many people there. {requiem10.reviews10.toLocaleString('en-US')} Steam reviews came from Windows 10 PCs, {requiem10.over2h.toLocaleString('en-US')} of them after two hours of play or more, and {Math.round((requiem10.liked10 / requiem10.reviews10) * 100)}% were positive. We counted them on {COUNTED}. See the same count for <Link href="/windows-11-games" className={inline}>other games that require Windows 11</Link>.
        </>
      ),
    },
    {
      id: 'gtx-1650',
      q: 'Can a GTX 1650 run Resident Evil Requiem?',
      a: (
        <>
          It is below the published minimum, which starts at the GTX 1660. Even so, 139 Steam reviews came from PCs with a GTX 1650 and 138 were positive. That tells you people enjoyed it. It does not tell you how fast it ran, so play the first hour or two inside Steam&rsquo;s refund window.
        </>
      ),
    },
  ],
  'gta-5': [
    {
      id: 'size',
      q: 'How many GB is GTA 5 Enhanced on PC?',
      a: <>Rockstar asks for 105 GB of free space, for the minimum and the recommended spec alike.</>,
    },
    {
      id: 'hard-disk',
      q: 'Does GTA 5 Enhanced run on a hard disk?',
      a: <>Rockstar lists an SSD even for the minimum spec, so a hard disk falls short of it. If a hard disk is all you have, the older Legacy version of GTA 5 on PC has lower requirements.</>,
    },
    {
      id: 'gtx-1650-iris-xe',
      q: 'GTA 5 Enhanced on a GTX 1650 or Intel Iris Xe',
      a: (
        <>
          The GTX 1650 meets the minimum, and Steam reviews back that up: 293 came from PCs with that card and 277 were positive. Iris Xe laptop graphics are below the minimum, yet 154 reviews came from those PCs and 142 were positive. We counted both on {COUNTED}. The reviews say people play it on these chips. They do not say at what frame rate.
        </>
      ),
    },
  ],
};

interface GamePageProps {
  params: Promise<{ game: string }>;
}

export async function generateStaticParams() {
  return gamesDatabase.map((g) => ({ game: g.id }));
}

function getGame(id: string): Game | undefined {
  return gamesDatabase.find((g) => g.id === id);
}

/** The published minimum card and memory, so the search result already answers part of the question. */
function metaDescription(game: Game): string {
  const short = game.searchName || game.name;
  const card = matchHardware(game.minimumRequirements.graphics, 'gpu');
  const ram = game.minimumRequirements.memory.match(/^\d+ GB/)?.[0];
  const article = card && /^(RTX|RX|HD|R\d|Intel|Arc)/.test(shortName(card.name)) ? 'an' : 'a';
  const needs = card && ram ? `${short} needs at least ${article} ${shortName(card.name)} and ${ram} of memory on PC. ` : `Official ${short} PC requirements. `;
  return `${needs}See the full specs${card ? ', which common graphics cards pass,' : ''} and check your own PC free.`;
}

export async function generateMetadata({ params }: GamePageProps): Promise<Metadata> {
  const { game: id } = await params;
  const game = getGame(id);
  if (!game) return { title: 'Game Not Found' };

  const url = `${siteConfig.url}/tools/can-you-run-it/${game.id}`;
  const short = game.searchName || game.name;
  // Spelled out because a page level robots value replaces the root layout's.
  const robots = isGameIndexable(game)
    ? {
        index: true,
        follow: true,
        googleBot: { index: true, follow: true, 'max-video-preview': -1, 'max-image-preview': 'large' as const, 'max-snippet': -1 },
      }
    : { index: false, follow: true };

  if (game.requirementsStatus === 'unannounced') {
    return {
      title: `${short} PC System Requirements Explained`,
      description: `${game.developer} has not published PC specs for ${short} and no PC version is announced. See what is confirmed and the ${game.developer} PC baselines to compare.`,
      keywords: [
        `${short.toLowerCase()} system requirements`,
        `${short.toLowerCase()} pc requirements`,
        `${short.toLowerCase()} pc specs`,
        `can i run ${short.toLowerCase()}`,
        `${short.toLowerCase()} minimum requirements`,
        `${short.toLowerCase()} pc release date`,
      ],
      alternates: { canonical: url },
      robots,
      openGraph: {
        title: `${short} PC System Requirements: What Is Actually Confirmed`,
        description: `No PC specs have been published for ${short}. Here is the confirmed information and how to judge your own PC.`,
        url,
        siteName: siteConfig.name,
        type: 'article',
      },
    };
  }

  return {
    // A searchName (e.g. 'GTA 5') goes in the title because that is what people type.
    title: game.seoTitle || `Can You Run ${short}? PC Requirements`,
    description: game.seoDescription || metaDescription(game),
    keywords: [
      `can i run ${game.name.toLowerCase()}`,
      `${game.name.toLowerCase()} system requirements`,
      `${game.name.toLowerCase()} pc requirements`,
      `${game.name.toLowerCase()} minimum specs`,
      `${game.name.toLowerCase()} recommended specs`,
    ],
    alternates: { canonical: url },
    robots,
    openGraph: {
      title: `Can You Run ${game.name}? System Requirements`,
      description: `Minimum and recommended PC specs for ${game.name}, with a free compatibility check.`,
      url,
      siteName: siteConfig.name,
      type: 'article',
    },
  };
}

// Verified PC requirements Rockstar has actually published, used as a reference
// point on pages where a title has no announced PC specs. Both figures come from
// Rockstar's own support site. Do not add estimates to this list.
const ROCKSTAR_PC_BASELINES = [
  {
    game: 'Grand Theft Auto V (Enhanced)',
    year: '2025',
    minimum: 'Core i7-4770 / FX-9590, 8 GB RAM, GTX 1630 4GB / RX 6400, 105 GB SSD',
    recommended: 'Core i5-9600K / Ryzen 5 3600, 16 GB RAM, RTX 3060 8GB / RX 6600 XT, 105 GB',
    source: 'https://support.rockstargames.com/articles/lMQXeP2Z1mN3g9oZiBZFR/grand-theft-auto-v-pc-system-requirements',
  },
  {
    game: 'Red Dead Redemption 2',
    year: '2019',
    minimum: 'Core i5-2500K / FX-6300, 8 GB RAM, GTX 770 2GB / R9 280 3GB, 150 GB',
    recommended: 'Core i7-4770K / Ryzen 5 1500X, 12 GB RAM, GTX 1060 6GB / RX 480 4GB, 150 GB',
    source: 'https://support.rockstargames.com/articles/1LqwiYbHeiSyo3dtcVyS1N/red-dead-redemption-2-pc-system-requirements',
  },
];

const SPEC_ROWS: { key: keyof GameRequirement; label: string; Icon: typeof Cpu }[] = [
  { key: 'os', label: 'Operating system', Icon: MonitorSmartphone },
  { key: 'processor', label: 'Processor', Icon: Cpu },
  { key: 'memory', label: 'Memory', Icon: MemoryStick },
  { key: 'graphics', label: 'Graphics', Icon: Layers },
  { key: 'directX', label: 'DirectX', Icon: Gauge },
  { key: 'storage', label: 'Storage', Icon: HardDrive },
];

function SpecCard({
  title, note, req, accent,
}: { title: string; note: string; req: GameRequirement; accent: 'slate' | 'brand' }) {
  const isBrand = accent === 'brand';
  return (
    <div
      className={[
        'rounded-2xl border p-6 sm:p-7 h-full',
        isBrand
          ? 'border-purple-200 dark:border-purple-500/30 bg-purple-50/60 dark:bg-purple-500/5'
          : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800/50',
      ].join(' ')}
    >
      <div className="flex items-baseline justify-between gap-3 mb-1">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white">{title}</h3>
        <span
          className={[
            'text-[0.7rem] font-semibold uppercase tracking-wider px-2 py-1 rounded-md',
            isBrand
              ? 'bg-purple-100 text-purple-700 dark:bg-purple-500/20 dark:text-purple-300'
              : 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300',
          ].join(' ')}
        >
          {isBrand ? 'Smooth play' : 'Bare minimum'}
        </span>
      </div>
      <p className="text-sm text-gray-500 dark:text-gray-400 mb-5">{note}</p>

      <dl className="space-y-3">
        {SPEC_ROWS.map(({ key, label, Icon }) => (
          <div
            key={key}
            className="rounded-xl bg-white/70 dark:bg-gray-900/40 border border-gray-100 dark:border-gray-700/60 px-3.5 py-3"
          >
            <dt className="flex items-center gap-2 text-[0.7rem] font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
              <Icon className="w-4 h-4 shrink-0 text-gray-400 dark:text-gray-500" aria-hidden="true" />
              {label}
            </dt>
            <dd className="mt-0.5 pl-6 text-sm font-medium text-gray-900 dark:text-white break-words">{req[key]}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

// Digital Foundry's GTA 6 launch analysis, as reported by GTA BOOM (19 Nov 2026) and
// AltChar (18 Nov 2026). Measured console results, not PC requirements.
const GTA6_CONSOLE_PERFORMANCE = [
  { console: 'PS5 Pro', resolution: '1440p, upscaled to near 4K with PSSR, plus ray traced shadows', fps: 'Near locked 30 fps; about 24 fps in the worst explosions' },
  { console: 'PS5', resolution: '1440p, upscaled to 4K', fps: 'Mostly 30 fps; about 23 fps in heavy action' },
  { console: 'Xbox Series X', resolution: '1440p, upscaled to 4K', fps: 'Mostly 30 fps; 20 to 22 fps in the heaviest shootouts' },
  { console: 'Xbox Series S', resolution: '720p, upscaled to about 1080p', fps: 'Mid to upper 20s; about 20 fps or lower in the heaviest action' },
];

function UnannouncedGamePage({ game }: { game: Game }) {
  const short = game.searchName || game.name;
  const pageUrl = `${siteConfig.url}/tools/can-you-run-it/${game.id}`;
  const sourceUrl = game.requirementsSource?.url;
  const maker = game.developer;

  // Only GTA 6 uses this template today. Its console download size is known.
  const isGta6 = game.id === 'gta-6';

  const quickAnswer =
    `${maker} has not published PC system requirements for ${short}. There is no announced PC version at all. ` +
    (isGta6
      ? `${game.name} came out on ${game.platforms.join(' and ')} on ${game.releaseDate}, and as of December 31, 2026 Rockstar has announced nothing for PC. The closest thing to a hint is a set of takedown notices from December 1, in which Take-Two objects to fan made PC builds released "prior to Take-Two's commercial release". `
      : `${game.name} is listed for ${game.platforms.join(' and ')} on ${game.releaseDate}. `) +
    `Every minimum and recommended spec chart you have seen for ${short} on PC is somebody's estimate, including the ones formatted to look official.`;

  const confirmed = [
    { label: 'Release date', value: game.releaseDate },
    { label: 'Announced platforms', value: game.platforms.join(', ') },
    { label: 'PC version', value: 'Not announced' },
    { label: 'PC system requirements', value: 'Not published' },
    { label: 'PC store listing', value: 'None found on Steam, December 31, 2026' },
  ];

  const faqs = [
    {
      question: `What are the ${short} system requirements for PC?`,
      answer: `There are none yet. ${maker} has not published minimum or recommended PC specs for ${short}, because no PC version has been announced. Any chart showing a specific processor, graphics card or memory figure for ${short} on PC was written by a third party working backwards from console hardware. ${maker} publishes real PC specs on its own support site, as it did for Grand Theft Auto V and Red Dead Redemption 2, and nothing exists there for this title.`,
    },
    {
      question: `Is ${short} coming to PC?`,
      answer: `${maker} has not said so. The announced platform list is ${game.platforms.join(' and ')}, with no PC entry. Previous Rockstar titles did reach PC eventually: Grand Theft Auto V arrived on consoles in September 2013 and on PC in April 2015, and Red Dead Redemption 2 arrived on consoles in October 2018 and on PC in November 2019. The gaps were about nineteen months and just over twelve months. That is a pattern from two older games, and ${maker} has not confirmed it will repeat.${isGta6 ? ` The one newer hint is legal wording: Take-Two's December 1, 2026 takedown notices on GitHub object to fan made PC builds released "prior to Take-Two's commercial release". They give no date.` : ''}`,
    },
    {
      question: `When is the ${short} PC release date?`,
      answer: `Unknown. No date, platform listing or preorder exists for a PC version.${isGta6 ? ' If Rockstar repeated the gaps it left with GTA V and Red Dead Redemption 2, a PC version would arrive between late November 2027 and June 2028. That is arithmetic on past releases. An October 2026 GamesBeat report, citing four anonymous sources, said January to March 2027. Rockstar has not confirmed any date or window.' : ''} If anyone offers you a PC key, a beta place or early access for ${short}, treat it as a scam, because there is nothing to sell. Watch ${maker}'s own newswire and support site rather than resellers.`,
    },
    {
      question: `Will my PC run ${short}?`,
      answer: `Nobody can answer that yet, including us, because the target has not been published.${isGta6 ? ' The console versions give one hint: Digital Foundry found the game runs at 1440p and 30 fps on PS5 and Xbox Series X, with no 60 fps mode, so it is a demanding game.' : ''} What you can do is measure your machine against what Rockstar asks for today. Its most recent PC release, Grand Theft Auto V Enhanced, recommends a Core i5-9600K or Ryzen 5 3600, 16 GB of memory and an RTX 3060 or RX 6600 XT, and it requires an SSD even at minimum. A PC that clears that comfortably is in sensible shape.`,
    },
    {
      question: `How much storage will ${short} need?`,
      answer: `${isGta6 ? 'Not published for PC. The console version needs up to 212 GB, so plan for well over 200 GB of free SSD space.' : 'Not published.'} For scale, Red Dead Redemption 2 asks for 150 GB and Grand Theft Auto V Enhanced asks for 105 GB on an SSD.${isGta6 ? '' : ' Planning for at least 150 GB of free SSD space is reasonable.'} Rockstar moved to requiring solid state storage for the Enhanced release, so a mechanical drive is the part of an older build most likely to fall short.`,
    },
    {
      question: `Should I upgrade my PC now for ${short}?`,
      answer: `Not for this game specifically. Buying hardware against a spec sheet that does not exist is how people overspend. If you are upgrading anyway, the safe targets are 16 GB of memory, an SSD with ${isGta6 ? 'well over 200 GB' : '150 GB'} free, and a graphics card at or above the RTX 3060 or RX 6600 XT class, because that is what Rockstar already asks for on its current PC titles.`,
    },
  ];

  const videoGameSchema = {
    '@context': 'https://schema.org',
    '@type': 'VideoGame',
    name: game.name,
    alternateName: short,
    description: game.description,
    url: pageUrl,
    genre: game.genre,
    gamePlatform: game.platforms,
    datePublished: game.releaseDate,
    author: { '@type': 'Organization', name: game.developer },
    publisher: { '@type': 'Organization', name: game.publisher },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(videoGameSchema) }}
      />
      <FAQSchema faqs={faqs} />
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: siteConfig.url },
          { name: 'Tools', url: `${siteConfig.url}/tools` },
          { name: 'Can You Run It', url: `${siteConfig.url}/tools/can-you-run-it` },
          { name: game.name, url: pageUrl },
        ]}
      />

      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white dark:from-gray-950 dark:to-gray-900">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">

          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-gray-500 dark:text-gray-400">
              <li><Link href="/" className="hover:text-purple-600 dark:hover:text-purple-400">Home</Link></li>
              <li aria-hidden="true"><ChevronRight className="w-3.5 h-3.5" /></li>
              <li><Link href="/tools/can-you-run-it" className="hover:text-purple-600 dark:hover:text-purple-400">Can You Run It</Link></li>
              <li aria-hidden="true"><ChevronRight className="w-3.5 h-3.5" /></li>
              <li className="text-gray-900 dark:text-white font-medium">{short}</li>
            </ol>
          </nav>

          <header className="mb-10">
            <div className="flex flex-wrap items-center gap-2 mb-4">
              {game.genre.slice(0, 3).map((g) => (
                <span key={g} className="text-xs font-semibold px-2.5 py-1 rounded-full bg-purple-100 text-purple-700 dark:bg-purple-500/15 dark:text-purple-300">
                  {g}
                </span>
              ))}
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-gray-900 dark:text-white">
              {short} PC System Requirements
            </h1>
            <p className="mt-3 text-lg text-gray-600 dark:text-gray-300">
              What {maker} has actually confirmed, and how to judge your own machine while the real specs do not exist.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-gray-500 dark:text-gray-400">
              <span className="inline-flex items-center gap-1.5">
                <Building2 className="w-4 h-4" aria-hidden="true" />{game.developer}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CalendarDays className="w-4 h-4" aria-hidden="true" />{game.releaseDate}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MonitorSmartphone className="w-4 h-4" aria-hidden="true" />{game.platforms.join(', ')}
              </span>
            </div>
          </header>

          <section
            aria-label="Quick answer"
            className="mb-12 rounded-2xl border border-amber-300 dark:border-amber-500/30 bg-gradient-to-br from-amber-50 to-white dark:from-amber-500/10 dark:to-gray-900 p-6 sm:p-7"
          >
            <p className="text-[0.7rem] font-bold uppercase tracking-[0.16em] text-amber-700 dark:text-amber-300 mb-2">
              Short answer
            </p>
            <p className="text-base sm:text-lg leading-relaxed text-gray-800 dark:text-gray-100">
              {quickAnswer}
            </p>
            {isGta6 && (
              <p className="mt-3 text-sm sm:text-base text-gray-700 dark:text-gray-300">
                For the latest patch, online status, reviews and editions, see our{' '}
                <Link href="/gta-6" className="font-semibold text-purple-700 dark:text-purple-300 underline underline-offset-2">GTA 6 hub</Link>.
              </p>
            )}
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              What {maker} has confirmed
            </h2>
            <div className="overflow-x-auto rounded-2xl border border-gray-200 dark:border-gray-700">
              <table className="w-full text-sm">
                <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                  {confirmed.map((row) => (
                    <tr key={row.label} className="bg-white dark:bg-gray-800/50">
                      <th scope="row" className="text-left font-semibold text-gray-600 dark:text-gray-300 px-5 py-3.5 w-1/2 align-top">
                        {row.label}
                      </th>
                      <td className="px-5 py-3.5 text-gray-900 dark:text-white font-medium">{row.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {sourceUrl && (
              <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">
                Source:{' '}
                <a href={sourceUrl} target="_blank" rel="noopener noreferrer" className="text-purple-600 dark:text-purple-400 underline underline-offset-2">
                  {game.requirementsSource?.label}
                </a>
                . {game.platformNote}
              </p>
            )}
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Why every {short} PC spec chart you have seen is a guess
            </h2>
            <div className="space-y-4 text-gray-700 dark:text-gray-300 leading-relaxed">
              <p>
                Search for {short} system requirements and you will find dozens of tidy tables listing a
                minimum graphics card and a recommended processor. They disagree with each other, which is
                the first clue. None of them can point to a {maker} spec page, because there isn’t one. That is the
                second.
              </p>
              <p>
                {maker} publishes PC specs itself, on its own support site, once a PC build has a date.
                It did that for Grand Theft Auto V and for Red Dead Redemption 2. For this title there is
                no such page, because there is no announced PC version to write one about.
              </p>
              <p>
                The people making those charts are reasoning from the PlayStation 5, which has eight
                Zen 2 cores, sixteen gigabytes of shared memory and a custom solid state drive. That is a
                sensible thing to reason from. It is not a specification, and presenting it as one is how
                readers end up buying a graphics card they did not need.
              </p>
            </div>
          </section>

          {isGta6 && (
            <section className="mb-12" aria-labelledby="console-performance">
              <h2 id="console-performance" className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                How GTA 6 runs on PS5 and Xbox
              </h2>
              <p className="mb-5 text-gray-700 dark:text-gray-300 leading-relaxed">
                The console versions give us measured performance to look at. These figures come from Digital Foundry&rsquo;s launch analysis. Every version targets 30 fps, and none has a 60 fps or 40 fps mode. When Digital Foundry compared the launch version with the November 23 update on PS5 Pro, PS5 and Xbox Series X, image quality and performance were the same.
              </p>
              <div className="overflow-x-auto rounded-2xl border border-gray-200 dark:border-gray-700">
                <table className="table-stack table-stack--block w-full text-sm">
                  <thead className="bg-gray-50 dark:bg-gray-800">
                    <tr>
                      <th scope="col" className="text-left font-semibold text-gray-700 dark:text-gray-200 px-5 py-3">Console</th>
                      <th scope="col" className="text-left font-semibold text-gray-700 dark:text-gray-200 px-5 py-3">Resolution</th>
                      <th scope="col" className="text-left font-semibold text-gray-700 dark:text-gray-200 px-5 py-3">Frame rate</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                    {GTA6_CONSOLE_PERFORMANCE.map((row) => (
                      <tr key={row.console} className="bg-white dark:bg-gray-800/50 align-top">
                        <th scope="row" className="px-5 py-4 text-left font-semibold text-gray-900 dark:text-white">{row.console}</th>
                        <td data-label="Resolution" className="px-5 py-4 text-gray-700 dark:text-gray-300">{row.resolution}</td>
                        <td data-label="Frame rate" className="px-5 py-4 text-gray-700 dark:text-gray-300">{row.fps}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="mt-5 space-y-4 text-gray-700 dark:text-gray-300 leading-relaxed">
                <p>
                  What this means for PC is our reading, not a Rockstar spec. A PS5 has an eight core Zen 2 processor and an AMD graphics chip rated at 10.3 teraflops, and it still runs GTA 6 at 1440p and 30 fps. When a PC version arrives, expect it to ask for more than the RTX 3060 class card Rockstar recommends for Grand Theft Auto V Enhanced today, especially if you want 60 fps.
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Sources:{' '}
                  <a href="https://www.gtaboom.com/digital-foundry-finds-that-gta-6-indeed-runs-best-on-ps5-pro-b72f" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">GTA BOOM on Digital Foundry&rsquo;s console analysis</a>,{' '}
                  <a href="https://www.gtaboom.com/digital-foundry-says-the-gta-6-patch-downgrade-was-just-the-weather-7ddb" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">its report on the patch comparison</a>{' '}and{' '}
                  <a href="https://www.altchar.com/game-news/gta-vi-dips-as-low-as-23fps-on-base-ps5-in-heavy-action-digital-foundry-finds-aJybE7x7IsZa" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">AltChar on the PS5 and PS5 Pro results</a>, November 18 to December 2, 2026.
                </p>
              </div>
            </section>
          )}

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              What {maker} really asks for on PC today
            </h2>
            <p className="mb-5 text-gray-700 dark:text-gray-300 leading-relaxed">
              These are published specs from {maker}&rsquo;s own support pages. They are the closest thing to
              evidence available, and they are worth more than any prediction chart.
            </p>
            <div className="overflow-x-auto rounded-2xl border border-gray-200 dark:border-gray-700">
              <table className="table-stack table-stack--block w-full text-sm">
                <thead className="bg-gray-50 dark:bg-gray-800">
                  <tr>
                    <th scope="col" className="text-left font-semibold text-gray-700 dark:text-gray-200 px-5 py-3">Title</th>
                    <th scope="col" className="text-left font-semibold text-gray-700 dark:text-gray-200 px-5 py-3">Minimum</th>
                    <th scope="col" className="text-left font-semibold text-gray-700 dark:text-gray-200 px-5 py-3">Recommended</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                  {ROCKSTAR_PC_BASELINES.map((b) => (
                    <tr key={b.game} className="bg-white dark:bg-gray-800/50 align-top">
                      <th scope="row" className="px-5 py-4 text-left font-normal">
                        <a href={b.source} target="_blank" rel="noopener noreferrer" className="font-semibold text-purple-700 dark:text-purple-300 underline underline-offset-2">
                          {b.game}
                        </a>
                        <span className="block text-xs text-gray-500 dark:text-gray-400 mt-0.5">PC release {b.year}</span>
                      </th>
                      <td data-label="Minimum" className="px-5 py-4 text-gray-700 dark:text-gray-300">{b.minimum}</td>
                      <td data-label="Recommended" className="px-5 py-4 text-gray-700 dark:text-gray-300">{b.recommended}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              What that tells you, and what it does not
            </h2>
            <div className="space-y-4 text-gray-700 dark:text-gray-300 leading-relaxed">
              <p>
                Read across those two rows and the direction is clear. In 2019 Rockstar asked for 8 GB of
                memory and a GTX 770 at minimum. By 2025 the minimum had moved to a GTX 1630 with a
                mandatory SSD, and the recommendation had moved to an RTX 3060 with 16 GB of memory.
              </p>
              <p>
                A build that meets the Grand Theft Auto V Enhanced recommendation is therefore a
                defensible preparation target. It is what Rockstar recommends for its most recent PC release,
                which came out in March 2025.
              </p>
              <p className="rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/60 px-5 py-4">
                To be explicit about what this is: reasoning from Rockstar&rsquo;s published history, not a
                specification. When Rockstar announces a PC version, the real numbers will replace this
                section and they may sit above or below it.
              </p>
            </div>
          </section>

          <section className="mb-12 rounded-2xl border border-purple-200 dark:border-purple-500/30 bg-purple-50/60 dark:bg-purple-500/5 p-6 sm:p-7">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
              Check where your PC stands right now
            </h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-5">
              You cannot test against {short} yet, but you can test against the Rockstar titles that do
              have published specs. Run your machine against Grand Theft Auto V or Red Dead Redemption 2
              in our free checker and you will see exactly which component is closest to falling short.
              That is the component to spend money on, whenever the real requirements arrive.
            </p>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-5">
              For a frame rate, the{' '}
              <Link href="/tools/fps-calculator#game=gta-5" className="font-medium text-purple-700 dark:text-purple-300 underline underline-offset-2">FPS Calculator</Link>{' '}
              shows what your graphics card gets in GTA 5 Enhanced at maximum settings with ray tracing, based on
              published benchmark results. {short} is a newer and much bigger game, so expect it to ask more of your card than that.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/tools/can-you-run-it"
                className="inline-flex items-center gap-2 rounded-xl bg-purple-600 hover:bg-purple-700 px-5 py-3 text-sm font-semibold text-white transition-colors"
              >
                Check my PC free <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/tools/can-you-run-it/gta-5"
                className="inline-flex items-center gap-2 rounded-xl border border-purple-300 dark:border-purple-500/40 px-5 py-3 text-sm font-semibold text-purple-700 dark:text-purple-300 hover:bg-purple-100/60 dark:hover:bg-purple-500/10 transition-colors"
              >
                GTA V Enhanced requirements
              </Link>
              <Link
                href="/tools/can-you-run-it/red-dead-redemption-2"
                className="inline-flex items-center gap-2 rounded-xl border border-purple-300 dark:border-purple-500/40 px-5 py-3 text-sm font-semibold text-purple-700 dark:text-purple-300 hover:bg-purple-100/60 dark:hover:bg-purple-500/10 transition-colors"
              >
                Red Dead Redemption 2 requirements
              </Link>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Frequently asked questions
            </h2>
            <div className="space-y-3">
              {faqs.map((f) => (
                <details
                  key={f.question}
                  className="group rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800/50 px-5 py-4"
                >
                  <summary className="cursor-pointer list-none font-semibold text-gray-900 dark:text-white flex items-center justify-between gap-4">
                    {f.question}
                    <ChevronRight className="w-4 h-4 shrink-0 text-gray-400 transition-transform group-open:rotate-90" aria-hidden="true" />
                  </summary>
                  <p className="mt-3 text-gray-700 dark:text-gray-300 leading-relaxed">{f.answer}</p>
                </details>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Games you can check today
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {relatedGames(game)
                .filter((g) => g.requirementsStatus !== 'unannounced')
                .map((g) => (
                  <div
                    key={g.id}
                    className="group relative rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800/50 px-4 py-3.5 hover:border-purple-300 dark:hover:border-purple-500/40 hover:shadow-sm transition-all focus-within:ring-2 focus-within:ring-purple-500"
                  >
                    <p className="font-semibold text-gray-900 dark:text-white group-hover:text-purple-700 dark:group-hover:text-purple-300 truncate">
                      <Link href={`/tools/can-you-run-it/${g.id}`} className="after:absolute after:inset-0 after:rounded-xl focus-visible:outline-none">
                        {g.name}
                      </Link>
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5 truncate">
                      {g.genre[0]} · {g.releaseDate}
                    </p>
                  </div>
                ))}
            </div>
          </section>

        </div>
      </div>
    </>
  );
}

const CARD_GROUPS: { fit: Fit; label: string; dot: string }[] = [
  { fit: 'recommended', label: 'Meets the recommended spec', dot: 'bg-emerald-500' },
  { fit: 'minimum', label: 'Meets the minimum only', dot: 'bg-sky-500' },
  { fit: 'borderline', label: 'Too close to call', dot: 'bg-amber-500' },
  { fit: 'below', label: 'Below the minimum', dot: 'bg-rose-500' },
];

/** One or two sentences that answer the heading, worked out from the sorted cards. */
function cardAnswer(short: string, groups: Record<Fit, string[]>): string {
  // The groups list the slowest card of each brand first.
  const slowest = (fits: Fit[], brand: string) => {
    const name = fits.flatMap((f) => groups[f]).find((n) => n.startsWith(brand));
    return name ? shortName(name) : null;
  };
  const pair = (fits: Fit[], joiner: string) => [slowest(fits, 'NVIDIA'), slowest(fits, 'AMD')].filter(Boolean).join(joiner);

  if (groups.below.length === 0 && groups.borderline.length === 0) {
    return groups.minimum.length === 0
      ? `Almost any PC graphics from the last decade. Every common card on our list is at least as fast as the recommended spec for ${short}.`
      : `Every common card on our list meets the minimum for ${short}. For the recommended spec, start at the ${pair(['recommended'], ' or ')}.`;
  }
  const rec = pair(['recommended'], ', ');
  const min = pair(['minimum', 'recommended'], ' and ');
  const fastestBelow = groups.below.filter((n) => n.startsWith('NVIDIA')).pop() ?? groups.below[groups.below.length - 1];
  return [
    rec ? `For the recommended spec, aim for the ${rec} or anything faster.` : '',
    `The slowest common cards that meet the minimum are the ${min}.`,
    !fastestBelow ? '' : fastestBelow.startsWith('Intel') ? 'Intel Iris Xe laptop graphics fall short.' : `The ${shortName(fastestBelow)} falls short.`,
  ].filter(Boolean).join(' ');
}

/** What the published memory figure means for an 8 GB or 16 GB PC. Empty when none is given. */
function memoryAnswer(short: string, game: Game): string {
  if (!/^\d+ GB/.test(game.minimumRequirements.memory)) return '';
  const min = parseRequirement(game.minimumRequirements.memory);
  const rec =
    game.recommendedPublished !== false && /^\d+ GB/.test(game.recommendedRequirements.memory)
      ? parseRequirement(game.recommendedRequirements.memory)
      : null;
  if (min > 8) {
    return `Memory matters too: ${short} needs ${min} GB at minimum, so a PC with 8 GB misses the spec whatever card it has.${rec && rec > 16 ? ` The recommended spec asks for ${rec} GB.` : ''}`;
  }
  if (rec && rec > 8) return `On memory, 8 GB is enough for the minimum, and the recommended spec asks for ${rec} GB.`;
  return `On memory, 8 GB is enough${rec ? ' for the recommended spec' : ''}.`;
}

export default async function GamePage({ params }: GamePageProps) {
  const { game: id } = await params;
  const game = getGame(id);
  if (!game) notFound();

  if (game.requirementsStatus === 'unannounced') {
    return <UnannouncedGamePage game={game} />;
  }

  const min = game.minimumRequirements;
  const rec = game.recommendedRequirements;
  const hasRecommended = game.recommendedPublished !== false;
  // Storage is only quoted as a size when the publisher actually gives one.
  const storageSize = /^\d/.test(min.storage) ? min.storage.replace(' available space', '') : null;

  // The publisher's recommended processor and card, opened in the bottleneck
  // calculator. Only when both name a part we have figures for.
  const recCpu = hasRecommended ? matchHardware(rec.processor, 'cpu') : null;
  const recGpu = hasRecommended ? matchHardware(rec.graphics, 'gpu') : null;
  const fpsData = gameById(game.id);
  const recPairHref =
    recCpu && recGpu ? `/tools/bottleneck-calculator#cpu=${slugify(recCpu.name)}&gpu=${slugify(recGpu.name)}&res=1080p` : null;

  const quickAnswer = (
    game.quickAnswer ||
    `To run ${game.name} at minimum settings you need an ${min.processor.split('/')[0].trim()} or better, ` +
      `${min.memory.replace(' RAM', '')} of memory, and graphics at least as fast as the ${min.graphics.split('/')[0].trim()}. ` +
      (hasRecommended
        ? `For comfortable frame rates, aim for the ${rec.graphics.split('/')[0].trim()} with ${rec.memory.replace(' RAM', '')} of memory. `
        : '') +
      (storageSize ? `Set aside ${storageSize} of drive space.` : '')).trim();

  const short = game.searchName ?? game.name;
  const cards = commonCardsFor(game);
  const cardSummary = cards ? cardAnswer(short, cards.groups) : null;
  const memorySummary = memoryAnswer(short, game);

  const related = relatedGames(game);

  const videoGameSchema = {
    '@context': 'https://schema.org',
    '@type': 'VideoGame',
    name: game.name,
    description: game.description,
    url: `${siteConfig.url}/tools/can-you-run-it/${game.id}`,
    genre: game.genre,
    gamePlatform: game.platforms,
    applicationCategory: 'Game',
    author: { '@type': 'Organization', name: game.developer },
    publisher: { '@type': 'Organization', name: game.publisher },
    processorRequirements: min.processor,
    memoryRequirements: min.memory,
    storageRequirements: min.storage,
    operatingSystem: min.os,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(videoGameSchema) }}
      />
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: siteConfig.url },
          { name: 'Tools', url: `${siteConfig.url}/tools` },
          { name: 'Can You Run It', url: `${siteConfig.url}/tools/can-you-run-it` },
          { name: game.name, url: `${siteConfig.url}/tools/can-you-run-it/${game.id}` },
        ]}
      />

      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white dark:from-gray-950 dark:to-gray-900">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">

          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-gray-500 dark:text-gray-400">
              <li><Link href="/" className="hover:text-purple-600 dark:hover:text-purple-400">Home</Link></li>
              <li aria-hidden="true"><ChevronRight className="w-3.5 h-3.5" /></li>
              <li><Link href="/tools/can-you-run-it" className="hover:text-purple-600 dark:hover:text-purple-400">Can You Run It</Link></li>
              <li aria-hidden="true"><ChevronRight className="w-3.5 h-3.5" /></li>
              <li className="text-gray-900 dark:text-white font-medium">{game.name}</li>
            </ol>
          </nav>

          <header className="mb-10">
            <div className="flex flex-wrap items-center gap-2 mb-4">
              {game.genre.slice(0, 3).map((g) => (
                <span key={g} className="text-xs font-semibold px-2.5 py-1 rounded-full bg-purple-100 text-purple-700 dark:bg-purple-500/15 dark:text-purple-300">
                  {g}
                </span>
              ))}
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-gray-900 dark:text-white">
              Can You Run {game.name}?
            </h1>
            <p className="mt-3 text-lg text-gray-600 dark:text-gray-300">
              {hasRecommended
                ? 'Minimum and recommended PC requirements, side by side, with a free check against your own hardware.'
                : 'The official PC requirements, with a free check against your own hardware.'}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-gray-500 dark:text-gray-400">
              <span className="inline-flex items-center gap-1.5">
                <Building2 className="w-4 h-4" aria-hidden="true" />{game.developer}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CalendarDays className="w-4 h-4" aria-hidden="true" />{game.upcoming ? 'Coming' : 'Released'} {game.releaseDate}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MonitorSmartphone className="w-4 h-4" aria-hidden="true" />{game.platforms.join(', ')}
              </span>
            </div>
          </header>

          <section
            aria-label="Quick answer"
            className="mb-12 rounded-2xl border border-purple-200 dark:border-purple-500/30 bg-gradient-to-br from-purple-50 to-white dark:from-purple-500/10 dark:to-gray-900 p-6 sm:p-7"
          >
            <p className="text-[0.7rem] font-bold uppercase tracking-[0.16em] text-purple-700 dark:text-purple-300 mb-2">
              Quick answer
            </p>
            <p className="text-base sm:text-lg leading-relaxed text-gray-800 dark:text-gray-100">
              {quickAnswer}
            </p>
            <a
              href="#check-your-pc"
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-purple-600 hover:bg-purple-700 px-5 py-3 text-sm font-semibold text-white transition-colors"
            >
              Check your own PC <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </section>

          {game.id === 'gta-5' && (
            <aside
              aria-label="GTA 6"
              className="-mt-6 mb-12 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800/50 px-5 py-4 sm:px-6"
            >
              <p className="text-sm sm:text-base text-gray-700 dark:text-gray-300 leading-relaxed">
                <span className="font-semibold text-gray-900 dark:text-white">GTA 6 is out</span> on PS5 and Xbox, but not on PC. See{' '}
                <Link href="/gta-6" className="font-medium text-purple-700 dark:text-purple-300 underline underline-offset-2">GTA 6 reviews, performance and PC status</Link>{' '}
                and the{' '}
                <Link href="/tools/can-you-run-it/gta-6" className="font-medium text-purple-700 dark:text-purple-300 underline underline-offset-2">likely GTA 6 PC requirements</Link>, based on what Rockstar asks for today.
              </p>
            </aside>
          )}

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              {game.name} system requirements
            </h2>
            <div className="grid md:grid-cols-2 gap-5">
              <SpecCard
                title="Minimum"
                note="The game launches and runs, usually at low settings"
                req={min}
                accent="slate"
              />
              {hasRecommended ? (
                <SpecCard
                  title="Recommended"
                  note="Comfortable frame rates at higher settings"
                  req={rec}
                  accent="brand"
                />
              ) : (
                <div className="rounded-2xl border border-dashed border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800/50 p-6 sm:p-7 h-full">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Recommended</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                    {game.recommendedMissingText ||
                      `${game.developer} does not publish a recommended spec for ${game.name}. The minimum is the only official figure, so we show nothing here rather than an estimate dressed up as an official number.`}
                  </p>
                </div>
              )}
            </div>
            {(game.requirementsNote || game.requirementsSource) && (
              <div className="mt-5 space-y-2 text-sm text-gray-600 dark:text-gray-400">
                {game.requirementsNote && <p>{game.requirementsNote}</p>}
                {game.requirementsSource && (
                  <p>
                    Source:{' '}
                    <a
                      href={game.requirementsSource.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-purple-600 dark:text-purple-400 underline underline-offset-2"
                    >
                      {game.requirementsSource.label}
                    </a>
                    {game.requirementsCheckedOn ? `, checked ${game.requirementsCheckedOn}.` : '.'}
                  </p>
                )}
              </div>
            )}
            {recPairHref && recCpu && recGpu && (
              <p className="mt-4 text-sm text-gray-600 dark:text-gray-400">
                Is the recommended {shortName(recCpu.name)} a good match for the {shortName(recGpu.name)}?{' '}
                <Link href={recPairHref} className="font-medium text-purple-700 dark:text-purple-300 underline underline-offset-2">
                  Check the pair in the bottleneck calculator
                </Link>
                .
              </p>
            )}
          </section>

          {cards && cardSummary && (
            <section className="mb-12" aria-labelledby="cards-heading">
              <h2 id="cards-heading" className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                Which graphics cards can run {short}?
              </h2>
              <p className="mb-5 text-gray-700 dark:text-gray-300 leading-relaxed">
                {cardSummary} {memorySummary}
              </p>
              <dl className="overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-700 divide-y divide-gray-100 dark:divide-gray-700 bg-white dark:bg-gray-800/50">
                {CARD_GROUPS.filter(({ fit }) => cards.groups[fit].length > 0).map(({ fit, label, dot }) => (
                  <div key={fit} className="grid gap-1.5 px-5 py-4 sm:grid-cols-[13rem_1fr] sm:gap-5">
                    <dt className="flex items-center gap-2.5 text-sm font-semibold text-gray-900 dark:text-white">
                      <span aria-hidden="true" className={`h-2.5 w-2.5 shrink-0 rounded-full ${dot}`} />
                      {fit === 'minimum' && !cards.hasRecommended ? 'Meets the published spec' : label}
                    </dt>
                    <dd className="text-sm leading-relaxed text-gray-700 dark:text-gray-300">
                      {cards.groups[fit].map(shortName).join(', ')}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-3 text-xs leading-relaxed text-gray-500 dark:text-gray-400">
                How we sorted them: each card&apos;s average 1080p speed next to the cards {game.developer} names above. Speeds come from
                Tom&apos;s Hardware testing where the card was tested and from our own estimate where it was not, so this is a
                guide and not a benchmark of {short}. Laptop versions of these cards are slower than the desktop ones.
              </p>
            </section>
          )}

          {ASKED[game.id]?.map((s) => (
            <section key={s.id} className="mb-12" aria-labelledby={`asked-${s.id}`}>
              <h2 id={`asked-${s.id}`} className="scroll-mt-24 text-2xl font-bold text-gray-900 dark:text-white mb-3">{s.q}</h2>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">{s.a}</p>
            </section>
          ))}

          <section id="check-your-pc" className="mb-12 scroll-mt-24" aria-labelledby="check-heading">
            <h2 id="check-heading" className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Check your own PC
            </h2>
            {!cards && memorySummary && (
              <p className="mb-5 text-gray-700 dark:text-gray-300 leading-relaxed">{memorySummary}</p>
            )}
            <QuickPcCheck games={[{ id: game.id, name: game.name, short: game.searchName ?? null }]} />
            <p className="mt-3 text-sm text-gray-600 dark:text-gray-400">
              See{' '}
              <Link href="/tools/can-you-run-it#how-the-score-works" className="text-purple-700 dark:text-purple-300 underline underline-offset-2">how the check works</Link>
              {fpsData ? '' : (
                <>
                  , or use the{' '}
                  <Link href="/tools/fps-calculator" className="text-purple-700 dark:text-purple-300 underline underline-offset-2">FPS Calculator</Link>{' '}
                  for your average across 11 demanding games. We have no benchmark results for {short} itself yet
                </>
              )}
              .
            </p>
          </section>

          {game.pcNotes && game.pcNotes.length > 0 && (
            <section className="mb-12" aria-labelledby="pc-notes-heading">
              <h2 id="pc-notes-heading" className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                {game.searchName ?? game.name} on PC: what to know
              </h2>
              <ul className="space-y-4">
                {game.pcNotes.map((n) => (
                  <li key={n.text} className="rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800/50 px-5 py-4">
                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed">{n.text}</p>
                    <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
                      Source:{' '}
                      <a href={n.source.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
                        {n.source.label}
                      </a>
                      , {n.source.date}
                    </p>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {fpsData && (
            <section className="mb-12" aria-labelledby="fps-heading">
              <h2 id="fps-heading" className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                How many FPS in {game.searchName ?? game.name}?
              </h2>
              <p className="mb-5 text-gray-700 dark:text-gray-300 leading-relaxed">
                Average frame rate{fpsData.lowShare.gpu !== null ? ' and 1% low' : ''} from Tom&apos;s Hardware testing on a {shortName(TEST_CPU)}. Settings: {fpsData.settings}.
                {fpsData.rayTracing ? ' Cards without ray tracing hardware were not tested here.' : ''} Lower settings run faster, and the calculator below scales these results to your own processor and graphics card.
              </p>
              <div className="overflow-x-auto rounded-2xl border border-gray-200 dark:border-gray-700">
                <table className="w-full text-left text-sm">
                  <thead className="bg-gray-50 dark:bg-gray-800 text-[12px] uppercase tracking-[0.08em] text-gray-500 dark:text-gray-400">
                    <tr>
                      <th scope="col" className="px-3 py-3 font-medium sm:px-4">Card</th>
                      {['1080p', '1440p', '4K'].map((x) => (
                        <th key={x} scope="col" className="px-2 py-3 text-right font-medium sm:px-4">{x}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                    {FPS_CARDS.map((c) => (
                      <tr key={c}>
                        <th scope="row" className="px-3 py-2.5 font-medium text-gray-900 dark:text-white sm:px-4">{shortName(c)}</th>
                        {fpsData.measured[c].map(([avg, low], i) => (
                          <td key={i} className="px-2 py-2.5 text-right font-mono tabular-nums text-gray-900 dark:text-gray-100 sm:px-4">
                            {Math.round(avg)}
                            {fpsData.lowShare.gpu !== null && <span className="block whitespace-nowrap text-[11px] text-gray-500 dark:text-gray-400 sm:text-[12px]">1% low {Math.round(low)}</span>}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
                Source: Tom&apos;s Hardware GPU benchmarks hierarchy, per game results, read {FPS_DATE}.
                {fpsData.lowShare.gpu === null ? ' 1% lows are left out because they swung too much between cards in this test.' : ''}
                {fpsData.fpsCap ? ` The game stops at ${fpsData.fpsCap} fps.` : ''}
              </p>
              <Link
                href={`/tools/fps-calculator#game=${game.id}`}
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-gray-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-gray-800 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-100"
              >
                Estimate {game.searchName ?? game.name} FPS for your PC <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </section>
          )}

          <section>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Check another game
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {related.map((g) => (
                <div
                  key={g.id}
                  className="group relative rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800/50 px-4 py-3.5 hover:border-purple-300 dark:hover:border-purple-500/40 hover:shadow-sm transition-all focus-within:ring-2 focus-within:ring-purple-500"
                >
                  <p className="font-semibold text-gray-900 dark:text-white group-hover:text-purple-700 dark:group-hover:text-purple-300 truncate">
                    <Link href={`/tools/can-you-run-it/${g.id}`} className="after:absolute after:inset-0 after:rounded-xl focus-visible:outline-none">
                      {g.name}
                    </Link>
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5 truncate">
                    {g.genre[0]} · {g.releaseDate}
                  </p>
                </div>
              ))}
            </div>
          </section>

        </div>
      </div>
    </>
  );
}
