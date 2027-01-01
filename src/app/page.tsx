import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/data/config";
import { homeGames, publishedGameCount, windows11Games } from "@/lib/home-games";
import { TOOLS_LABEL } from "@/lib/home-data";
import { AUDIT_PRICING, tierPrice } from "@/lib/audit-pricing";
import { WebApplicationSchema, FAQSchema } from "@/components/seo/SchemaMarkup";
import { ToolFaq } from "@/components/tools/tool-faq";
import GameChecker from "@/components/home/game-checker";
import AuditForm from "@/components/home/audit-form";

// The homepage is the game checker. It is the one page Google shows for this
// site, so the checker, the first game's specs and the whole game list are in
// the server HTML, and the title keeps the site's name for people who search it.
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

const heading = "font-sora text-[1.75rem] font-semibold leading-tight tracking-tight text-slate-900 sm:text-4xl";
const textLink = "font-semibold text-slate-900 underline decoration-slate-900/30 underline-offset-4 transition-colors hover:decoration-slate-900";

/** Circuit board traces behind the glass. Flat lines only. */
function Traces() {
  return (
    <svg aria-hidden="true" className="pointer-events-none absolute right-0 top-0 hidden h-[46rem] w-[62rem] text-slate-900/[0.11] xl:block" viewBox="0 0 992 736" fill="none" stroke="currentColor" strokeWidth="1.5">
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <path key={i} d={`M992 ${40 + i * 18}H${760 - i * 26}L${600 - i * 26} ${200 + i * 18}V${470 - i * 20}`} />
      ))}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <circle key={i} cx={600 - i * 26} cy={476 - i * 20} r="5" />
      ))}
      <path d="M992 178H890L820 248V640" className="text-brand-600/60" stroke="currentColor" strokeWidth="2" />
      <path d="M992 196H898L838 256V600" />
    </svg>
  );
}

export default function HomePage() {
  const paid = AUDIT_PRICING.tiers;

  return (
    <>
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

      {/* 1. The checker */}
      <section className="relative isolate bg-[#eef0f5]">
        <div aria-hidden="true" className="absolute inset-0 -z-10 overflow-clip">
          <Traces />
        </div>
        <div className="shell pb-16 pt-9 sm:pt-12 lg:pb-24">
          <h1 className="font-sora text-[2.125rem] font-semibold leading-[1.08] tracking-tight text-slate-900 sm:text-5xl lg:text-[3.375rem]">
            Will this game run on your PC?
          </h1>
          <p className="mt-3 max-w-4xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Pick a game, add your parts and get a straight answer. No signup, and nothing to download.
          </p>
          <div className="mt-7 lg:mt-8">
            <GameChecker games={homeGames} />
          </div>

          <ul className="mt-6 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
            {pcGameLinks.map((l) => (
              <li key={l.href} className="border-t border-slate-900/15">
                <Link href={l.href} className="group flex items-start justify-between gap-4 py-4">
                  <span>
                    <span className="block text-[0.9375rem] font-semibold text-slate-900 underline-offset-4 group-hover:underline">{l.title}</span>
                    <span className="mt-0.5 block text-sm text-slate-600">{l.text}</span>
                  </span>
                  <ArrowRight aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-slate-500 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 2. Website audits */}
      <section aria-labelledby="audit-title" className="bg-white py-16 lg:py-24">
        <div className="shell grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <div>
            <h2 id="audit-title" className={heading}>
              We check websites too
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600">
              The free audit runs over 70 checks on speed, search, security, mobile and content, then lists what to fix first.
            </p>
            <div className="mt-7 max-w-xl">
              <AuditForm />
            </div>
          </div>
          <div>
            <h3 className="text-base font-semibold text-slate-900">Want a person to do it?</h3>
            <p className="mt-2 max-w-xl text-base leading-relaxed text-slate-600">
              We read the results against your Search Console and analytics, throw out the false alarms and write up what to fix and in what order.
            </p>
            <dl className="mt-5 border-t border-slate-900/10">
              {paid.map((t) => (
                <div key={t.id} className="flex items-baseline justify-between gap-6 border-b border-slate-900/10 py-3.5">
                  <dt>
                    <span className="block text-[0.9375rem] font-semibold text-slate-900">{t.name}</span>
                    <span className="block text-sm text-slate-600">{t.turnaround}</span>
                  </dt>
                  <dd className="shrink-0 font-sora text-lg font-semibold tabular-nums text-slate-900">{tierPrice(t)}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-5 text-[0.9375rem]">
              <Link href="/services/website-audit" className={textLink}>
                See what each audit covers
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* 3. How the answer is made */}
      <section aria-labelledby="method-title" className="border-t border-slate-900/[0.07] bg-[#f7f8fb] py-16 lg:py-24">
        <div className="shell grid gap-10 lg:grid-cols-[20rem_1fr] lg:gap-20">
          <div>
            <h2 id="method-title" className={heading}>
              How we get to a yes or a no
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Found a spec that is out of date?{" "}
              <Link href="/contact" className={textLink}>
                Tell us
              </Link>{" "}
              and we will check it against the publisher. Our corrections are listed in the{" "}
              <Link href="/editorial-policy" className={textLink}>
                editorial policy
              </Link>
              .
            </p>
          </div>
          <dl className="grid gap-x-12 gap-y-9 sm:grid-cols-2">
            {method.map((m) => (
              <div key={m.title}>
                <dt className="text-lg font-semibold leading-snug text-slate-900">{m.title}</dt>
                <dd className="mt-2 text-[0.9375rem] leading-relaxed text-slate-600">{m.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 4. Questions */}
      <section aria-labelledby="faq-title" className="border-t border-slate-900/[0.07] bg-white py-16 lg:py-24">
        <div className="shell">
          <div className="mx-auto max-w-3xl">
            <h2 id="faq-title" className={heading}>
              Common questions
            </h2>
            <div className="mt-7">
              <ToolFaq items={homeFaqs} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
