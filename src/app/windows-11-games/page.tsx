import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Download } from 'lucide-react';
import { ArticleSchema, BreadcrumbSchema, DatasetSchema } from '@/components/seo/SchemaMarkup';
import { siteAuthor } from '@/data/authors';
import { siteConfig } from '@/data/config';
import {
  CHANGE_LOG, CSV_PATH, LAST_CHECKED, PAGE_PATH, REVIEWS_COUNTED_ON, STEAM_SURVEY, UPDATED_ON, WINDOWS_10_REVIEWS,
  pickCount, steamUrl, trackedGames, trackerCounts, type ReviewCount, type TrackedGame,
} from '@/data/windows-11-games';
import TrackerClient from './TrackerClient';

/* Every number and list of names in the copy comes from the data file, so an
   update there cannot leave the text behind. */
const { total, eleven, ten, unpublished } = trackerCounts;
const named = eleven + ten;
const needs11 = trackedGames.filter((g) => g.windows === '11');
const onSteam = trackedGames.filter((g) => g.steamId).length;
const wishlist = trackedGames.filter((g) => g.pick === 'wishlist');
const wishlistNamed = wishlist.filter((g) => g.windows !== 'unpublished').length;
const wishlist11 = wishlist.filter((g) => g.windows === '11').length;
const biggest = [...trackedGames].filter((g) => g.storageGb !== null).sort((a, b) => b.storageGb! - a.storageGb!)[0];

const count = (n: number) => n.toLocaleString('en-US');
const inWords = (n: number) => ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'][n] ?? count(n);
const percent = (part: number, whole: number) => Math.round((part / whole) * 100);
const sum = (of: (g: ReviewCount) => number) => WINDOWS_10_REVIEWS.reduce((n, g) => n + of(g), 0);
/** Share of each game's reviews that name Windows 10 or 11. */
const attached = WINDOWS_10_REVIEWS.map((g) => percent(g.reviews10 + g.reviews11, g.allReviews));
const nioh = WINDOWS_10_REVIEWS.find((g) => g.name === 'Nioh 3')!;

const day = (iso: string, year = true) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-US', { month: 'long', day: 'numeric', ...(year && { year: 'numeric' }), timeZone: 'UTC' });
const listOf = (items: ReactNode[]) =>
  items.map((item, i) => (
    <span key={i}>{i === 0 ? '' : i === items.length - 1 ? ' and ' : ', '}{item}</span>
  ));

const reviews10 = sum((g) => g.reviews10);
const released = inWords(WINDOWS_10_REVIEWS.length);
const Released = released[0].toUpperCase() + released.slice(1);

const TITLE = 'Games That Require Windows 11: Do They Run on Windows 10?';
const DESCRIPTION = `${Released} released games list Windows 11, yet ${count(reviews10)} Steam reviews came from Windows 10 PCs. See each game, plus every 2027 PC game we track.`;
const URL = `${siteConfig.url}${PAGE_PATH}`;
const PUBLISHED_ON = '2026-12-31';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  authors: [{ name: siteAuthor.name, url: `${siteConfig.url}/about` }],
  alternates: { canonical: URL },
  openGraph: {
    title: TITLE, description: DESCRIPTION, url: URL, type: 'article', siteName: siteConfig.name,
    publishedTime: `${PUBLISHED_ON}T00:00:00+00:00`, modifiedTime: `${UPDATED_ON}T00:00:00+00:00`,
  },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, creator: '@developersmatrix' },
};

const SOURCES = {
  witcher: 'https://support.cdprojektred.com/en/witcher-3/pc/sp-technical/issue/3000/updated-pc-requirements-for-the-witcher-3-wild-hunt',
  pragmata: 'https://steamcommunity.com/app/3357650/discussions/0/686365984769044789/',
  requiem: 'https://steamcommunity.com/app/3764200/discussions/0/797842431111336572/',
  reviewApi: 'https://partner.steamgames.com/doc/webapi/IUserReviewsService',
  refunds: 'https://store.steampowered.com/steam_refunds',
  esu: 'https://www.microsoft.com/en-us/windows/extended-security-updates',
  win11: 'https://www.microsoft.com/en-us/windows/windows-11-specifications',
  nvidia: 'https://www.igorslab.de/en/nvidia-ends-regular-windows-10-drivers-geforce-graphics-cards-october-2026/',
  eaSecureBoot: 'https://help.ea.com/en/articles/technical-issues/secure-boot/',
  eaTpm: 'https://help.ea.com/en/articles/technical-issues/tpm-2-0/',
  bf6: 'https://www.ea.com/en/games/battlefield/battlefield-6/news/secure-boot-information',
  cod: 'https://support.activision.com/articles/trusted-platform-module-and-secure-boot',
  valorant: 'https://support.riotgames.com/en-us/valorant/support-tools/minimum-recommended-pc-specs',
  valorantPatch: 'https://playvalorant.com/en-us/news/game-updates/valorant-patch-notes-13-11/',
  pcGamer: 'https://www.pcgamer.com/games/new-pc-games-2027/',
  wishlist: 'https://store.steampowered.com/search/?filter=popularwishlist&os=win',
  arab: 'https://arabhardware.net/en/articles/pc-requirements-2027-games',
};

const link = 'font-medium text-slate-900 underline decoration-slate-400 underline-offset-4 hover:decoration-slate-900';

function Src({ href, children }: { href: string; children: ReactNode }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" className={link}>{children}</a>;
}

function GameLink({ game }: { game: TrackedGame }) {
  return <a href={`#${game.id}`} className={link}>{game.name}</a>;
}

const byName = (name: string) => WINDOWS_10_REVIEWS.find((g) => g.name === name)!;
const requiem = byName('Resident Evil Requiem');
const pragmata = byName('Pragmata');
const silentHill = byName('Silent Hill f');

/* One answer for each game people ask about. Say what the maker lists, what the
   reviews show and any known trouble. Never promise that a game will run. */
const GAME_ANSWERS: { q: string; a: ReactNode }[] = [
  {
    q: 'Does Resident Evil Requiem run on Windows 10?',
    a: <>For many people it does, without support. Capcom lists Windows 11. {count(requiem.reviews10)} Steam reviews came from Windows 10 PCs, {count(requiem.over2h)} of them after two hours of play or more, and {percent(requiem.liked10, requiem.reviews10)}% recommend it. In one <Src href={SOURCES.requiem}>Steam forum thread</Src> from April, a player said it ran great on Windows 10 until it began to crash, while another reported nearly 50 hours there without one. The parts it needs are on our <Link href="/tools/can-you-run-it/resident-evil-requiem" className={link}>Resident Evil Requiem page</Link>.</>,
  },
  {
    q: 'Does Pragmata run on Windows 10?',
    a: <>Often, going by {count(pragmata.reviews10)} reviews from Windows 10 PCs, {percent(pragmata.liked10, pragmata.reviews10)}% of them positive. Capcom lists Windows 11 here too. In one Steam forum thread about the <Src href={SOURCES.pragmata}>demo</Src>, ten people said it worked on Windows 10 and three said it did not.</>,
  },
  {
    q: 'Does Silent Hill f run on Windows 10?',
    a: <>Konami lists Windows 11. {count(silentHill.reviews10)} reviews came from Windows 10 PCs and {percent(silentHill.liked10, silentHill.reviews10)}% recommend it, close to the {percent(silentHill.liked11, silentHill.reviews11)}% on Windows 11.</>,
  },
  {
    q: 'Does Nioh 3 run on Windows 10?',
    a: <>This is the one to be careful with. Only {percent(nioh.liked10, nioh.reviews10)}% of its Windows 10 reviewers recommend it, against {percent(nioh.liked11, nioh.reviews11)}% on Windows 11. PCs that stayed on Windows 10 may have older parts too, so we cannot say Windows is the reason.</>,
  },
  {
    q: 'Does The Witcher 3 Remastered run on Windows 10?',
    a: <>We cannot give you a yes. The Remaster came out on September 29, 2026, and CD Projekt Red no longer officially supports Windows 10. Its support page says that <Src href={SOURCES.witcher}>does not mean the game will stop running</Src> there with the next update, but it no longer tests on Windows 10 and cannot guarantee that the game works. Steam reviews from Windows 10 players say both that it works and that it does not. If it fails, the same page says you can go back to version 4.04 or the older Classic 1.32, depending on your platform.</>,
  },
];

/* Games already out that check Secure Boot or TPM. Publisher pages only. */
const LOCKED = [
  {
    game: 'Battlefield 6',
    ten: 'Secure Boot and TPM 2.0',
    eleven: 'Secure Boot and TPM 2.0',
    sources: [['EA on Secure Boot', SOURCES.bf6], ['EA Help on TPM', SOURCES.eaTpm]],
  },
  {
    game: 'Call of Duty: Modern Warfare 4, Black Ops 7 and Warzone',
    ten: 'Secure Boot, TPM 2.0 and version 22H2',
    eleven: 'Secure Boot and TPM 2.0',
    sources: [['Activision Support', SOURCES.cod]],
  },
  {
    game: 'Valorant',
    ten: 'Secure Boot and TPM 2.0 from Ascendant rank up, since December 11, 2026. Riot Support lists Korea as an exception. More ranks follow in early 2027.',
    eleven: 'Secure Boot and TPM 2.0 at every rank',
    sources: [['Riot Support', SOURCES.valorant], ['Patch notes 13.11', SOURCES.valorantPatch]],
  },
];

function H2({ id, children }: { id: string; children: ReactNode }) {
  return <h2 id={id} className="scroll-mt-24 text-balance text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">{children}</h2>;
}

export default function Windows11GamesPage() {
  return (
    <>
      <ArticleSchema
        headline={TITLE}
        description={DESCRIPTION}
        author={siteAuthor.name}
        datePublished={PUBLISHED_ON}
        dateModified={UPDATED_ON}
        image={`${URL}/opengraph-image`}
        url={URL}
        articleSection="PC gaming"
      />
      <BreadcrumbSchema items={[{ name: 'Home', url: siteConfig.url }, { name: 'Games that require Windows 11', url: URL }]} />
      <DatasetSchema
        name="2027 PC games by minimum Windows version"
        description={`${total} PC games due in 2027 with the Windows version, storage, memory and SSD rule on their Steam listing, and the date each listing was read.`}
        url={URL}
        creator={siteConfig.name}
        datePublished={PUBLISHED_ON}
        variableMeasured={['Lowest Windows version', 'Storage in GB', 'Memory in GB', 'SSD requirement', 'Release date']}
        measurementMethod="Read from each game's Steam store listing"
        temporalCoverage="2027"
        downloadUrl={`${siteConfig.url}${CSV_PATH}`}
        keywords={['Windows 11 games', 'Windows 10 gaming', '2027 PC games', 'PC system requirements']}
      />

      <div className="relative isolate bg-[#f3f4f8]">
        <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-[56rem] overflow-clip">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(15,23,42,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,23,42,0.06)_1px,transparent_1px)] [background-size:44px_44px] [mask-image:linear-gradient(to_bottom,black,transparent)]" />
        </div>

        <div className="mx-auto max-w-7xl px-4 pb-20 pt-10 sm:px-6 sm:pt-16 lg:px-8">
          <header className="grid gap-x-12 gap-y-6 lg:grid-cols-[1.05fr_1fr]">
            <h1 className="text-balance text-4xl font-semibold leading-[1.05] tracking-tight text-slate-900 sm:text-6xl">
              Games That Require Windows 11: Do They Run on Windows 10?
            </h1>
            <div>
              <p className="text-lg leading-relaxed text-slate-700">
                Many do, though no publisher promises it. {Released} released games we checked list Windows 11 as the minimum, and {count(reviews10)} of their Steam reviews came from Windows 10 PCs.
              </p>
              <p className="mt-3 leading-relaxed text-slate-700">
                More are coming. We track {total} PC games due in 2027. {named} name a Windows version so far, and {eleven} of those ask for Windows 11. <a href="#games-title" className={link}>See the 2027 list</a>.
              </p>
              <p className="mt-4 text-sm text-slate-600">
                Kept by <Link href="/about" className={link}>{siteAuthor.name}</Link>. Every listing last read on {day(LAST_CHECKED)}.
              </p>
            </div>
          </header>

          <section aria-labelledby="refuse" className="mt-14 grid gap-x-12 gap-y-8 lg:grid-cols-[22rem_1fr]">
            <div>
              <H2 id="refuse">Can new games run on Windows 10?</H2>
            </div>
            <div className="min-w-0">
              <p className="max-w-2xl text-lg leading-relaxed text-slate-800">
                Most of the 2027 games we track that name a Windows version still accept Windows 10. For those that ask for Windows 11, the Steam reviews are the best evidence we found. We counted them for {released} released games. {count(reviews10)} came from Windows 10 PCs, and {count(sum((g) => g.over2h))} of those were written after two hours of play or more.
              </p>
              <table className="table-stack table-stack--block mt-6 w-full border-y border-slate-900/10 text-left text-[0.9375rem]">
                <caption className="sr-only">Steam reviews from Windows 10 PCs for released games that list Windows 11 as the minimum</caption>
                <thead>
                  <tr className="align-bottom text-xs text-slate-500">
                    <th scope="col" className="py-3 pr-6 font-medium">Game</th>
                    <th scope="col" className="py-3 pr-6 font-medium">Reviews from Windows 10</th>
                    <th scope="col" className="py-3 pr-6 font-medium">Played two hours or more</th>
                    <th scope="col" className="py-3 pr-6 font-medium">Recommend it on Windows 10</th>
                    <th scope="col" className="py-3 font-medium">Recommend it on Windows 11</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-900/10 border-t border-slate-900/10 tabular-nums">
                  {WINDOWS_10_REVIEWS.map((g) => (
                    <tr key={g.steamId} className="max-sm:!grid max-sm:grid-cols-2 max-sm:gap-x-4">
                      <th scope="row" className="py-4 pr-6 font-semibold text-slate-900 max-sm:col-span-2"><Src href={steamUrl(g.steamId)}>{g.name}</Src></th>
                      <td data-label="Reviews from Windows 10" className="py-4 pr-6 text-slate-900">{count(g.reviews10)}</td>
                      <td data-label="Played two hours or more" className="py-4 pr-6 text-slate-700">{count(g.over2h)} ({percent(g.over2h, g.reviews10)}%)</td>
                      <td data-label="Recommend it on Windows 10" className="py-4 pr-6 text-slate-700">{percent(g.liked10, g.reviews10)}%</td>
                      <td data-label="Recommend it on Windows 11" className="py-4 text-slate-700">{percent(g.liked11, g.reviews11)}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-600">
                Counted on {day(REVIEWS_COUNTED_ON)} with <Src href={SOURCES.reviewApi}>Steam&rsquo;s own review data</Src>, all languages. Attaching a PC to a review is optional, and only {Math.min(...attached)}% to {Math.max(...attached)}% of these games&rsquo; reviews name Windows 10 or 11. Someone whose game never opened may have taken the refund and written nothing. Steam provides the data as is, with no warranty, and Valve has no part in this page.
              </p>

              <div className="mt-10 max-w-2xl space-y-8 leading-relaxed text-slate-700">
                {GAME_ANSWERS.map((g) => (
                  <div key={g.q}>
                    <h3 className="text-lg font-semibold text-slate-900">{g.q}</h3>
                    <p className="mt-2">{g.a}</p>
                  </div>
                ))}
                <p>
                  We have not run any of these games ourselves. Games from the 2027 list below join the table after they come out.
                </p>
              </div>
            </div>
          </section>

          <p className="mt-24 max-w-4xl text-[0.9375rem] leading-relaxed text-slate-700">
            <strong className="font-semibold text-slate-900">2027 games that require Windows 11: </strong>
            {listOf(needs11.map((g) => <><GameLink game={g} /> ({g.date ? day(g.date, false) : 'no day yet'})</>))}.
          </p>

          <div className="mt-10">
            <TrackerClient />
          </div>

          <p className="mt-5 max-w-3xl text-sm leading-relaxed text-slate-600">
            Dates are the ones the publisher announced. A game can unlock some hours earlier or later where you live. TBD means the publisher has not filled that line in, and we leave it empty until it does.
          </p>

          <section aria-labelledby="before" className="mt-24">
            <H2 id="before">Is Windows 10 still good for gaming in 2027?</H2>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-800">
              For most games, yes, for now. {ten} of the {named} games we track that name a Windows version still accept Windows 10, and Microsoft sends security updates until October 12, 2027 if you enroll. The big publishers are leaving first, so do these four things before you buy.
            </p>
            <ol className="mt-8 grid gap-px overflow-clip rounded-3xl border border-slate-900/10 bg-slate-900/10 md:grid-cols-2">
              {[
                {
                  t: 'Buy where you can get your money back',
                  b: <>Steam refunds a game within 14 days if you have played for less than two hours. A PC that misses the requirements is one of Valve&rsquo;s own examples of a fair reason. If you order early, the 14 days start on release day. <Src href={SOURCES.refunds}>Steam refund rules</Src></>,
                },
                {
                  t: 'See if your PC can take Windows 11',
                  b: <>It needs TPM 2.0, Secure Boot support, 4 GB of memory, 64 GB of storage and a processor on Microsoft&rsquo;s list. Microsoft&rsquo;s free PC Health Check app gives you a yes or no. <Src href={SOURCES.win11}>Windows 11 requirements</Src></>,
                },
                {
                  t: 'If you stay, sign up for the extra updates',
                  b: <>Microsoft keeps sending security updates to Windows 10 version 22H2 until October 12, 2027, if you enroll. It is free when you sync your PC settings, or a one time $30. <Src href={SOURCES.esu}>Extended Security Updates</Src></>,
                },
                {
                  t: 'Expect less from Nvidia drivers',
                  b: <>Nvidia planned its last regular Windows 10 driver for October 2026. After that come security fixes every quarter until October 2029, or October 2028 for GTX 900 and GTX 10 cards, with no promise of tuning for new games. <Src href={SOURCES.nvidia}>igor&rsquo;sLAB on Nvidia&rsquo;s plan</Src></>,
                },
              ].map((s, i) => (
                <li key={s.t} className="bg-[#f8f9fb] p-6 sm:p-8">
                  <h3 className="text-lg font-semibold text-slate-900"><span className="mr-2 tabular-nums text-slate-400">{i + 1}</span>{s.t}</h3>
                  <p className="mt-2 leading-relaxed text-slate-700">{s.b}</p>
                </li>
              ))}
            </ol>
          </section>

          <section aria-labelledby="secure-boot" className="mt-24 grid gap-x-12 gap-y-8 lg:grid-cols-[1fr_22rem]">
            <div className="min-w-0">
              <H2 id="secure-boot">Which games require Secure Boot or TPM 2.0?</H2>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-800">
                None of the {onSteam} listings above mentions either one yet. The games that check for them today are mostly online shooters, where anti cheat software asks for it.
              </p>
              <table className="table-stack table-stack--block mt-6 w-full border-y border-slate-900/10 text-left text-[0.9375rem]">
                <thead>
                  <tr className="text-xs text-slate-500">
                    <th scope="col" className="py-3 pr-6 font-medium">Game</th>
                    <th scope="col" className="py-3 pr-6 font-medium">On Windows 10</th>
                    <th scope="col" className="py-3 pr-6 font-medium">On Windows 11</th>
                    <th scope="col" className="py-3 font-medium">Source</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-900/10 border-t border-slate-900/10">
                  {LOCKED.map((g) => (
                    <tr key={g.game} className="align-top">
                      <th scope="row" className="py-4 pr-6 font-semibold text-slate-900 sm:w-[12rem]">{g.game}</th>
                      <td data-label="On Windows 10" className="py-4 pr-6 text-slate-700">{g.ten}</td>
                      <td data-label="On Windows 11" className="py-4 pr-6 text-slate-700">{g.eleven}</td>
                      <td data-label="Source" className="py-4 text-slate-700 sm:w-[9.5rem]">
                        {g.sources.map(([label, href]) => <span key={href} className="block"><Src href={href}>{label}</Src></span>)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <aside className="self-start rounded-3xl bg-slate-900 p-6 text-slate-200 sm:p-8 lg:mt-2">
              <h3 className="text-lg font-semibold text-white">Check yours in a minute</h3>
              <ol className="mt-4 space-y-4 text-[0.9375rem] leading-relaxed">
                <li>Press Windows and R, type <kbd className="rounded bg-white/10 px-1.5 py-0.5 text-white">msinfo32</kbd> and press Enter. BIOS Mode should say UEFI and Secure Boot State should say On.</li>
                <li>Press Windows and R again and type <kbd className="rounded bg-white/10 px-1.5 py-0.5 text-white">tpm.msc</kbd>. You want to see that the TPM is ready for use.</li>
                <li>If BIOS Mode says Legacy, stop there. Switching it over without preparing the drive can keep Windows from starting, so follow your PC maker&rsquo;s guide and save your BitLocker key first.</li>
              </ol>
              <p className="mt-5 text-sm text-slate-400">
                The two checks come from <a href={SOURCES.cod} target="_blank" rel="noopener noreferrer" className="text-slate-200 underline underline-offset-4">Activision</a> and <a href={SOURCES.eaSecureBoot} target="_blank" rel="noopener noreferrer" className="text-slate-200 underline underline-offset-4">EA</a>.
              </p>
            </aside>
          </section>

          <section aria-labelledby="changes" className="mt-24 grid gap-x-12 gap-y-8 lg:grid-cols-[22rem_1fr]">
            <div>
              <H2 id="changes">What changed, and when</H2>
              <p className="mt-4 leading-relaxed text-slate-700">
                Store pages change without notice, and Steam does not show you what they said before. We write down every change to a date, a Windows version or a spec, and old lines stay.
              </p>
            </div>
            <ol className="min-w-0 border-t border-slate-900/10">
              {CHANGE_LOG.map((e) => (
                <li key={e.date + (e.game ?? '')} className="grid gap-x-6 gap-y-1 border-b border-slate-900/10 py-4 sm:grid-cols-[10rem_1fr]">
                  <time dateTime={e.date} className="text-sm tabular-nums text-slate-500">{day(e.date)}</time>
                  <p className="leading-relaxed text-slate-700">
                    {e.game && <strong className="font-semibold text-slate-900">{e.game}. </strong>}
                    {e.text}
                    {e.source && <> <Src href={e.source.url}>{e.source.label}</Src></>}
                  </p>
                </li>
              ))}
            </ol>
          </section>

          <section aria-labelledby="method" className="mt-24 rounded-3xl border border-slate-900/10 bg-white p-6 sm:p-10">
            <H2 id="method">Where the numbers come from</H2>
            <div className="mt-6 grid gap-x-12 gap-y-8 lg:grid-cols-2">
              <div className="space-y-4 leading-relaxed text-slate-700">
                <p>
                  Windows, storage, memory and parts come from each game&rsquo;s own Steam page, and nothing else goes in those columns. Anything we learned somewhere else sits in the game&rsquo;s note with its source.
                </p>
                <p>
                  The games were not picked to suit the headline. {pickCount('wishlist')} are every game in <Src href={SOURCES.wishlist}>Steam&rsquo;s 100 most wishlisted</Src> that named a day in 2027 when we read the chart on December 31, 2026. {pickCount('calendar')} more are bigger releases from <Src href={SOURCES.pcGamer}>PC Gamer&rsquo;s 2027 calendar</Src> outside that chart. The last {pickCount('noDay')} have no PC day yet, but people keep asking about them.
                </p>
                <p>
                  That choice matters. Counting only the wishlist games, {wishlist11} of {wishlistNamed} ask for Windows 11. Big publishers are moving first, and most small studios still accept Windows 10. A list of every 2027 game on Steam would probably show a much smaller share.
                </p>
              </div>
              <div className="space-y-4 leading-relaxed text-slate-700">
                <p>
                  For scale, {STEAM_SURVEY.windows10}% of PCs in <Src href={STEAM_SURVEY.url}>Steam&rsquo;s {STEAM_SURVEY.month} survey</Src> still ran Windows 10, and {STEAM_SURVEY.under250GbFree}% had less than 250 GB free, which is what {biggest.name} asks for. The survey is voluntary, and its shares cannot be added together.
                </p>
                <p>
                  <Src href={SOURCES.arab}>ArabHardware</Src> checked 11 of these games on December 23, 2026, mostly to match graphics cards. 
                </p>
                <p>
                  Seen a listing change, or tried one of these on Windows 10? <a href={`mailto:info@developersmatrix.com?subject=${encodeURIComponent('Windows 11 game tracker')}&body=${encodeURIComponent('Game:\nWindows version:\nGraphics card:\nDid it run:\nLink, if there is one:\n')}`} className={link}>Tell us by email</a>. We check it before anything goes on the page.
                </p>
              </div>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4 border-t border-slate-900/10 pt-6">
              <a href={CSV_PATH} className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-slate-700">
                <Download className="h-4 w-4" aria-hidden="true" />Download the list as CSV
              </a>
              <p className="max-w-xl text-sm leading-relaxed text-slate-600">
                Free to use under <Src href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</Src>. Credit Developers Matrix, link to this page and give the date you downloaded it.
              </p>
            </div>
          </section>

          <nav aria-label="Next checks" className="mt-12 flex flex-wrap gap-x-8 gap-y-3 text-[0.9375rem]">
            <Link href="/tools/can-you-run-it" className={`${link} inline-flex items-center gap-1`}>Check your graphics card and processor<ArrowUpRight className="h-4 w-4" aria-hidden="true" /></Link>
            <Link href="/tools/can-you-run-it/gta-6" className={`${link} inline-flex items-center gap-1`}>GTA 6 on PC, what is confirmed<ArrowUpRight className="h-4 w-4" aria-hidden="true" /></Link>
          </nav>
        </div>
      </div>
    </>
  );
}
