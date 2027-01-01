import { Metadata } from 'next';
import type { ReactNode } from 'react';
import GTA6Client from './GTA6Client';
import { FAQSchema, BreadcrumbSchema, ArticleSchema } from '@/components/seo/SchemaMarkup';
import { siteConfig } from '@/data/config';
import Link from 'next/link';

const HUB_TITLE = 'GTA 6: PC Version, Latest Update and Online Status';
const HUB_DESCRIPTION = 'GTA 6 has no PC version or online mode yet. See the latest patch from December 8, what changed since launch, and what is expected in 2027.';

export const metadata: Metadata = {
  title: HUB_TITLE,
  description: HUB_DESCRIPTION,
  keywords: ['GTA 6 PC release date', 'is GTA 6 on PC', 'GTA 6 latest update', 'GTA 6 patch notes', 'GTA 6 online', 'GTA 6 online release date', 'GTA 6 60 fps', 'GTA 6 metacritic', 'GTA 6 sales', 'GTA 6 how long to beat', 'GTA 6 file size', 'GTA 6 price', 'Grand Theft Auto 6'],
  alternates: {
    canonical: 'https://developersmatrix.com/gta-6'
  },
  openGraph: {
    title: HUB_TITLE,
    description: HUB_DESCRIPTION,
    url: 'https://developersmatrix.com/gta-6',
    type: 'article',
    siteName: 'Developers Matrix',
    publishedTime: '2026-05-08T00:00:00+00:00',
    modifiedTime: '2027-01-01T00:00:00+00:00',
    images: ['/images/blog/gta6-news.jpg'],
  },
  twitter: {
    card: 'summary_large_image',
    title: HUB_TITLE,
    description: HUB_DESCRIPTION,
    images: ['/images/blog/gta6-news.jpg'],
  },
};

const SOURCE_LINK = 'text-blue-600 dark:text-blue-400 underline underline-offset-2';

/** External source link, same style everywhere on the page. */
function Src({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={SOURCE_LINK}>{children}</a>
  );
}

const URLS = {
  patchNotes: 'https://support.rockstargames.com/articles/2Xfk96a8GyQSMKFrogTzNL/gtavi-title-update-930-087-001-notes-ps5-xbox-series-x-or-s',
  launchUpdates: 'https://support.rockstargames.com/articles/sN5pEdFYZdlvijKXd6xpJ/grand-theft-auto-vi-launch-updates-ps5-xbox-series-x-or-s',
  kotakuOnline: 'https://kotaku.com/sources-grand-theft-auto-6s-multiplayer-mode-might-not-arrive-until-summer-2027-or-later-2001006683',
  zelnickPc: 'https://www.tweaktown.com/news/114580/grand-theft-auto-6-pc-and-physical-disc-news-will-come-from-rockstar-confirms-take-two/index.html',
  dmca: 'https://github.com/github/dmca/blob/master/2026/12/2026-12-01-take-two-2.md',
  dmcaPress: 'https://www.gamesradar.com/games/grand-theft-auto/gta-6-pc-commercial-release-mentioned-by-take-two-as-it-justifies-taking-down-over-7-000-unofficial-projects-trying-to-beat-rockstar-to-the-punch/',
  viceLeak: 'https://www.vice.com/en/article/gta-6-update-leak-new-graphics-settings/',
  pcReport: 'https://gamesbeat.com/grand-theft-auto-vis-pc-release-is-slated-for-q1-2027/',
  dfLaunch: 'https://www.gtaboom.com/digital-foundry-finds-that-gta-6-indeed-runs-best-on-ps5-pro-b72f',
  dfPs5: 'https://www.altchar.com/game-news/gta-vi-dips-as-low-as-23fps-on-base-ps5-in-heavy-action-digital-foundry-finds-aJybE7x7IsZa',
  dfPatch: 'https://www.gtaboom.com/digital-foundry-says-the-gta-6-patch-downgrade-was-just-the-weather-7ddb',
  awards: 'https://www.tweaktown.com/news/115228/gta-6-wins-game-of-the-year-and-eight-awards-at-the-game-awards-2026/index.html',
  circana: 'https://www.videogameschronicle.com/news/gta-6-smashes-us-sales-records-fuelling-the-games-industrys-biggest-november-on-record/',
  dayOneSales: 'https://www.take2games.com/ir/news/grand-theft-auto-vi-shatters-entertainment-box-office-records',
  lastQ3Date: 'https://www.businesswire.com/news/home/20260106677069/en/Take-Two-Interactive-Software-Inc.-to-Report-Third-Quarter-Fiscal-Year-2026-Results-on-Tuesday-February-3-2026',
  buildNumbers: 'https://tbreak.com/gta-6-update/',
};

// Current status. Sources are linked in the sections below and in the Sources list.
const STATUS_ROWS = [
  ['PC version', 'Not announced, no date'],
  ['Online mode', 'Not announced, no date'],
  ['Latest patch', 'Title update 930.087.001, December 8'],
  ['Consoles', 'PS5 and Xbox Series X|S, since November 19'],
  ['Frame rate', '30 fps on every console, no 60 fps mode'],
  ['Download', 'Up to 212 GB (Rockstar)'],
  ['Price in the US', '$79.99 Standard, $99.99 Ultimate'],
  ['Metacritic', '98 now, 99 at launch'],
];

// What happened after release day, newest first.
const SINCE_LAUNCH = [
  ['Dec 17', 'Circana calls it the biggest US game launch by dollar sales'],
  ['Dec 10', 'Wins Game of the Year at The Game Awards'],
  ['Dec 9', 'Kotaku sources: online likely summer 2027 or later'],
  ['Dec 8', 'Latest patch, 13 listed fixes'],
  ['Nov 30', 'Large patch for stuck missions and crashes'],
  ['Nov 23', 'First patch after launch'],
  ['Nov 20', 'Take-Two estimates $3.79 billion in day one sales'],
];

/** Current status, shown right under the hero. Server rendered so the text is in the HTML. */
function CurrentStatus() {
  return (
    <section aria-labelledby="current-status" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-2 pb-10">
      <div className="rounded-2xl border border-purple-200 dark:border-purple-500/30 bg-white dark:bg-gray-900 shadow-sm overflow-hidden">
        <div className="p-6 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-purple-700 dark:text-purple-300">Updated January 1, 2027</p>
          <h2 id="current-status" className="mt-2 text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
            Is GTA 6 on PC, Is It Online, and What Is the Latest Update?
          </h2>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-gray-700 dark:text-gray-300">
            GTA 6 is out on PS5 and Xbox Series X|S only. Rockstar has not announced a PC version, so there is no PC release date. A GamesBeat report from anonymous sources says early 2027, which Rockstar has not confirmed. GTA 6 is also single player only for now. No online mode has been announced, and Kotaku&rsquo;s sources expect it in summer 2027 or later. The latest patch on Rockstar Support is title update 930.087.001, from December 8, 2026.
          </p>

          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <div className="min-w-0">
              <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">Where things stand</h3>
              <div className="overflow-hidden rounded-xl border border-gray-200 dark:border-gray-700">
                <table className="w-full text-sm">
                  <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                    {STATUS_ROWS.map(([what, status]) => (
                      <tr key={what}>
                        <th scope="row" className="text-left font-medium text-gray-600 dark:text-gray-300 px-4 py-2.5 align-top">{what}</th>
                        <td className="px-4 py-2.5 text-gray-900 dark:text-white">{status}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <div className="min-w-0">
              <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">What changed since launch</h3>
              <div className="overflow-hidden rounded-xl border border-gray-200 dark:border-gray-700">
                <table className="w-full text-sm">
                  <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                    {SINCE_LAUNCH.map(([date, event]) => (
                      <tr key={date}>
                        <th scope="row" className="text-left font-medium text-gray-600 dark:text-gray-300 px-4 py-2.5 align-top whitespace-nowrap">{date}</th>
                        <td className="px-4 py-2.5 text-gray-900 dark:text-white">{event}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <h3 className="mt-8 text-sm font-semibold text-gray-900 dark:text-white">Game will not start, or a mission is stuck?</h3>
          <ol className="mt-3 space-y-2 text-gray-700 dark:text-gray-300 list-decimal pl-5">
            <li>Install the latest update, then load your save again. The patches since launch fixed missions that would not progress, missing phone calls and autosave faults.</li>
            <li>Make room. Rockstar says the game needs up to 212 GB of free space, depending on your console.</li>
            <li>If you cannot sign in on PS5, check the PlayStation service status page before you reinstall anything.</li>
            <li>If the code from a boxed copy will not redeem, start with PlayStation or Xbox support, which is where Rockstar sends activation questions. Keep your receipt in case the store has to help.</li>
          </ol>

          <p className="mt-6 text-sm text-gray-600 dark:text-gray-400">
            Waiting for PC?{' '}
            <Link href="/tools/can-you-run-it/gta-6" className="font-medium text-purple-700 dark:text-purple-300 underline underline-offset-2">
              See what PC you will likely need
            </Link>{' '}
            based on Rockstar&rsquo;s current PC games.
          </p>
        </div>
      </div>
    </section>
  );
}

const gta6Faqs = [
  {
    question: "Is GTA 6 on PC?",
    answer: "No. GTA 6 is out on PlayStation 5 and Xbox Series X|S only. Rockstar has not announced a PC version, there is no store page for one, and Take-Two CEO Strauss Zelnick has said news about other platforms will come from Rockstar."
  },
  {
    question: "When is the GTA 6 PC release date?",
    answer: "There is no date, because Rockstar has not announced a PC version. The nearest thing to a signal came on December 1, 2026, when Take-Two's takedown notices against fan made PC ports on GitHub described work done “prior to Take-Two's commercial release”. That hints at a PC version but does not confirm one. Past games only give a pattern. Grand Theft Auto V reached PC about nineteen months after consoles and Red Dead Redemption 2 took just over twelve. The same gaps after November 19, 2026 would land between late November 2027 and June 2028. That is arithmetic, and Rockstar has not confirmed any window. An October 2026 GamesBeat report, citing four anonymous sources, pointed to January to March 2027, and Rockstar did not respond to it."
  },
  {
    question: "Does GTA 6 have online multiplayer?",
    answer: "Not yet. GTA 6 came out as a single player game, and Rockstar has not announced an online mode or a date for one. On December 9, 2026 Kotaku reported, citing several unnamed sources, that the mode is in development and likely will not arrive until summer 2027 or later. Rockstar did not respond to Kotaku. GTA Online for Grand Theft Auto V keeps running."
  },
  {
    question: "What is the latest GTA 6 update?",
    answer: "Title update 930.087.001. Rockstar's newest notes for it are dated December 8, 2026 and list 13 fixes, including Fully Catered, Power Play and The Cartel Heist, autosaves and wanted levels. Trackers report that it shows as version 1.003.001 on PS5 and 1.0.3.1 on Xbox. We found no newer patch notes on Rockstar Support on December 31, 2026, and Rockstar has not announced a date for the next update."
  },
  {
    question: "Does GTA 6 run at 60 fps?",
    answer: "No. Digital Foundry found that every console version targets 30 fps, with no 60 fps or 40 fps mode. PS5, PS5 Pro and Xbox Series X render at 1440p and upscale to 4K. The PS5 Pro holds 30 fps most steadily and is the only version with ray traced shadows, while the base PS5 can drop to about 23 fps in heavy explosions. The Xbox Series S renders at 720p and often runs in the mid to upper 20s."
  },
  {
    question: "Did a patch downgrade GTA 6's graphics?",
    answer: "Digital Foundry tested this in early December 2026 and found no downgrade. It compared the launch version with the November 23 update on PS5 Pro, PS5 and Xbox Series X and saw the same image quality and performance. The difference people noticed came from the weather, which had been getting stuck before the update."
  },
  {
    question: "What is GTA 6's Metacritic score?",
    answer: "It is 98 on both PS5 and Xbox Series X as of December 31, 2026. It opened at 99 on November 18, when Forbes counted 109 critic reviews, and that tied The Legend of Zelda: Ocarina of Time for the highest score on the site. It has slipped a point since, so it no longer shares the record. IGN gave it 10 out of 10."
  },
  {
    question: "Did GTA 6 win Game of the Year?",
    answer: "Yes. It won Game of the Year at The Game Awards on December 10, 2026, three weeks after release, and eight awards in total. The others include Best Game Direction, Best Narrative and Best Performance for Manni L. Perez."
  },
  {
    question: "How many copies has GTA 6 sold?",
    answer: "The only official figures we found from Take-Two came on November 20, 2026: 32.5 million units sold before release, and an estimated $3.79 billion in day one retail sales worldwide. We found no newer total as of December 31, 2026. Larger numbers you see online, such as the 65.4 million copies Alinea Analytics estimated in late December, are outside estimates. The next official update is likely with Take-Two's quarterly results in early 2027."
  },
  {
    question: "How long is GTA 6?",
    answer: "Rockstar has not published an official length. Rob Nelson, co head of Rockstar North, told The New York Times that his own playthrough took about 80 hours, including some optional goals. Treat that as one developer's run, not an average for every player."
  },
  {
    question: "How big is the GTA 6 download?",
    answer: "Rockstar says up to 212 GB, and the exact size depends on your console. Keep a little extra free for updates, so a download does not stop halfway. Boxed copies hold a download code instead of a disc, so they need the full download too."
  },
  {
    question: "How much does GTA 6 cost?",
    answer: "In the US the Standard Edition costs $79.99 and the Ultimate Edition costs $99.99. The Ultimate Edition adds vehicles, weapons, outfits and other extras tied to the story. The $399.99 Goodtime State: Vice City Collection on the Rockstar Store is merchandise only and does not include the game."
  },
  {
    question: "What are the GTA 6 system requirements for PC?",
    answer: "There are none, because no PC version has been announced. Any spec chart you find online, including ones formatted to look official, is a third party estimate. The useful comparison is what Rockstar asks for on its current PC titles: Grand Theft Auto V Enhanced recommends a Core i5-9600K or Ryzen 5 3600, 16GB of memory and an RTX 3060 or RX 6600 XT, and it requires an SSD even at minimum."
  },
  {
    question: "Is GTA 6 on PS4, Xbox One, Switch or Game Pass?",
    answer: "No. GTA 6 is on PlayStation 5 and Xbox Series X|S, with no PlayStation 4, Xbox One or Nintendo Switch version. Rockstar sells it as a paid game, and we found no announcement of it for Xbox Game Pass or PlayStation Plus."
  },
  {
    question: "Who are the main characters in GTA 6?",
    answer: "Lucia Caminos and Jason Duval, a couple drawn into crime in Leonida. Rockstar's official site also introduces Cal Hampton, Boobie Ike, Dre'Quan Priest, Real Dimez, Raul Bautista and Brian Heder."
  },
  {
    question: "What city is GTA 6 set in?",
    answer: "GTA 6 is set in Leonida, Rockstar's version of Florida. The main city is Vice City, its take on Miami, which was also the setting of 2002’s Grand Theft Auto: Vice City. Rockstar's site also shows the Leonida Keys, Grassrivers, Port Gellhorn, Ambrosia and Mount Kalaga National Park."
  },
  {
    question: "Will my GTA 5 Online progress carry over to GTA 6?",
    answer: "We found no word from Rockstar about carrying GTA Online progress into GTA 6. There is no GTA 6 online mode yet, so there is nothing to carry it into. GTA Online for GTA V keeps running."
  }
];

const H2 = 'text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4';
const PROSE = 'prose dark:prose-invert max-w-none text-gray-700 dark:text-gray-300 space-y-4';

export default function GTA6Page() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: siteConfig.url },
          { name: 'GTA 6', url: `${siteConfig.url}/gta-6` }
        ]}
      />
      <ArticleSchema
        headline={HUB_TITLE}
        description={HUB_DESCRIPTION}
        image={`${siteConfig.url}/images/blog/gta6-news.jpg`}
        url={`${siteConfig.url}/gta-6`}
        datePublished="2026-05-08T00:00:00+00:00"
        dateModified="2027-01-01T00:00:00+00:00"
        author="Syed Bilal Shah"
        authorUrl={`${siteConfig.url}/about`}
        articleSection="Gaming News"
      />
      <FAQSchema faqs={gta6Faqs} />
      <GTA6Client launchBlock={<CurrentStatus />} />
      
      {/* SEO Content Section */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <section className="mb-10">
          <h2 className={H2}>
            GTA 6 PC Release Date: What We Know
          </h2>
          <div className={PROSE}>
            <p className="text-lg leading-relaxed">
              There is no GTA 6 PC version you can buy, and Rockstar has not said one is coming. Asked about other platforms before launch, Take-Two CEO Strauss Zelnick told Variety that &ldquo;information always comes from our labels&rdquo;, which means <Src href={URLS.zelnickPc}>any PC news will come from Rockstar</Src>.
            </p>
            <p className="leading-relaxed">
              The strongest hint so far is legal wording. On December 1, 2026 Take-Two sent GitHub <Src href={URLS.dmca}>takedown notices</Src> against fan projects that turn the PS5 and Xbox versions into a PC build &ldquo;prior to Take-Two&rsquo;s commercial release&rdquo;. <Src href={URLS.dmcaPress}>GamesRadar read that</Src> as the first time the company has acknowledged a planned PC release. The notices give no date, and Rockstar has not announced anything since.
            </p>
            <p className="leading-relaxed">
              You will also see claims that the PC version is due between January and March 2027. They go back to an October 2026 GamesBeat report that <Src href={URLS.pcReport}>cited four anonymous sources</Src>. Rockstar did not respond to GamesBeat and has never confirmed that window, so we would not plan a purchase around it.
            </p>
            <p className="leading-relaxed">
              Rockstar&rsquo;s history gives a pattern to work with, and it points later. GTA V came to consoles on September 17, 2013 and to PC on April 14, 2015, about nineteen months later. Red Dead Redemption 2 came out on October 26, 2018 and reached PC on November 5, 2019, just over twelve months later. The same gaps after November 19, 2026 would fall between late November 2027 and June 2028. That is arithmetic on two older games. Rockstar could be faster or slower this time.
            </p>
            <p className="leading-relaxed">
              Ignore anyone selling PC keys, beta access or early downloads for GTA 6. There is nothing official to sell yet.
            </p>
          </div>
        </section>

        <section className="mb-10">
          <h2 className={H2}>
            GTA 6 System Requirements: Can Your PC Run It?
          </h2>
          <div className={PROSE}>
            <p className="leading-relaxed">
              There are no official GTA 6 PC requirements, because there is no announced PC version. Every spec chart you see is a guess. What we can give you is the specs Rockstar publishes for the games it already sells on PC.
            </p>
            <p className="leading-relaxed">
              <Src href="https://support.rockstargames.com/articles/lMQXeP2Z1mN3g9oZiBZFR/grand-theft-auto-v-pc-system-requirements">Grand Theft Auto V Enhanced</Src>, released in 2025, asks for a Core i7-4770 or FX-9590 with 8GB of memory and a GTX 1630 at minimum. It recommends a Core i5-9600K or Ryzen 5 3600 with 16GB and an RTX 3060 or RX 6600 XT, and it needs 105GB on an SSD. <Src href="https://support.rockstargames.com/articles/1LqwiYbHeiSyo3dtcVyS1N/red-dead-redemption-2-pc-system-requirements">Red Dead Redemption 2</Src>, from 2019, asks for 150GB of space and recommends a GTX 1060 with 12GB of memory.
            </p>
            <p className="leading-relaxed">
              If you want to prepare, aim for 16GB of memory, a graphics card at or above the RTX 3060 class and an SSD with well over 200GB free, since the console version needs up to 212GB. That is our reading of the numbers above. The full breakdown is on our <Link href="/tools/can-you-run-it/gta-6" className={SOURCE_LINK}>GTA 6 PC requirements page</Link>. You can test your machine against Rockstar&rsquo;s current PC games in the <Link href="/tools/can-you-run-it" className={SOURCE_LINK}>Can You Run It tool</Link>, and the <Link href="/tools/fps-calculator#game=gta-5" className={SOURCE_LINK}>FPS Calculator</Link> shows what your card gets in GTA 5 Enhanced at maximum settings with ray tracing.
            </p>
          </div>
        </section>

        <section className="mb-10">
          <h2 className={H2}>
            Latest GTA 6 Update and Patch History
          </h2>
          <div className={PROSE}>
            <p className="leading-relaxed">
              The latest patch on Rockstar Support is title update 930.087.001 for PS5 and Xbox Series X|S, with its newest notes dated December 8, 2026. We checked again on December 31 and found nothing newer. Your console shows a different number: trackers list this patch as <Src href={URLS.buildNumbers}>1.003.001 on PS5 and 1.0.3.1 on Xbox</Src>.
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>December 8, 2026:</strong> <Src href={URLS.patchNotes}>13 listed fixes</Src>. Fully Catered no longer crashes when you finish it, Power Play lets you photograph the objective items again, and the explosive bags in The Cartel Heist no longer go missing after you die. It also improves autosaves and fixes wanted levels, invisible character models and a spot in Joey&rsquo;s Mod Shop where you could get stuck.</li>
              <li><strong>November 30, 2026:</strong> the bigger patch, listed on <Src href={URLS.patchNotes}>the same page</Src>. It fixes blocked story missions, a large number of crashes, and a wrong frame rate on Xbox Series X|S after you resume the game.</li>
              <li><strong>November 23, 2026:</strong> <Src href={URLS.launchUpdates}>the first patch after launch</Src>. It fixes crashes, weather that stayed the same for too long, autosave, and phone calls that did not come through, including calls that open missions.</li>
            </ul>
            <p className="leading-relaxed">
              Rockstar has not announced a date for the next update. On December 29 VICE reported that dataminers had found <Src href={URLS.viceLeak}>two hidden graphics options</Src>, one to reduce the darkening at the edges of the screen and one, seen only in Rockstar’s internal developer menu, to turn off the yellow weather filter. Rockstar has not announced either one, and VICE says it is unclear whether the first will reach players.
            </p>
          </div>
        </section>

        <section className="mb-10">
          <h2 className={H2}>
            Does GTA 6 Have Online Multiplayer?
          </h2>
          <div className={PROSE}>
            <p className="leading-relaxed">
              No. GTA 6 is a single player game today, and Rockstar has not announced an online mode, a name for it or a price. On December 9, 2026 <Src href={URLS.kotakuOnline}>Kotaku reported</Src>, citing several unnamed sources, that the mode is still in development and likely will not arrive until summer 2027 or later. Its sources said the plan was a release about six months after launch, possibly as a beta. Rockstar did not respond to Kotaku, so treat this as reporting and wait for an announcement.
            </p>
            <p className="leading-relaxed">
              GTA Online for GTA V is still running. We found no word from Rockstar on whether any progress will carry over.
            </p>
          </div>
        </section>

        <section className="mb-10">
          <h2 className={H2}>
            How GTA 6 Runs on PS5 and Xbox
          </h2>
          <div className={PROSE}>
            <p className="leading-relaxed">
              Every console version targets 30 fps, and there is no 60 fps or 40 fps mode. <Src href={URLS.dfLaunch}>Digital Foundry&rsquo;s launch tests</Src> found the PS5 Pro the steadiest. The base PS5 mostly holds 30 fps but <Src href={URLS.dfPs5}>can drop to about 23 fps</Src> in heavy explosions. The Xbox Series S renders at 720p and often sits in the mid to upper 20s.
            </p>
            <p className="leading-relaxed">
              After the November 23 patch some players said the graphics looked worse. Digital Foundry compared both versions on PS5 Pro, PS5 and Xbox Series X and found <Src href={URLS.dfPatch}>the same image quality and the same performance</Src>. The change people saw came from the weather, which was no longer getting stuck. Our <Link href="/tools/can-you-run-it/gta-6" className={SOURCE_LINK}>GTA 6 PC requirements page</Link> has the console figures in a table.
            </p>
          </div>
        </section>

        <section className="mb-10">
          <h2 className={H2}>
            GTA 6 Sales, Reviews and Awards
          </h2>
          <div className={PROSE}>
            <p className="leading-relaxed">
              The only sales figures we found from Take-Two are from November 20, 2026: 32.5 million units sold before release and <Src href={URLS.dayOneSales}>an estimated $3.79 billion in day one retail sales worldwide</Src>. Bigger totals, such as the 65.4 million copies Alinea Analytics estimated in late December, come from outside trackers. In the US, Circana&rsquo;s report for November called it <Src href={URLS.circana}>the biggest video game launch in the country&rsquo;s history by dollar sales</Src>. That report gives no unit count for the game.
            </p>
            <p className="leading-relaxed">
              Reviews put the game at <Src href="https://www.forbes.com/sites/paultassi/2026/11/18/the-gta-6-metacritic-review-score-is-in-and-ties-an-all-time-record/">99 on Metacritic</Src> at launch, level with The Legend of Zelda: Ocarina of Time for the highest score on the site. It has since slipped to 98 on both PS5 and Xbox Series X, so it no longer shares that record. On December 10, 2026 it won Game of the Year at The Game Awards, one of <Src href={URLS.awards}>eight awards</Src> it took that night.
            </p>
          </div>
        </section>

        <section className="mb-10">
          <h2 className={H2}>
            GTA 6 Price and Editions
          </h2>
          <div className={PROSE}>
            <p className="leading-relaxed">
              There are two editions. In the US the <Src href="https://www.rockstargames.com/newswire/article/517oa135328155/grand-theft-auto-vi-pre-orders-begin-on-june-25">Standard Edition costs $79.99 and the Ultimate Edition costs $99.99</Src>. The Ultimate Edition adds vehicles, weapons, outfits and other extras tied to Jason and Lucia&rsquo;s story. The boxed copy holds a download code and no disc, so you still download up to 212 GB. The Vintage Vice City Pack and the free month of GTA+ were early buyer offers. The pack was for purchases before November 20, 2026.
            </p>
            <p className="leading-relaxed">
              Rockstar also sells a $399.99 box called The Goodtime State: Vice City Collection on its store. It holds merchandise only and does not include the game.
            </p>
          </div>
        </section>

        <section className="mb-10">
          <h2 className={H2}>
            Story, Characters and Setting
          </h2>
          <div className={PROSE}>
            <p className="leading-relaxed">
              The story follows Lucia Caminos and Jason Duval, a couple pulled into crime in the state of Leonida. <Src href="https://www.rockstargames.com/VI">Rockstar&rsquo;s official site</Src> also introduces Cal Hampton, Boobie Ike, Dre&rsquo;Quan Priest, Real Dimez, Raul Bautista and Brian Heder.
            </p>
            <p className="leading-relaxed">
              Leonida is Rockstar&rsquo;s version of Florida, and Vice City, its take on Miami, is the main city. The official site also shows the Leonida Keys, Grassrivers, Port Gellhorn, Ambrosia and Mount Kalaga National Park. We have not reviewed the game ourselves, so for how it plays we point you to the critics.
            </p>
          </div>
        </section>

        <section className="mb-10">
          <h2 className={H2}>
            What to Watch in 2027
          </h2>
          <div className={PROSE}>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Early 2027, Take-Two results:</strong> the first quarterly report that covers the launch, and the likeliest place for a new sales total. We found no date for it on December 31, 2026. For the same quarter a year earlier, Take-Two <Src href={URLS.lastQ3Date}>announced the date on January 6, 2026</Src> and reported on February 3.</li>
              <li><strong>Summer 2027 or later, online mode:</strong> this comes from Kotaku&rsquo;s sources. Rockstar has not confirmed it.</li>
              <li><strong>PC version:</strong> no official date. GamesBeat&rsquo;s anonymous sources said January to March 2027. Rockstar&rsquo;s past gaps point to late November 2027 at the earliest.</li>
            </ul>
            <p className="leading-relaxed">
              If a claim does not trace back to Rockstar Newswire, Rockstar Support or Take-Two&rsquo;s investor releases, treat it as a rumor. That includes every PC date and online date you will see.
            </p>
          </div>
        </section>

        <section className="mb-10">
          <h2 className={H2}>
            How the Release Date Moved
          </h2>
          <div className={PROSE}>
            <p className="leading-relaxed">
              The first trailer, in December 2023, gave a 2025 window. In May 2025 Rockstar moved the game to May 26, 2026, and in November 2025 it moved it again to <Src href="https://www.rockstargames.com/newswire/article/ak3ak31a49a221/grand-theft-auto-vi-is-now-set-to-launch-november-19-2026">November 19, 2026</Src>. That date held. 
            </p>
          </div>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Frequently Asked Questions About GTA 6
          </h2>
          <div className="space-y-4">
            {gta6Faqs.map((faq, index) => (
              <details key={index} className="group bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 overflow-hidden">
                <summary className="flex items-center justify-between p-5 cursor-pointer list-none hover:bg-gray-50 dark:hover:bg-gray-750 transition-colors">
                  <span className="font-semibold text-gray-900 dark:text-white pr-4">{faq.question}</span>
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400 flex items-center justify-center text-sm group-open:rotate-180 transition-transform">▼</span>
                </summary>
                <div className="px-5 pb-5 text-gray-600 dark:text-gray-400 text-sm leading-relaxed border-t border-gray-100 dark:border-gray-700 pt-4">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </section>

        <section className="mb-10">
          <h2 className={H2}>
            Sources
          </h2>
          <div className={PROSE}>
            <ul className="list-disc pl-6 space-y-2">
              <li><Src href="https://www.rockstargames.com/newswire">Rockstar Newswire</Src> and the <Src href="https://www.rockstargames.com/VI">Grand Theft Auto VI official site</Src></li>
              <li><Src href={URLS.patchNotes}>Rockstar Support: GTAVI Title Update 930.087.001 notes, November 30 and December 8, 2026</Src></li>
              <li><Src href={URLS.launchUpdates}>Rockstar Support: Grand Theft Auto VI launch updates, November 23, 2026</Src></li>
              <li><Src href={URLS.buildNumbers}>tbreak: GTA 6 version numbers on PS5 and Xbox, updated December 29, 2026</Src></li>
              <li><Src href={URLS.viceLeak}>VICE: unreleased graphics settings found by dataminers, December 29, 2026</Src></li>
              <li><Src href={URLS.kotakuOnline}>Kotaku: online mode might not arrive until summer 2027 or later, December 9, 2026</Src></li>
              <li><Src href="https://www.pushsquare.com/news/2026/11/psa-gta-6-does-not-have-online-multiplayer-at-launch">Push Square: GTA 6 does not have online multiplayer at launch</Src></li>
              <li><Src href={URLS.dmca}>GitHub DMCA repository: Take-Two notice of December 1, 2026</Src></li>
              <li><Src href={URLS.dmcaPress}>GamesRadar on the takedown notices and the PC hint, December 2, 2026</Src></li>
              <li><Src href={URLS.pcReport}>GamesBeat: PC release slated for the first quarter of 2027, October 13, 2026, updated November 18</Src></li>
              <li><Src href={URLS.zelnickPc}>TweakTown: Take-Two says PC news will come from Rockstar</Src></li>
              <li><Src href={URLS.dfLaunch}>GTA BOOM on Digital Foundry&rsquo;s console analysis, November 19, 2026</Src></li>
              <li><Src href={URLS.dfPs5}>AltChar on Digital Foundry&rsquo;s PS5 and PS5 Pro results, November 18, 2026</Src></li>
              <li><Src href={URLS.dfPatch}>GTA BOOM on Digital Foundry&rsquo;s patch comparison, December 2, 2026</Src></li>
              <li><Src href={URLS.dayOneSales}>Take-Two: Grand Theft Auto VI day one retail sales, November 20, 2026</Src></li>
              <li><Src href={URLS.circana}>Video Games Chronicle on Circana&rsquo;s November 2026 US report, December 17, 2026</Src></li>
              <li><Src href={URLS.awards}>TweakTown: GTA 6 wins eight awards at The Game Awards, December 11, 2026</Src></li>
              <li><Src href="https://www.forbes.com/sites/paultassi/2026/11/18/the-gta-6-metacritic-review-score-is-in-and-ties-an-all-time-record/">Forbes: the GTA 6 Metacritic score ties the all time record, November 18, 2026</Src></li>
              <li><Src href="https://www.vice.com/en/article/gta-6-how-long-to-complete-80-hours/">VICE: Rockstar North&rsquo;s Rob Nelson on his 80 hour playthrough</Src></li>
              <li><Src href="https://www.vice.com/en/article/gta-6-us-canada-launch-ps5-download-size-game-sharing/">VICE: GTA 6 is now out in the US and Canada, November 19, 2026</Src></li>
            </ul>
          </div>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Related Resources
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <Link href="/tools/can-you-run-it" className="block bg-white dark:bg-gray-800 rounded-xl p-5 shadow-sm border border-gray-100 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-700 transition-all hover:shadow-md">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Can You Run It Tool</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">Check your PC against the specs publishers released for big PC games, including GTA 5 Enhanced.</p>
            </Link>
            <Link href="/tools/can-you-run-it/gta-6" className="block bg-white dark:bg-gray-800 rounded-xl p-5 shadow-sm border border-gray-100 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-700 transition-all hover:shadow-md">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">GTA 6 PC Requirements</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">What Rockstar has and has not said about a PC version, and the specs its current PC games ask for.</p>
            </Link>
            <Link href="/tools/fps-calculator#game=gta-5" className="block bg-white dark:bg-gray-800 rounded-xl p-5 shadow-sm border border-gray-100 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-700 transition-all hover:shadow-md">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">FPS Calculator</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">See the frame rate your PC gets in GTA 5 Enhanced at 1080p, 1440p and 4K, from published benchmark results.</p>
            </Link>
            <Link href="/tools/bottleneck-calculator" className="block bg-white dark:bg-gray-800 rounded-xl p-5 shadow-sm border border-gray-100 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-700 transition-all hover:shadow-md">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Bottleneck Calculator</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">Check whether your processor will hold back a new graphics card before you upgrade for GTA 6.</p>
            </Link>
          </div>
        </section>

        <section>
          <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-8 text-white text-center">
            <h2 className="text-2xl font-bold mb-3">See How Your PC Compares Today</h2>
            <p className="text-purple-100 mb-6 max-w-xl mx-auto">There are no GTA 6 PC specs yet, but you can check your PC against the requirements Rockstar published for GTA 5 Enhanced and Red Dead Redemption 2.</p>
            <Link href="/tools/can-you-run-it" className="inline-flex items-center gap-2 bg-white text-purple-600 px-8 py-3 rounded-xl font-semibold hover:bg-purple-50 transition-colors shadow-lg">
              Test My PC Now
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
