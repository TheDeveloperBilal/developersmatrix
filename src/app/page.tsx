import { Metadata } from "next";
import Link from "next/link";
import { Archivo } from "next/font/google";
import { siteConfig } from "@/data/config";
import { homeGames, publishedGameCount, windows11Games } from "@/lib/home-games";
import { TOOLS_LABEL } from "@/lib/home-data";
import { AUDIT_PRICING, tierPrice } from "@/lib/audit-pricing";
import { WebApplicationSchema, FAQSchema } from "@/components/seo/SchemaMarkup";
import GameChecker from "@/components/home/game-checker";
import SpecTable from "@/components/home/spec-table";
import AuditForm from "@/components/home/audit-form";
import styles from "@/components/home/home.module.css";

// The homepage is the game checker. It is the one page Google shows for this
// site, so the checker, the first game's specs and the whole game list are in
// the server HTML, and the title keeps the site's name for people who search it.
// One typeface with a width axis: wide and heavy for the answers, which matches
// the lettering in the logo, and narrow for part names. Loaded here only.
const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], display: "swap" });

// The header and footer are shared, so the homepage points the site's two font
// variables at Archivo while it is on screen. Every other page is unchanged.
const HOME_FONT = `body:has([data-home]){--font-inter:${archivo.style.fontFamily};--font-sora:${archivo.style.fontFamily}}`;

const TITLE = "Can My PC Run It? Free PC Game Checker | Developers Matrix";
const DESCRIPTION = `Pick a game, add your graphics card, processor and memory, and see if it will run on your PC. ${publishedGameCount} games with specs from the publisher. Free, no signup.`;
const OG_IMAGE = {
  url: `${siteConfig.url}/images/og-home.png`,
  width: 1200,
  height: 630,
  alt: "Will this game run on your PC? The free game checker from Developers Matrix",
};

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["can my pc run it", "will this game run on my pc", "what games can my pc run", "pc game requirements checker", "can i run it"],
  alternates: {
    canonical: siteConfig.url,
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: siteConfig.url,
    siteName: siteConfig.name,
    images: [OG_IMAGE],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE.url],
    creator: "@developersmatrix",
  },
};

// More pages for people who came for a game. New PC game pages go here.
const pcGameLinks = [
  { href: "/tools/fps-calculator", title: "FPS Calculator", text: "Your average frame rate at 1080p, 1440p and 4K" },
  { href: "/tools/bottleneck-calculator", title: "Bottleneck Calculator", text: "Which part to upgrade first" },
  { href: "/windows-11-games", title: "2027 Windows 11 games", text: "Which new releases need it, and what else they ask for" },
  { href: "/gta-6", title: "GTA 6 on PC", text: "What Rockstar has said, and what it has not" },
];

const method = [
  {
    title: "The specs come from the publisher",
    text: "We copy them from the game's Steam page or the publisher's own support site, and we link to that page. When a publisher leaves something out, we write “Not listed” instead of guessing.",
  },
  {
    title: "Your parts are compared one by one",
    text: "Publishers often list several graphics cards or processors for the same spec. You pass if yours is at least as fast as the slowest one they name. Intel Arc cards only set the bar for Intel graphics, because they are often slower than the cards listed beside them. One part below the minimum is enough for a No.",
  },
  {
    title: "The frame rate is an estimate",
    text: "We work it out from how your parts compare with the minimum and recommended specs. We do not test games ourselves, so treat it as a rough guide.",
  },
  {
    title: "Some things we cannot see",
    text: "Laptop chips are often slower than desktop cards with the same name, so read a laptop result as the best case. We also do not check whether your drive is an SSD, which some games need.",
  },
];

const windows11List = windows11Games.map((g) => g.name).join(", ");

const homeFaqs = [
  {
    question: "How do I find out which graphics card and processor I have?",
    answer:
      "On Windows, press the Windows key and R together, type dxdiag and press Enter. Your processor, memory and Windows version are on the first tab. The graphics card is on the Display tab. On some laptops there is a second graphics chip, and it shows on the Render tab or a second Display tab.",
  },
  {
    question: "Will GTA 6 run on my PC?",
    answer:
      "Nobody can say yet. GTA 6 is out on PlayStation 5 and Xbox Series X|S, but Rockstar has not announced a PC version or published any PC specs. The closest real test is GTA 5 Enhanced, which you can check above.",
  },
  {
    question: "Can I still play new games on Windows 10?",
    answer:
      windows11Games.length === 1
        ? `Mostly, yes. Of the ${publishedGameCount} games on this page, only ${windows11List} lists Windows 11 as its minimum. Several others recommend Windows 11 but accept Windows 10. Pick your Windows version in the checker and it tells you which case your game is.`
        : `Mostly, yes. Of the ${publishedGameCount} games on this page, ${windows11Games.length} list Windows 11 as their minimum: ${windows11List}. Several others recommend Windows 11 but accept Windows 10. Pick your Windows version in the checker and it tells you which case your game is.`,
  },
  {
    question: "My PC is just below the minimum. Will the game still start?",
    answer:
      "It might. A minimum is what the publisher promises, and some games open on weaker parts and run badly. Look for a free demo or a store that gives refunds, and test it in the first hour or two.",
  },
  {
    question: "What is Developers Matrix?",
    answer: `Developers Matrix is a free website run by Syed Bilal Shah. The main tool is this PC game checker. We also audit websites, and we keep ${TOOLS_LABEL} free tools in total, including a resume builder and a budget planner. You do not need an account for any of them. The site is paid for by advertising, sponsored articles and paid website audits.`,
  },
];

export default function HomePage() {
  const prices = AUDIT_PRICING.tiers.map((t) => `${t.name} is ${tierPrice(t)}`);

  return (
    <div data-home className={`${styles.page} ${archivo.className}`}>
      <style href="home-font" precedence="default">
        {HOME_FONT}
      </style>
      {/* Organization schema comes from the root layout (one entity, one @id). */}
      <WebApplicationSchema
        name="Developers Matrix PC Game Checker"
        description={DESCRIPTION}
        url={siteConfig.url}
        applicationCategory="GameApplication"
        operatingSystem="Web"
        offers={{ price: "0", priceCurrency: "USD" }}
      />
      <FAQSchema faqs={homeFaqs} />
      {/* Site name for Google search results: "Developers Matrix", with the old one word spelling as an alternate. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: siteConfig.name,
            alternateName: ["DevelopersMatrix", "developersmatrix.com"],
            url: `${siteConfig.url}/`,
          }),
        }}
      />

      {/* 1. The checker, with the h1 in it, and what else the PC can run */}
      <GameChecker games={homeGames} />

      {/* 2. The specs it is compared with */}
      <SpecTable games={homeGames} />

      <section aria-label="More for PC games" className={styles.more}>
        <ul className={`${styles.inner} ${styles.moreList}`}>
          {pcGameLinks.map((l) => (
            <li key={l.href}>
              <Link href={l.href}>
                <span className={styles.moreTitle}>{l.title}</span> {l.text}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* 3. How the answer is made */}
      <section aria-labelledby="method-title" className={`${styles.inner} ${styles.section} ${styles.two}`}>
        <div>
          <h2 id="method-title" className={styles.h2}>
            How we get to a yes or a no
          </h2>
          <p className={styles.aside}>
            Found a spec that is out of date?{" "}
            <Link href="/contact" className={styles.link}>
              Tell us
            </Link>{" "}
            and we will check it against the publisher. Our corrections are listed in the{" "}
            <Link href="/editorial-policy" className={styles.link}>
              editorial policy
            </Link>
            .
          </p>
        </div>
        <div className={styles.method}>
          {method.map((m) => (
            <div key={m.title}>
              <h3 className={styles.h3}>{m.title}</h3>
              <p>{m.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Questions */}
      <section aria-labelledby="faq-title" className={styles.questions}>
        <div className={`${styles.inner} ${styles.section} ${styles.two}`}>
          <h2 id="faq-title" className={styles.h2}>
            Common questions
          </h2>
          <div>
            {homeFaqs.map((f) => (
              <details key={f.question} className={styles.question}>
                <summary>
                  {f.question}
                  <svg aria-hidden="true" viewBox="0 0 22 14">
                    <path d="M2 2l9 9 9-9" />
                  </svg>
                </summary>
                <p>{f.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Website audits. A side service, so it gets one band near the end. */}
      <section aria-labelledby="audit-title" className={`${styles.inner} ${styles.section} ${styles.two}`}>
        <div>
          <h2 id="audit-title" className={styles.h2small}>
            We check websites too
          </h2>
          <p className={styles.aside}>
            The free audit runs over 70 checks on speed, search, security, mobile and content, then lists what to fix first.
          </p>
        </div>
        <div>
          <AuditForm />
          <p className={styles.auditPaid}>
            Want a person to do it? We read the results against your Search Console and analytics, throw out the false alarms and write up what to fix and in what order. The{" "}
            {prices.slice(0, -1).join(", the ")} and {prices[prices.length - 1]}.{" "}
            <Link href="/services/website-audit" className={styles.link}>
              See what each audit covers
            </Link>
          </p>
        </div>
      </section>
    </div>
  );
}
