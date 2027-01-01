import { Metadata } from "next";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BreadcrumbSchema } from "@/components/seo/SchemaMarkup";
import { generatePageMetadata } from "@/lib/seo/metadata";
import { siteConfig } from "@/data/config";

export const metadata: Metadata = generatePageMetadata({
  title: "Editorial Policy: How We Source and Check Content",
  description: "Who writes Developers Matrix, how AI assistants are used, where our facts come from, what we never publish, and how to report a mistake.",
  path: "/editorial-policy",
});

// Real corrections only, newest first. Add one whenever a published fact is fixed.
const corrections = [
  ["January 2027", "Quantum computing report: NIST replaced its timeline on 30 December 2026. RSA is deprecated after 2028, not 2030, and is planned to be disallowed after 2032, not 2035. Elliptic curves under 384 bits are already deprecated."],
  ["January 2027", "AI automation agency pricing guide: the UK price study now covers 295 agencies, and the median monthly plan starts at £193. We had quoted £250 from an earlier edition."],
  ["January 2027", "Can You Run It game pages: 18 games had missing or outdated platforms, mostly Switch 2, PS5 and Xbox versions released since launch. Fortnite no longer lists Mac."],
  ["January 2027", "Can You Run It game pages: older graphics cards such as the GTX 1060 and GTX 1650 were sorted with our own speed estimates. They now use Tom’s Hardware test results, and the cards listed as meeting a spec changed on 20 game pages."],
  ["January 2027", "Windows 11 games tracker: seven release dates were one day early, because Steam’s US store page shows the day before when a game unlocks around midnight."],
  ["January 2027", "AI coding pages: Cursor was renamed Grok Build on 30 November 2026. Our pages now say so and use its current prices."],
  ["January 2027", "AI side hustles report: Lemon Squeezy takes no new sellers, Teachers Pay Teachers refuses resources that are mostly AI made, and Etsy does not allow AI prompt bundles. We had suggested all three. The US reporting limit for 2027 is $2,100."],
  ["January 2027", "Free resume builder comparison: Teal’s free plan does include unlimited PDF downloads, so four of the seven builders pass our test. We had said three, and that Teal did not say. We also corrected Canva’s price history."],
  ["January 2027", "Cover letter guide: Novoresume’s HR survey is from 2025, not 2026, and Insight Global’s survey ran in October 2024, not 2025."],
  ["January 2027", "Technical interview guide: advice we credited to Google’s own candidate guide comes from a 2013 magazine article that Google’s research site lists."],
  ["January 2027", "ATS resume guide and job search plan: the new California and Colorado rights cover residents of those states, and only some employers and tools. We had made them sound wider."],
  ["January 2027", "AI agents examples article: Microsoft Agent Framework replaced AutoGen and Semantic Kernel in our table, and the Kaiser Permanente figures now give the right period and the study’s own limits."],
  ["January 2027", "TikTok algorithm report: TikTok’s Transparency Center does name saving a video among the things its system predicts. We had said it did not."],
  ["January 2027", "Website audit guide and Website Audit page: Ahrefs starts at $29 a month. We had listed $129, which is its next plan."],
  ["January 2027", "On page SEO guide: Google says there is no single page experience signal. We had called it one signal among many."],
  ["January 2027", "AI Crawler Checker: a robots.txt line that names a bot with a version number, such as GPTBot/1.2, or that applies to Applebot through Googlebot’s rules, was read wrongly in some cases. Both are fixed."],
  ["January 2027", "GTA 6 page: the Metacritic score is 98. It opened at 99."],
  ["January 2027", "Editorial policy: this page said every claim is checked before it is published. A full recheck of the site in January 2027 found claims that were wrong or went further than their source, so the page now says what we really do."],
  ["December 2026", "AI automation agency pricing guide: removed every price range we could not trace to a source, including hourly rates, retainers and agency income. It now lists prices that named agencies and marketplaces publish."],
  ["December 2026", "AI automation business ideas guide: removed prices, profit projections and market figures that had no source we could check."],
  ["December 2026", "Small business website study: the title said we audited 255 sites. We checked 255 addresses and audited the 167 working sites, and the title now says so. No number in the study changed. We also added a line saying that we sell website audits."],
  ["December 2026", "Website audit checklist: corrected advice on redirects, deleted pages, paging tags and schema markup against Google's documentation, and removed file size and speed savings we could not source."],
  ["December 2026", "Website Audit page: replaced out of date Ahrefs and Semrush prices, and an unsourced price range for agency audits, with figures from their pricing pages and a published survey."],
  ["December 2026", "AI coding assistants comparison: corrected the prices of the larger Claude and ChatGPT plans."],
  ["December 2026", "AI agent examples article: removed ChatGPT agent, which OpenAI has withdrawn, and added a documented example from Danfoss."],
  ["December 2026", "TikTok algorithm report: we had said the US version was still to be retrained. TikTok told US lawmakers on 15 December 2026 that it has already been rebuilt."],
  ["December 2026", "GTA 6 pages and Can You Run It: Red Dead Redemption 2 reached PC just over twelve months after consoles. We had said thirteen."],
  ["December 2026", "AI cybersecurity threat report: one in five organizations reported a security incident involving an AI system. We had called these breaches."],
  ["December 2026", "Tools page: changed the headline from AI Powered Tools to Free Online Tools, because no AI model runs behind them."],
  ["December 2026", "AI side hustles report: removed claims about who earns the most and how long it takes to go full time, because we had no source for them."],
  ["December 2026", "AI tools for developers article: rewritten. The old version quoted a survey and future satisfaction scores that we could not trace to any source. The new one uses published surveys and prices we checked on 24 December 2026."],
  ["December 2026", "Resume Builder, Cover Letter Generator and Interview Simulator pages: removed claims that they were the best of their kind, that hiring software rejects most resumes, and that practice sessions improve results by a set amount. The pages now say plainly that these tools follow fixed rules and use no AI model."],
  ["December 2026", "Cover Letter Generator: letters could describe a skill as something the job posting asked for when only some of the listed skills were in it. They now name only the ones the posting mentions."],
  ["December 2026", "On page SEO checklist: rewritten against Google's documentation. We removed before and after ranking figures and title test results for this site that we could not back up with saved data, and corrected advice that had gone out of date, including FAQ rich results and the retired Mobile Friendly Test."],
  ["December 2026", "Homepage, tools listing and Website Audit page: corrected wording that said every tool runs in your browser. Most do, but the Website Audit, AI Crawler Checker, AI Content Detector, Interview Simulator and Can You Run It send your input to our server."],
  ["November 2026", "AI cybersecurity trend report: replaced misquoted figures with the numbers published by Verizon, CrowdStrike and IBM, and removed timeline entries and a cost calculator we could not source."],
  ["November 2026", "Free resume builder comparison: corrected what it said about our own Resume Builder (it uses no AI model, has three templates and downloads as PDF or plain text) and added a note that the tool is ours."],
  ["November 2026", "Homepage and tool pages: replaced the claim of “20+” tools with the real count, which is now worked out from the tool list itself."],
  ["November 2026", "Privacy Policy, Terms and Cookie Policy: corrected to say the site is operated from Pakistan and removed text about accounts, which the site does not have."],
  ["September 2026", "AI Content Detector: replaced the original method after our own test showed it scored almost every text around 30 percent, whoever wrote it."],
];

const sections: { title: string; body: React.ReactNode }[] = [
  {
    title: "Who is behind the content",
    body: (
      <>
        Developers Matrix is run by Syed Bilal Shah, a full stack developer who has worked in web development, SEO and
        digital marketing since 2018 and cofounded OviTech Global. He decides what is published and reviews it before it
        goes live. You can read more about him on the <Link href="/about" className="text-purple-700 underline underline-offset-2 dark:text-purple-300">About page</Link>.
      </>
    ),
  },
  {
    title: "How we use AI",
    body: "We use AI assistants to help draft text and write code, as many small teams do. They do not decide what is true. We check figures, dates and claims against named sources before a page goes live, and check again later, because sources change and we miss things. What we cannot verify is reworded, marked as unconfirmed or cut.",
  },
  {
    title: "Where our facts come from",
    body: "We go to the original source first: a publisher’s own spec page for a game, the report itself for a statistic, and the official documentation or standard for anything technical. Figures that change over time carry the date we checked them. When the original is not public and we rely on a news summary, the page says so and links it.",
  },
  {
    title: "What we will not publish",
    body: "Invented statistics, made up quotes, fake reviews or testimonials, and rankings paid for by a company. We do not use affiliate links.",
  },
  {
    title: "When our own tools appear in our content",
    body: "Some guides compare tools, and sometimes one of them is ours. When that happens, the page says so where the comparison starts, so you can weigh it.",
  },
  {
    title: "Advertising",
    body: "The site is free because it shows ads served by Google AdSense. Sponsored articles and paid website audits help pay for it too. Advertisers do not see our content before it is published and have no say in what we write.",
  },
  {
    title: "Sponsored mentions",
    body: "Some articles include a sponsored mention, where a company is featured in return for payment or a similar arrangement. We label it on the page right next to the mention, mark its links as sponsored for search engines, and still check every claim in it against the company’s own published source.",
  },
  {
    title: "Updates and dates",
    body: "An “Updated” date changes only when the words, data or features on a page change, not for design tweaks. Pages built on data that is republished, such as game requirements, wage data and security reports, are checked again when the source releases new figures.",
  },
];

export default function EditorialPolicyPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: siteConfig.url },
          { name: "Editorial Policy", url: `${siteConfig.url}/editorial-policy` },
        ]}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-4xl font-bold mb-4">Editorial Policy</h1>
        <p className="text-muted-foreground mb-2">Last updated: January 2027</p>
        <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
          Developers Matrix publishes free tools, guides and trend reports. This page explains who writes them, where the
          facts come from, and what happens when we get something wrong.
        </p>

        <div className="space-y-6">
          {sections.map((s) => (
            <Card key={s.title}>
              <CardHeader>
                <CardTitle as="h2">{s.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">{s.body}</p>
              </CardContent>
            </Card>
          ))}

          <Card>
            <CardHeader>
              <CardTitle as="h2">Corrections</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                If you spot a mistake, email{" "}
                <a href="mailto:info@developersmatrix.com" className="text-purple-700 underline underline-offset-2 dark:text-purple-300">info@developersmatrix.com</a>{" "}
                with the page and what is wrong. We check it against the source and fix it. Corrections that change a
                fact are listed here.
              </p>
              <ul className="space-y-3">
                {corrections.map(([when, what]) => (
                  <li key={what} className="text-sm leading-relaxed text-muted-foreground">
                    <span className="font-semibold text-foreground">{when}:</span> {what}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <p className="text-sm text-muted-foreground">
            See also{" "}
            <Link href="/how-we-test-tools" className="text-purple-700 underline underline-offset-2 dark:text-purple-300">how we test our tools</Link>.
          </p>
        </div>
      </div>
    </>
  );
}
