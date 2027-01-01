import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { 
  ArrowLeft, 
  Clock, 
  Calendar, 
  Tag, 
  Share2, 
  Bookmark,
  Lightbulb,
  BookOpen,
  Rocket,
  CheckCircle,
  ExternalLink,
  ChevronRight
} from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { 
  getTrendBySlug, 
  getIndexableTrendSlugs, 
  getRelatedTrends, 
  getAllCategories,
  getHotTrends
} from '@/data/trends-data';
import { getRelatedToolsForTrend, getRelatedBlogPostsForTrend } from '@/data/cross-links';
import { siteConfig } from '@/data/config';
import { ArticleSchema, BreadcrumbSchema } from '@/components/seo/SchemaMarkup';

interface TrendPageProps {
  params: Promise<{
    slug: string;
  }>;
}

// Trends marked noindex in trends-data.ts are offline until they are rewritten
// from named sources. Remove the flag there to publish one again.
export const dynamicParams = false;

export async function generateStaticParams() {
  return getIndexableTrendSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: TrendPageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const trend = getTrendBySlug(resolvedParams.slug);

  if (!trend) {
    return {
      title: 'Trend Not Found',
    };
  }

  return {
    title: trend.metaTitle,
    description: trend.metaDescription,
    keywords: trend.keywords,
    alternates: {
      canonical: trend.canonicalUrl || `${siteConfig.url}/trends/${resolvedParams.slug}`,
    },
    // Spelled out because a page level robots value replaces the root layout's.
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, 'max-video-preview': -1, 'max-image-preview': 'large', 'max-snippet': -1 },
    },
    openGraph: {
      title: trend.title,
      description: trend.subtitle,
      url: trend.canonicalUrl || `${siteConfig.url}/trends/${resolvedParams.slug}`,
      siteName: siteConfig.name,
      type: 'article',
      tags: trend.tags,
      publishedTime: trend.publishedAt,
      modifiedTime: trend.updatedAt,
      authors: [trend.author],
    },
    twitter: {
      card: 'summary_large_image',
      title: trend.title,
      description: trend.subtitle,
    },
  };
}

export default async function TrendPage({ params }: TrendPageProps) {
  const resolvedParams = await params;
  const trend = getTrendBySlug(resolvedParams.slug);

  if (!trend) {
    notFound();
  }

  const relatedTrends = getRelatedTrends(resolvedParams.slug, 4);
  const relatedTools = getRelatedToolsForTrend(resolvedParams.slug);
  const relatedBlogPosts = getRelatedBlogPostsForTrend(resolvedParams.slug);
  const categories = getAllCategories();
  const categoryInfo = categories.find(c => c.id === trend.category);
  // Since Round 54 only one trend is indexable, so these lists can be empty.
  // Each block below is hidden when it has nothing to show.
  const hotTrends = getHotTrends(3).filter((t) => t.slug !== resolvedParams.slug);

  const colorMap: Record<string, string> = {
    violet: 'text-violet-700 dark:text-violet-400',
    purple: 'text-purple-700 dark:text-purple-400',
    green: 'text-green-700 dark:text-green-400',
    pink: 'text-pink-700 dark:text-pink-400',
    blue: 'text-blue-700 dark:text-blue-400',
    red: 'text-red-700 dark:text-red-400',
    cyan: 'text-cyan-700 dark:text-cyan-400',
    orange: 'text-orange-700 dark:text-orange-400',
    emerald: 'text-emerald-700 dark:text-emerald-400',
    amber: 'text-amber-700 dark:text-amber-400'
  };

  const bgColorMap: Record<string, string> = {
    violet: 'bg-violet-100 dark:bg-violet-500/10',
    purple: 'bg-purple-100 dark:bg-purple-500/10',
    green: 'bg-green-100 dark:bg-green-500/10',
    pink: 'bg-pink-100 dark:bg-pink-500/10',
    blue: 'bg-blue-100 dark:bg-blue-500/10',
    red: 'bg-red-100 dark:bg-red-500/10',
    cyan: 'bg-cyan-100 dark:bg-cyan-500/10',
    orange: 'bg-orange-100 dark:bg-orange-500/10',
    emerald: 'bg-emerald-100 dark:bg-emerald-500/10',
    amber: 'bg-amber-100 dark:bg-amber-500/10'
  };

  const categoryColor = colorMap[categoryInfo?.color || 'violet'];
  const categoryBg = bgColorMap[categoryInfo?.color || 'violet'];

  return (
    <article className="min-h-screen">
      {/* Breadcrumb Schema */}
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: siteConfig.url },
          { name: 'Trend Radar', url: `${siteConfig.url}/trends` },
          { name: trend.title, url: `${siteConfig.url}/trends/${resolvedParams.slug}` }
        ]}
      />
      {/* FAQ Schema JSON-LD */}
      {trend.content.faqs && trend.content.faqs.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              mainEntity: trend.content.faqs.map((faq) => ({
                '@type': 'Question',
                name: faq.question,
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: faq.answer,
                },
              })),
            }),
          }}
        />
      )}
      {/* Article Schema */}
      <ArticleSchema
        headline={trend.title}
        description={trend.subtitle}
        url={`${siteConfig.url}/trends/${resolvedParams.slug}`}
        datePublished={trend.publishedAt}
        dateModified={trend.updatedAt}
        author={trend.author}
        image={`${siteConfig.url}/trends/${resolvedParams.slug}/opengraph-image`}
        articleSection={trend.tags?.[0]}
      />
      {/* Hero Section */}
      <header className="bg-gradient-to-br from-purple-50 via-white to-blue-50 dark:from-slate-900 dark:via-purple-900/10 dark:to-slate-900 pt-8 pb-12">
        <div className="shell">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400 mb-6">
            <Link href="/trends" className="hover:text-purple-600 dark:hover:text-purple-400 transition-colors">
              Trend Radar
            </Link>
            <ChevronRight className="w-4 h-4" />
            <span className={categoryColor}>{categoryInfo?.name}</span>
          </nav>

          {/* Category & Status */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-4">
            <Badge className={`${categoryBg} ${categoryColor} border-0`}>
              {categoryInfo?.name}
            </Badge>
            {trend.trending && (
              <Badge className="bg-green-100 dark:bg-green-500/10 text-green-700 dark:text-green-400 border-0">
                Trending
              </Badge>
            )}
            {trend.hot && (
              <Badge className="bg-orange-100 dark:bg-orange-500/10 text-orange-700 dark:text-orange-400 border-0">
                Hot
              </Badge>
            )}
          </div>

          {/* Title */}
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            {trend.title}
          </h1>

          {/* Subtitle */}
          <p className="text-xl text-slate-600 dark:text-slate-400 mb-6">
            {trend.subtitle}
          </p>

          {/* Meta */}
          <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500 dark:text-slate-400">
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              <span>{trend.readTime} min read</span>
            </div>
            <div className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              <span>Updated {new Date(trend.updatedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
            </div>
            <div className="flex items-center gap-1">
              <span>By {trend.author}</span>
            </div>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mt-6">
            {trend.tags.map((tag) => (
              <span 
                key={tag} 
                className="px-3 py-1 text-sm bg-slate-100 dark:bg-slate-800 rounded-full text-slate-600 dark:text-slate-400"
              >
                #{tag}
              </span>
            ))}
          </div>

          {/* Quick Answer — Critical for AI Citations & Featured Snippets */}
          {trend.content.quickAnswer && (
            <div className="mt-8 p-5 rounded-xl bg-blue-50 dark:bg-blue-500/10 border border-blue-100 dark:border-blue-500/20">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                <span className="text-xs font-semibold text-blue-700 dark:text-blue-400 uppercase tracking-wider">Quick Answer</span>
              </div>
              <p className="text-slate-800 dark:text-slate-200 font-medium leading-relaxed">
                {trend.content.quickAnswer}
              </p>
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <div className="shell py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Article Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Introduction */}
            <section className="prose prose-slate dark:prose-invert max-w-none">
              <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed">
                {trend.description}
              </p>
            </section>

            {/* Who Should Read This */}
            {trend.content.whoShouldRead && (
              <section className="p-5 rounded-xl bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-500/5 dark:to-orange-500/5 border border-amber-100 dark:border-amber-500/20">
                <div className="flex items-center gap-2 mb-3">
                  <svg className="w-4 h-4 text-amber-700 dark:text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                  <span className="text-sm font-semibold text-amber-800 dark:text-amber-400 uppercase tracking-wider">Who Should Read This</span>
                </div>
                <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                  {trend.content.whoShouldRead}
                </p>
              </section>
            )}

            {/* Why It Matters */}
            <section className="p-6 rounded-2xl bg-purple-50 dark:bg-purple-500/5 border border-purple-100 dark:border-purple-500/20">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-purple-100 dark:bg-purple-500/20 rounded-lg">
                  <Lightbulb className="w-5 h-5 text-purple-700 dark:text-purple-400" />
                </div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">Why This Matters</h2>
              </div>
              <div className="prose prose-slate dark:prose-invert max-w-none text-slate-700 dark:text-slate-300"><ReactMarkdown>
                {trend.content.whyItMatters}
              </ReactMarkdown></div>
            </section>

            {/* Beginner Explanation */}
            <section>
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-blue-100 dark:bg-blue-500/20 rounded-lg">
                  <BookOpen className="w-5 h-5 text-blue-700 dark:text-blue-400" />
                </div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">Getting Started</h2>
              </div>
              <div className="prose prose-slate dark:prose-invert max-w-none text-slate-700 dark:text-slate-300"><ReactMarkdown>
                {trend.content.beginnerExplanation}
              </ReactMarkdown></div>
            </section>

            {/* Advanced Insights */}
            <section>
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-amber-100 dark:bg-amber-500/20 rounded-lg">
                  <Rocket className="w-5 h-5 text-amber-700 dark:text-amber-400" />
                </div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">Advanced Insights</h2>
              </div>
              <div className="prose prose-slate dark:prose-invert max-w-none text-slate-700 dark:text-slate-300"><ReactMarkdown>
                {trend.content.advancedInsights}
              </ReactMarkdown></div>
            </section>

            {/* Hustle Comparison Table */}
            {trend.content.hustleTable && trend.content.hustleTable.length > 0 && (
              <section>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
                  15 AI Side Hustles at a Glance
                </h2>
                <p className="text-slate-600 dark:text-slate-400 mb-4">
                  Compare all 15 hustles by the tools people use, how the work gets paid, how hard it is to start, and who each one suits.
                </p>
                <div className="rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-slate-50 dark:bg-slate-800/50">
                        <TableHead className="font-bold">Hustle</TableHead>
                        <TableHead className="font-bold">Top Tools</TableHead>
                        <TableHead className="font-bold">How You Get Paid</TableHead>
                        <TableHead className="font-bold">Barrier</TableHead>
                        <TableHead className="font-bold">Best For</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {trend.content.hustleTable.map((row, i) => (
                        <TableRow key={i} className="hover:bg-purple-50/50 dark:hover:bg-purple-500/5">
                          <TableCell className="font-medium text-slate-900 dark:text-white">{row.name}</TableCell>
                          <TableCell className="text-slate-600 dark:text-slate-400">{row.tools}</TableCell>
                          <TableCell className="text-slate-700 dark:text-slate-300">{row.earningCeiling}</TableCell>
                          <TableCell>
                            <Badge className={
                              row.barrier === 'Low'
                                ? 'bg-green-100 text-green-700 dark:bg-green-500/10 dark:text-green-400 border-0'
                                : row.barrier === 'Medium'
                                ? 'bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400 border-0'
                                : 'bg-red-100 text-red-700 dark:bg-red-500/10 dark:text-red-400 border-0'
                            }>
                              {row.barrier}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-slate-600 dark:text-slate-400">{row.bestFor}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </section>
            )}

            {/* Earning Ranges by Experience */}
            {trend.content.earningRanges && trend.content.earningRanges.length > 0 && (
              <section>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
                  Estimated Income by Experience Level
                </h2>
                <p className="text-slate-600 dark:text-slate-400 mb-4">
                  Rough estimates of what is possible with steady effort, not guarantees. For comparison, the median US side hustle earned $200 a month in Bankrate&apos;s June 2025 survey.
                </p>
                <div className="rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-slate-50 dark:bg-slate-800/50">
                        <TableHead className="font-bold">Hustle</TableHead>
                        <TableHead className="font-bold text-green-700 dark:text-green-400">Beginner</TableHead>
                        <TableHead className="font-bold text-blue-700 dark:text-blue-400">Intermediate</TableHead>
                        <TableHead className="font-bold text-purple-700 dark:text-purple-400">Pro</TableHead>
                        <TableHead className="font-bold">First $</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {trend.content.earningRanges.map((row, i) => (
                        <TableRow key={i} className="hover:bg-blue-50/50 dark:hover:bg-blue-500/5">
                          <TableCell className="font-medium text-slate-900 dark:text-white">{row.hustle}</TableCell>
                          <TableCell className="text-green-700 dark:text-green-400">{row.beginner}</TableCell>
                          <TableCell className="text-blue-700 dark:text-blue-400">{row.intermediate}</TableCell>
                          <TableCell className="text-purple-700 dark:text-purple-400 font-semibold">{row.pro}</TableCell>
                          <TableCell className="text-slate-500 dark:text-slate-400 text-sm">{row.timeToFirstDollar}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </section>
            )}

            {/* Real World Examples */}
            <section>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Real World Examples</h2>
              <div className="space-y-3">
                {trend.content.realWorldExamples.map((example, index) => (
                  <div key={index} className="flex items-start gap-3 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50">
                    <CheckCircle className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                    <div className="min-w-0 text-slate-700 dark:text-slate-300 [&_a]:underline [&_a]:underline-offset-2">
                      <ReactMarkdown>{example}</ReactMarkdown>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Industry Examples */}
            {trend.content.industryExamples && trend.content.industryExamples.length > 0 && (
              <section>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">AI Agent Examples by Industry</h2>
                <p className="text-slate-600 dark:text-slate-400 mb-6">
                  See how autonomous AI agents are deployed across different sectors. Each example includes the company, use case, and measurable results.
                </p>
                <div className="space-y-4">
                  {trend.content.industryExamples.map((item, index) => (
                    <div key={index} className="p-5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-purple-300 dark:hover:border-purple-500/50 transition-colors">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge className="bg-purple-100 dark:bg-purple-500/10 text-purple-700 dark:text-purple-400 border-0">
                          {item.industry}
                        </Badge>
                      </div>
                      <h3 className="font-semibold text-slate-900 dark:text-white mb-1">{item.company}</h3>
                      <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">{item.description}</p>
                      <div className="p-3 rounded-lg bg-green-50 dark:bg-green-500/5 border border-green-100 dark:border-green-500/20">
                        <p className="text-sm text-green-700 dark:text-green-400">
                          <span className="font-semibold">Results: </span>{item.results}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Tools & Platforms */}
            <section>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Tools & Platforms</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {trend.content.tools.map((tool) => (
                  <div 
                    key={tool.name} 
                    className="p-4 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-purple-300 dark:hover:border-purple-500/50 transition-colors"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold text-slate-900 dark:text-white">{tool.name}</h3>
                      {tool.url && (
                        <a 
                          href={tool.url} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          aria-label={`Visit ${tool.name} (opens in a new tab)`}
                          className="-m-2 p-2 text-purple-700 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300"
                        >
                          <ExternalLink className="w-4 h-4" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-400">{tool.description}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Future Scope */}
            <section className="p-6 rounded-2xl bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-500/5 dark:to-purple-500/5 border border-blue-100 dark:border-blue-500/20">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Looking Ahead</h2>
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                {trend.content.futureScope}
              </p>
            </section>

            {/* Step-by-Step Guides */}
            {trend.content.stepByStepGuides && trend.content.stepByStepGuides.length > 0 && (
              <section>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
                  Step-by-Step: How to Start Each Hustle
                </h2>
                <p className="text-slate-600 dark:text-slate-400 mb-6">
                  A short plan for each idea, from the first setup to the first paid job.
                </p>
                <div className="space-y-6">
                  {trend.content.stepByStepGuides.map((guide, idx) => (
                    <div
                      key={idx}
                      className="p-5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                    >
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-8 h-8 rounded-full bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-400 flex items-center justify-center text-sm font-bold">
                          {idx + 1}
                        </div>
                        <h3 className="font-semibold text-slate-900 dark:text-white">{guide.hustle}</h3>
                      </div>
                      <ol className="space-y-2">
                        {guide.steps.map((step, sIdx) => (
                          <li key={sIdx} className="flex items-start gap-3">
                            <span className="w-5 h-5 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-400 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                              {sIdx + 1}
                            </span>
                            <span className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed">{step}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  ))}
                </div>
              </section>
            )}

        {/* FAQ Section */}
            {trend.content.faqs && trend.content.faqs.length > 0 && (
              <section className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
                <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Frequently Asked Questions</h2>
                <div className="space-y-4">
                  {trend.content.faqs.map((faq, index) => (
                    <div key={index} className="p-4 rounded-xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700">
                      <h3 className="font-semibold text-slate-900 dark:text-white mb-2">{faq.question}</h3>
                      <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{faq.answer}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Industry Statistics */}
            {trend.content.statistics && trend.content.statistics.length > 0 && (
              <section>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Industry Statistics</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {trend.content.statistics.map((stat, index) => (
                    <div key={index} className="p-5 rounded-xl bg-gradient-to-br from-purple-50 to-blue-50 dark:from-purple-500/5 dark:to-blue-500/5 border border-purple-100 dark:border-purple-500/20">
                      <p className="text-2xl font-bold text-purple-700 dark:text-purple-400 mb-1">{stat.value}</p>
                      <p className="text-sm text-slate-700 dark:text-slate-300">{stat.label}</p>
                      {stat.source && <p className="text-xs text-slate-400 mt-2">Source: {stat.source}</p>}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Expert Commentary */}
            {trend.content.expertCommentary && (
              <section className="p-6 rounded-2xl bg-amber-50 dark:bg-amber-500/5 border border-amber-100 dark:border-amber-500/20">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-amber-100 dark:bg-amber-500/20 rounded-lg">
                    <svg className="w-5 h-5 text-amber-700 dark:text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                    </svg>
                  </div>
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white">Expert Perspective</h2>
                </div>
                <p className="text-slate-700 dark:text-slate-300 leading-relaxed italic">
                  {trend.content.expertCommentary}
                </p>
              </section>
            )}

            {/* Comparison Section */}
            {trend.content.comparisons && trend.content.comparisons.length > 0 && (
              <section>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Detailed Comparison</h2>
                <div className="space-y-4">
                  {trend.content.comparisons.map((item, index) => (
                    <div key={index} className="p-5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                      <h3 className="font-semibold text-slate-900 dark:text-white mb-3">{item.name}</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <p className="text-sm font-medium text-green-700 dark:text-green-400 mb-2">Pros</p>
                          <ul className="space-y-1">
                            {item.pros.map((pro, i) => (
                              <li key={i} className="text-sm text-slate-600 dark:text-slate-400 flex items-start gap-2">
                                <span className="text-green-500 shrink-0">+</span> {pro}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <p className="text-sm font-medium text-red-700 dark:text-red-400 mb-2">Cons</p>
                          <ul className="space-y-1">
                            {item.cons.map((con, i) => (
                              <li key={i} className="text-sm text-slate-600 dark:text-slate-400 flex items-start gap-2">
                                <span className="text-red-400 shrink-0">-</span> {con}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Action Steps */}
            {trend.content.actionSteps && trend.content.actionSteps.length > 0 && (
              <section className="p-6 rounded-2xl bg-gradient-to-br from-emerald-50 to-green-50 dark:from-emerald-500/5 dark:to-green-500/5 border border-emerald-100 dark:border-emerald-500/20">
                <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Action Steps: Get Started Today</h2>
                <div className="space-y-3">
                  {trend.content.actionSteps.map((step, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className="w-7 h-7 rounded-full bg-emerald-500 text-white flex items-center justify-center text-sm font-bold shrink-0">
                        {index + 1}
                      </div>
                      <div className="min-w-0 pt-0.5 leading-relaxed text-slate-700 dark:text-slate-300 [&_a]:underline [&_a]:underline-offset-2">
                        <ReactMarkdown>{step}</ReactMarkdown>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Key Takeaways */}
            <section>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Key Takeaways</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {trend.content.keyTakeaways.map((takeaway, index) => (
                  <div 
                    key={index} 
                    className="flex items-center gap-3 p-4 rounded-xl bg-green-50 dark:bg-green-500/5 border border-green-100 dark:border-green-500/20"
                  >
                    <div className="w-6 h-6 rounded-full bg-green-500 text-white flex items-center justify-center text-sm font-bold shrink-0">
                      {index + 1}
                    </div>
                    <p className="text-slate-700 dark:text-slate-300 text-sm">{takeaway}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Resources */}
            <section>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Learn More</h2>
              <div className="space-y-3">
                {trend.content.resources.map((resource, index) => (
                  <a
                    key={index}
                    href={resource.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors group"
                  >
                    <div className="flex items-center gap-3">
                      <Badge variant="outline" className="text-xs">
                        {resource.type}
                      </Badge>
                      <span className="text-slate-700 dark:text-slate-300 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                        {resource.title}
                      </span>
                    </div>
                    <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-purple-500 transition-colors" />
                  </a>
                ))}
              </div>
            </section>

            {/* LLM-Citable Sections - Only for cybersecurity trend */}
            {trend.slug === 'ai-cybersecurity-threats-protection-2026' && (
              <>
                {/* What a breach costs: IBM Cost of a Data Breach Report 2026 */}
                <section className="p-6 rounded-2xl bg-red-50 dark:bg-red-500/5 border border-red-100 dark:border-red-500/20">
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
                    What a Data Breach Costs
                  </h2>
                  <p className="text-slate-700 dark:text-slate-300 leading-relaxed mb-4">
                    These are the headline figures from IBM&apos;s Cost of a Data Breach Report 2026, published in July 2026. They are averages across the organizations IBM studied, so treat them as a guide to scale rather than a price for your own business.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                    <div className="bg-white dark:bg-slate-800 rounded-xl p-4 border border-slate-200 dark:border-slate-700">
                      <h3 className="font-semibold text-slate-900 dark:text-white mb-2">Average Cost of a Breach</h3>
                      <p className="text-2xl font-bold text-red-700 dark:text-red-400">$4.99M</p>
                      <p className="text-xs text-slate-600 dark:text-slate-400">Global average, up 12% on 2025 and the highest IBM has recorded</p>
                    </div>
                    <div className="bg-white dark:bg-slate-800 rounded-xl p-4 border border-slate-200 dark:border-slate-700">
                      <h3 className="font-semibold text-slate-900 dark:text-white mb-2">Time to Identify and Contain</h3>
                      <p className="text-2xl font-bold text-red-700 dark:text-red-400">247 days</p>
                      <p className="text-xs text-slate-600 dark:text-slate-400">Up from 241 days in IBM&apos;s 2025 report</p>
                    </div>
                    <div className="bg-white dark:bg-slate-800 rounded-xl p-4 border border-slate-200 dark:border-slate-700">
                      <h3 className="font-semibold text-slate-900 dark:text-white mb-2">Saved With Security AI</h3>
                      <p className="text-2xl font-bold text-green-700 dark:text-green-400">$1.93M</p>
                      <p className="text-xs text-slate-600 dark:text-slate-400">Lower average cost for organizations using security AI and automation extensively, compared with those using none</p>
                    </div>
                    <div className="bg-white dark:bg-slate-800 rounded-xl p-4 border border-slate-200 dark:border-slate-700">
                      <h3 className="font-semibold text-slate-900 dark:text-white mb-2">Incidents Involving AI Systems</h3>
                      <p className="text-2xl font-bold text-orange-700 dark:text-orange-400">1 in 5</p>
                      <p className="text-xs text-slate-600 dark:text-slate-400">Organizations reporting a security incident with an AI model or application, up from about 1 in 8 a year earlier</p>
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    Source: <a href="https://www.ibm.com/reports/data-breach" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">IBM Cost of a Data Breach Report 2026</a>; <a href="https://www.helpnetsecurity.com/2026/07/30/ibm-cost-of-a-data-breach-2026/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">Help Net Security summary, July 30, 2026</a>.
                  </p>
                </section>

                {/* Record of 2026 security reports and events */}
                <section>
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
                    What Happened in 2026: A Security Timeline
                  </h2>
                  <div className="space-y-4">
                    <div className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className="w-3 h-3 rounded-full bg-red-500"></div>
                        <div className="w-0.5 h-full bg-slate-200 dark:bg-slate-700"></div>
                      </div>
                      <div className="pb-4">
                        <p className="text-sm font-semibold text-red-700 dark:text-red-400">February 2026</p>
                        <p className="text-slate-700 dark:text-slate-300 text-sm">CrowdStrike&apos;s 2026 Global Threat Report finds the average eCrime breakout time fell to 29 minutes in 2025, with the fastest breakout observed at 27 seconds. Attacks by groups that use AI rose 89%.</p>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className="w-3 h-3 rounded-full bg-orange-500"></div>
                        <div className="w-0.5 h-full bg-slate-200 dark:bg-slate-700"></div>
                      </div>
                      <div className="pb-4">
                        <p className="text-sm font-semibold text-orange-700 dark:text-orange-400">May 2026</p>
                        <p className="text-slate-700 dark:text-slate-300 text-sm">Verizon&apos;s 2026 Data Breach Investigations Report finds exploited software flaws (31% of breaches) have overtaken stolen credentials as the most common way in, and 48% of breaches involved a third party.</p>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                        <div className="w-0.5 h-full bg-slate-200 dark:bg-slate-700"></div>
                      </div>
                      <div className="pb-4">
                        <p className="text-sm font-semibold text-yellow-800 dark:text-yellow-400">July 2026</p>
                        <p className="text-slate-700 dark:text-slate-300 text-sm">IBM&apos;s Cost of a Data Breach Report 2026 puts the global average cost of a breach at a record $4.99 million, up 12%, with 247 days on average to identify and contain a breach.</p>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                        <div className="w-0.5 h-full bg-slate-200 dark:bg-slate-700"></div>
                      </div>
                      <div className="pb-4">
                        <p className="text-sm font-semibold text-blue-700 dark:text-blue-400">September 2026</p>
                        <p className="text-slate-700 dark:text-slate-300 text-sm">From 11 September, the EU Cyber Resilience Act requires manufacturers of products with digital elements to report actively exploited vulnerabilities and severe incidents, with an early warning due within 24 hours.</p>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className="w-3 h-3 rounded-full bg-orange-500"></div>
                        <div className="w-0.5 h-full bg-slate-200 dark:bg-slate-700"></div>
                      </div>
                      <div className="pb-4">
                        <p className="text-sm font-semibold text-orange-700 dark:text-orange-400">October 2026</p>
                        <p className="text-slate-700 dark:text-slate-300 text-sm">Microsoft&apos;s 2026 Digital Defense Report says 63% of intrusions involved data theft, and exposed cloud workloads were attacked after 5.3 hours on average.</p>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className="w-3 h-3 rounded-full bg-red-500"></div>
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-red-700 dark:text-red-400">December 2026</p>
                        <p className="text-slate-700 dark:text-slate-300 text-sm">On 1 December, the US agency CISA said it had seen and responded to numerous incidents in the United States in which attackers used AI agents to automate parts of an intrusion, at federal, state and local bodies and at critical infrastructure operators.</p>
                      </div>
                    </div>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-4">
                    Sources: <a href="https://ir.crowdstrike.com/news-releases/news-release-details/2026-crowdstrike-global-threat-report-ai-accelerates-adversaries" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">CrowdStrike, February 24, 2026</a>; <a href="https://www.verizon.com/about/news/breach-industry-wide-dbir-finds" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">Verizon, May 19, 2026</a>; <a href="https://www.ibm.com/reports/data-breach" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">IBM, July 2026</a>; <a href="https://digital-strategy.ec.europa.eu/en/policies/cra-reporting" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">European Commission, CRA reporting</a>; <a href="https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/microsoft/msc/documents/presentations/CSR/2026-Microsoft-DDR-Exec-Summary.pdf" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">Microsoft, October 2026 (PDF)</a>; <a href="https://content.govdelivery.com/accounts/USDHSCISA/bulletins/434989d" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">CISA, December 1, 2026</a>.
                  </p>
                </section>
              </>
            )}

          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-1 space-y-8">
            {/* Related Trends */}
            <div className="sticky top-24 space-y-6">
              {relatedTrends.length > 0 && (
              <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
                <h3 className="font-bold text-slate-900 dark:text-white mb-4">Related Trends</h3>
                <div className="space-y-4">
                  {relatedTrends.map((related) => {
                    const relatedCategory = categories.find(c => c.id === related.category);
                    const relatedColor = colorMap[relatedCategory?.color || 'violet'];
                    
                    return (
                      <Link 
                        key={related.id}
                        href={`/trends/${related.slug}`}
                        className="block group"
                      >
                        <p className={`text-xs font-medium ${relatedColor} mb-1`}>
                          {relatedCategory?.name}
                        </p>
                        <h4 className="text-sm font-medium text-slate-700 dark:text-slate-300 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors line-clamp-2">
                          {related.title}
                        </h4>
                      </Link>
                    );
                  })}
                </div>
              </div>
              )}

              {/* Recommended Tools */}
              {relatedTools.length > 0 && (
                <div className="p-6 rounded-2xl bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-500/5 dark:to-indigo-500/5 border border-blue-100 dark:border-blue-500/20">
                  <h3 className="font-bold text-slate-900 dark:text-white mb-4">Try These Free Tools</h3>
                  <div className="space-y-4">
                    {relatedTools.map((tool) => (
                      <Link 
                        key={tool.slug}
                        href={tool.path}
                        className="block group"
                      >
                        <h4 className="text-sm font-medium text-slate-700 dark:text-slate-300 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-2">
                          {tool.name}
                        </h4>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
                          {tool.description}
                        </p>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Related Articles */}
              {relatedBlogPosts.length > 0 && (
                <div className="p-6 rounded-2xl bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-500/5 dark:to-teal-500/5 border border-emerald-100 dark:border-emerald-500/20">
                  <h3 className="font-bold text-slate-900 dark:text-white mb-4">📚 Related Guides</h3>
                  <div className="space-y-4">
                    {relatedBlogPosts.map((post) => (
                      <Link 
                        key={post.slug}
                        href={post.path}
                        className="block group"
                      >
                        <h4 className="text-sm font-medium text-slate-700 dark:text-slate-300 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors line-clamp-2">
                          {post.title}
                        </h4>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
                          {post.excerpt}
                        </p>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Hot Trends */}
              {hotTrends.length > 0 && (
              <div className="p-6 rounded-2xl bg-gradient-to-br from-orange-50 to-red-50 dark:from-orange-500/5 dark:to-red-500/5 border border-orange-100 dark:border-orange-500/20">
                <h3 className="font-bold text-slate-900 dark:text-white mb-4">Hot Right Now</h3>
                <div className="space-y-3">
                  {hotTrends.map((hot) => (
                    <Link 
                      key={hot.id}
                      href={`/trends/${hot.slug}`}
                      className="block text-sm text-slate-700 dark:text-slate-300 hover:text-orange-600 dark:hover:text-orange-400 transition-colors"
                    >
                      {hot.title}
                    </Link>
                  ))}
                </div>
              </div>
              )}

              {/* Follow. The old "Subscribe Free" button here was not connected to anything. */}
              <div className="p-6 rounded-2xl bg-slate-900 text-white dark:bg-slate-800">
                <h3 className="font-bold mb-2">Stay Updated</h3>
                <p className="text-sm text-slate-300 mb-4">New reports and tool updates are shared on our social pages.</p>
                <ul className="grid grid-cols-2 gap-2 text-sm">
                  {[
                    ['Facebook', 'https://www.facebook.com/developersmatrix/'],
                    ['Instagram', 'https://www.instagram.com/developermatrix/'],
                    ['Pinterest', 'https://www.pinterest.com/developersmatrix/'],
                    ['LinkedIn', 'https://linkedin.com/company/developersmatrix'],
                  ].map(([name, href]) => (
                    <li key={name}>
                      <a href={href} target="_blank" rel="noopener noreferrer" className="block rounded-lg border border-white/15 px-3 py-2 text-center font-medium text-white transition hover:bg-white/10">
                        {name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* Related Trends Full Section */}
      {relatedTrends.length > 0 && (
      <section className="py-12 bg-slate-50 dark:bg-slate-900/50">
        <div className="shell">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Explore More Trends</h2>
            <Link href="/trends">
              <Button variant="outline">
                View All <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedTrends.map((related) => {
              const relatedCategory = categories.find(c => c.id === related.category);
              const relatedBg = bgColorMap[relatedCategory?.color || 'violet'];
              const relatedColor = colorMap[relatedCategory?.color || 'violet'];
              
              return (
                <Link 
                  key={related.id}
                  href={`/trends/${related.slug}`}
                >
                  <div className="h-full p-5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                    <Badge className={`mb-3 ${relatedBg} ${relatedColor} border-0`}>
                      {relatedCategory?.name}
                    </Badge>
                    <h3 className="font-semibold text-slate-900 dark:text-white line-clamp-2 mb-2">
                      {related.title}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-2">
                      {related.subtitle}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
      )}
    </article>
  );
}
