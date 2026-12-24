import { Metadata } from "next";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BreadcrumbSchema } from "@/components/seo/SchemaMarkup";
import { generatePageMetadata } from "@/lib/seo/metadata";
import { siteConfig } from "@/data/config";
import { TOOL_ABOUT, TOOL_FACTS_CHECKED } from "@/data/tool-about";

export const metadata: Metadata = generatePageMetadata({
  title: "How We Test Our Tools",
  description: "How each free tool on Developers Matrix works, where its data comes from, where it runs and what it cannot do, in one place.",
  path: "/how-we-test-tools",
});

const principles: [string, string][] = [
  ["Real data, named", "When a tool relies on outside data, such as game requirements, benchmark results, wage figures or Google PageSpeed, the source is named on the tool page and dated where it changes."],
  ["Show the working", "Results explain themselves. The Website Audit lists every check that failed, the FPS and Bottleneck calculators say whether a figure was measured or estimated, and the AI Crawler Checker shows the exact robots.txt line behind each answer."],
  ["Test against known answers", "The FPS Calculator’s estimates are compared with the measured results for each game, and the size of the error is shown on its page. The AI Content Detector was rebuilt in September 2026 after our own test, and the results of that test are on its page."],
  ["Say what it cannot do", "Every tool page ends with an “About this tool” box that lists its limits, so you know when to trust a result and when to check it another way."],
];

export default function HowWeTestPage() {
  const tools = Object.entries(TOOL_ABOUT);
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: siteConfig.url },
          { name: "How We Test Our Tools", url: `${siteConfig.url}/how-we-test-tools` },
        ]}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-4xl font-bold mb-4">How We Test Our Tools</h1>
        <p className="text-muted-foreground mb-2">Last updated: December 2026. Tool facts checked {TOOL_FACTS_CHECKED}.</p>
        <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
          Every tool on Developers Matrix is free, and most run entirely in your browser. A free tool is only useful if you
          can trust what it tells you, so this page sets out how each one works, where its data comes from and what it
          cannot do. The tools are built and maintained by{" "}
          <Link href="/about" className="text-purple-700 underline underline-offset-2 dark:text-purple-300">Syed Bilal Shah</Link>.
        </p>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle as="h2">What we hold every tool to</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {principles.map(([title, text]) => (
                <div key={title}>
                  <h3 className="font-semibold text-foreground">{title}</h3>
                  <p className="mt-1 text-muted-foreground leading-relaxed">{text}</p>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle as="h2">A note on tool names</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed">
                Several tools have “AI” in their name. The AI Content Detector looks for signs of AI writing, and the
                AI Prompt Library holds prompts for AI assistants. The Resume Builder, Cover Letter Generator, Interview
                Simulator, Email Assistant and Startup Idea Generator do not run an AI model. They use fixed rules and text written by hand, and the
                Email Assistant can open your text in ChatGPT or Claude if you choose.
              </p>
            </CardContent>
          </Card>

          <section aria-labelledby="tool-list-title" className="space-y-4">
            <h2 id="tool-list-title" className="text-2xl font-bold pt-4">Tool by tool</h2>
            {tools.map(([path, t]) => (
              <Card key={path}>
                <CardHeader>
                  <CardTitle as="h3">
                    <Link href={path} className="hover:underline">{t.name}</Link>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <dl className="space-y-3 text-sm leading-relaxed">
                    <div><dt className="font-semibold text-foreground">How it works</dt><dd className="text-muted-foreground">{t.how}</dd></div>
                    {t.data && <div><dt className="font-semibold text-foreground">Data</dt><dd className="text-muted-foreground">{t.data}</dd></div>}
                    <div><dt className="font-semibold text-foreground">Where it runs</dt><dd className="text-muted-foreground">{t.runs}</dd></div>
                    <div><dt className="font-semibold text-foreground">What it cannot do</dt><dd className="text-muted-foreground">{t.limits}</dd></div>
                  </dl>
                </CardContent>
              </Card>
            ))}
          </section>

          <p className="text-sm text-muted-foreground">
            Found something wrong? Email{" "}
            <a href="mailto:info@developersmatrix.com" className="text-purple-700 underline underline-offset-2 dark:text-purple-300">info@developersmatrix.com</a>.
            Read our <Link href="/editorial-policy" className="text-purple-700 underline underline-offset-2 dark:text-purple-300">editorial policy</Link>.
          </p>
        </div>
      </div>
    </>
  );
}
