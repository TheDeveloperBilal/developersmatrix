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
    body: "We use AI assistants to help draft text and write code, as many small teams do. They do not decide what is true. Before a page is published, every figure, date and claim on it is checked against a named source, and anything we cannot verify is cut.",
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
    body: "The site is free because it shows ads served by Google AdSense. Advertisers do not see our content before it is published and have no say in what we write.",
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
        <p className="text-muted-foreground mb-2">Last updated: December 2026</p>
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
