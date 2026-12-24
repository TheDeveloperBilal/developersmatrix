import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getBlogPostBySlug, getRecentBlogSummaries, getAllBlogSlugs, getBlogSummaries } from "@/data/blog";
import { categoriesFrom, topTagsFrom } from "@/data/blog-categories";
import { siteConfig } from "@/data/config";
import { ArticleSchema, BreadcrumbSchema, DatasetSchema, FAQSchema } from "@/components/seo/SchemaMarkup";

import { ReadingProgress } from "@/components/blog/ReadingProgress";
import { BlogHero } from "@/components/blog/BlogHero";
import { BlogContent } from "@/components/blog/BlogContent";
import { TableOfContents, TableOfContentsDrawer } from "@/components/blog/TableOfContents";
import { FloatingSocialShare } from "@/components/blog/SocialShare";
import { AuthorCard } from "@/components/blog/AuthorCard";
import { RelatedPosts } from "@/components/blog/RelatedPosts";
import { BlogSidebar } from "@/components/blog/BlogSidebar";
import { NewsletterCard } from "@/components/blog/BlogSidebar";
import { CTABanner } from "@/components/blog/CTABanner";
import { ArrowRight, Sparkles, Wrench } from "lucide-react";
import { ToolIcon } from "@/lib/tool-icons";
import Link from "next/link";
import { TOOLS_LABEL } from "@/lib/home-data";

// Topic-aware tool recommendations based on blog post tags
interface ToolRecommendation {
  slug: string;
  name: string;
  description: string;
}

function getToolRecommendations(tags: string[]): ToolRecommendation[] {
  const tagStr = tags.join(' ').toLowerCase();
  
  if (tagStr.includes('resume') || tagStr.includes('ats') || tagStr.includes('cv') || tagStr.includes('cover letter')) {
    return [
      { slug: '/tools/ai-resume-builder', name: 'AI Resume Builder', description: 'Write it on a live page and download a clean PDF' },
      { slug: '/tools/ai-cover-letter-generator', name: 'Cover Letter Generator', description: 'A letter built from your own results' },
    ];
  }
  
  if (tagStr.includes('interview') || tagStr.includes('faang') || tagStr.includes('coding interview')) {
    return [
      { slug: '/tools/ai-interview-simulator', name: 'AI Interview Simulator', description: '101 questions with a score and a model answer' },
      { slug: '/tools/ai-resume-builder', name: 'AI Resume Builder', description: 'A live check for weak bullets and missing numbers' },
    ];
  }
  
  if (tagStr.includes('website') || tagStr.includes('seo') || tagStr.includes('audit') || tagStr.includes('performance')) {
    return [
      { slug: '/tools/website-audit', name: 'Free Website Audit', description: 'Check SEO, speed and security' },
    ];
  }
  
  if (tagStr.includes('salary') || tagStr.includes('compensation') || tagStr.includes('pay')) {
    return [
      { slug: '/tools/salary-estimator', name: 'Salary Estimator', description: 'Official US pay data by job and city' },
    ];
  }
  
  if (tagStr.includes('budget') || tagStr.includes('finance') || tagStr.includes('money') || tagStr.includes('income')) {
    return [
      { slug: '/tools/budget-planner', name: 'Budget Planner', description: 'Track income, expenses and savings goals' },
    ];
  }
  
  if (tagStr.includes('productivity') || tagStr.includes('habit') || tagStr.includes('routine')) {
    return [
      { slug: '/tools/productivity-planner', name: 'Productivity Planner', description: 'Plan your day hour by hour' },
      { slug: '/tools/habit-tracker', name: 'Habit Tracker', description: 'Build daily routines and track streaks' },
    ];
  }
  
  if (tagStr.includes('gaming') || tagStr.includes('gta') || tagStr.includes('pc game') || tagStr.includes('requirements')) {
    return [
      { slug: '/tools/can-you-run-it', name: 'Can You Run It?', description: 'Check your PC against official game specs' },
    ];
  }
  
  if (tagStr.includes('startup') || tagStr.includes('business') || tagStr.includes('entrepreneur')) {
    return [
      { slug: '/tools/startup-idea-generator', name: 'Startup Idea Generator', description: 'Ideas matched to your budget, time and skills' },
      { slug: '/tools/budget-planner', name: 'Budget Planner', description: 'Plan your startup finances' },
    ];
  }
  
  if (tagStr.includes('email') || tagStr.includes('outreach') || tagStr.includes('communication')) {
    return [
      { slug: '/tools/ai-email-assistant', name: 'AI Email Assistant', description: 'Draft work emails and check the tone' },
    ];
  }
  
  if (tagStr.includes('content') || tagStr.includes('prompt') || tagStr.includes('chatgpt') || tagStr.includes('ai tool')) {
    return [
      { slug: '/tools/ai-prompt-library', name: 'AI Prompt Library', description: '64 ready prompts for ChatGPT and Claude' },
      { slug: '/tools/ai-content-detector', name: 'AI Content Detector', description: 'See which sentences read as machine written' },
    ];
  }
  
  // Default fallback
  return [
    { slug: '/tools/ai-content-detector', name: 'AI Content Detector', description: 'See which sentences read as machine written' },
    { slug: '/tools/ai-prompt-library', name: 'AI Prompt Library', description: '64 ready prompts for ChatGPT and Claude' },
  ];
}

function getMidArticleCTA(tags: string[]): { title: string; description: string; buttonText: string; href: string } {
  const tagStr = tags.join(' ').toLowerCase();
  
  if (tagStr.includes('resume') || tagStr.includes('ats') || tagStr.includes('interview') || tagStr.includes('career') || tagStr.includes('job')) {
    return {
      title: 'Check your resume line by line',
      description: 'Our free builder flags weak bullets and missing numbers as you type, then gives you a clean PDF. No account needed.',
      buttonText: 'Open the resume builder',
      href: '/tools/ai-resume-builder',
    };
  }
  
  if (tagStr.includes('website') || tagStr.includes('seo') || tagStr.includes('audit')) {
    return {
      title: 'Run these checks on your own site',
      description: 'Over 70 checks on SEO, speed, security and mobile, with a list of what to fix first. Free, no account needed.',
      buttonText: 'Run a free audit',
      href: '/tools/website-audit',
    };
  }
  
  if (tagStr.includes('gaming') || tagStr.includes('gta') || tagStr.includes('pc')) {
    return {
      title: 'Can your PC run it?',
      description: 'Pick your processor, graphics card and memory, and compare them with the specs each publisher released.',
      buttonText: 'Check your PC',
      href: '/tools/can-you-run-it',
    };
  }
  
  if (tagStr.includes('startup') || tagStr.includes('business') || tagStr.includes('side hustle')) {
    return {
      title: 'Find an idea that fits your budget',
      description: 'Answer a few questions and get business ideas with their main risks and a seven day test for each one.',
      buttonText: 'Find an idea',
      href: '/tools/startup-idea-generator',
    };
  }
  
  if (tagStr.includes('budget') || tagStr.includes('finance') || tagStr.includes('salary')) {
    return {
      title: 'Plan your month before it starts',
      description: 'Track income, expenses, and savings goals with our free budget planner.',
      buttonText: 'Open the budget planner',
      href: '/tools/budget-planner',
    };
  }
  
  if (tagStr.includes('productivity') || tagStr.includes('habit')) {
    return {
      title: 'Plan your day on one page',
      description: 'Pick your top three tasks, block out time for them and see if the day is overbooked. It saves in your browser.',
      buttonText: 'Open the planner',
      href: '/tools/productivity-planner',
    };
  }
  
  // Default
  return {
    title: 'Is something holding your website back?',
    description: 'Over 70 checks on SEO, speed, security and mobile, with a list of what to fix first. Free, no account needed.',
    buttonText: 'Run a free audit',
    href: '/tools/website-audit',
  };
}

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = getAllBlogSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    return { title: "Post Not Found" };
  }

  const seoTitle = post.seoTitle || post.title;
  const seoDescription = post.seoDescription || post.excerpt;

  return {
    title: seoTitle,
    description: seoDescription,
    keywords: post.tags,
    alternates: {
      canonical: post.canonicalUrl || `${siteConfig.url}/blog/${post.slug}`,
    },
    // Spelled out because a page level robots value replaces the root layout's.
    // Leaving it undefined printed no robots tag at all on indexable pages.
    robots: post.noindex
      ? { index: false, follow: true }
      : {
          index: true,
          follow: true,
          googleBot: { index: true, follow: true, 'max-video-preview': -1, 'max-image-preview': 'large', 'max-snippet': -1 },
        },
    openGraph: {
      title: seoTitle,
      description: seoDescription,
      url: `${siteConfig.url}/blog/${post.slug}`,
      type: "article",
      publishedTime: post.publishedAt,
      authors: [post.author],
      images: post.image ? [`${siteConfig.url}${post.image}`] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: seoTitle,
      description: seoDescription,
      images: post.image ? [`${siteConfig.url}${post.image}`] : undefined,
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  // Summaries only. Sending full posts would serialise every article body into
  // this page's payload on top of the one the reader actually asked for.
  const sidebarPosts = getRecentBlogSummaries(4);
  const listedPosts = getBlogSummaries().filter((p) => !p.noindex);
  const sidebarCategories = categoriesFrom(listedPosts);
  const sidebarTopics = topTagsFrom(listedPosts, 12);
  const relatedPosts = getRecentBlogSummaries(6).filter(p => p.id !== post.id).slice(0, 3);
  const postUrl = `${siteConfig.url}/blog/${post.slug}`;
  const toolRecs = getToolRecommendations(post.tags);
  const midCTA = getMidArticleCTA(post.tags);

  return (
    <>
      <ArticleSchema
        headline={post.title}
        description={post.excerpt}
        author={post.author}
        datePublished={post.publishedAt}
        dateModified={post.dateModified || post.publishedAt}
        url={postUrl}
        image={`${siteConfig.url}${post.image}`}
        wordCount={post.content.split(/\s+/).length}
        articleSection={post.category}
      />
      <BreadcrumbSchema
        items={[
          { name: "Home", url: siteConfig.url },
          { name: "Blog", url: `${siteConfig.url}/blog` },
          { name: post.title, url: postUrl }
        ]}
      />
      {post.faqs && post.faqs.length > 0 && (
        <FAQSchema faqs={post.faqs} />
      )}
      {post.dataset && (
        <DatasetSchema
          name={post.dataset.name}
          description={post.dataset.description}
          url={postUrl}
          creator={siteConfig.name}
          datePublished={post.publishedAt}
          variableMeasured={post.dataset.variableMeasured}
          measurementMethod={post.dataset.measurementMethod}
          temporalCoverage={post.dataset.temporalCoverage}
          spatialCoverage={post.dataset.spatialCoverage}
          downloadUrl={post.dataset.downloadUrl ? `${siteConfig.url}${post.dataset.downloadUrl}` : undefined}
          keywords={post.dataset.keywords}
        />
      )}

      <ReadingProgress />
      <FloatingSocialShare title={post.title} url={postUrl} />

      <article className="min-h-screen bg-background">
        {/* Hero */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-4">
          <BlogHero
            title={post.title}
            excerpt={post.excerpt}
            category={post.category}
            tags={post.tags}
            author={post.author}
            publishedAt={post.publishedAt}
            dateModified={post.dateModified}
            readTime={post.readTime}
            image={post.image}
            url={postUrl}
          />
        </div>

        {/* Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            {/* Main Article */}
            <div className="lg:col-span-8 xl:col-span-8">
              <div className="max-w-[780px]">

                {/* Top CTA - Topic-aware Tool Recommendations */}
                <div className="mb-8 p-5 rounded-xl border border-violet-200 dark:border-violet-800/50 bg-gradient-to-br from-violet-50/80 to-purple-50/60 dark:from-violet-950/40 dark:to-purple-950/30">
                  <div className="flex items-start gap-4">
                    <div className="p-2.5 rounded-lg bg-violet-100 dark:bg-violet-900/50 shrink-0">
                      <Sparkles className="w-5 h-5 text-violet-600 dark:text-violet-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-sm text-foreground mb-1">Related tools for this topic</p>
                      <p className="text-sm text-muted-foreground mb-3">
                        Use our free AI tools to apply what you just read. No signup required.
                      </p>
                      <div className="flex flex-wrap gap-x-4 gap-y-2">
                        {toolRecs.map((tool, i) => (
                          <span key={tool.slug} className="inline-flex items-center gap-1">
                            <Link href={tool.slug} className="inline-flex items-center gap-1.5 text-sm font-medium text-violet-600 dark:text-violet-400 hover:text-violet-700 dark:hover:text-violet-300 transition-colors">
                              <ToolIcon tool={tool.slug} className="w-4 h-4" />
                              {tool.name}
                              <ArrowRight className="w-3.5 h-3.5" />
                            </Link>
                            {i < toolRecs.length - 1 && <span className="text-muted-foreground hidden sm:inline">·</span>}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <BlogContent content={post.content} />

                {/* Mid-article CTA - Topic-aware */}
                <div className="my-10">
                  <CTABanner
                    title={midCTA.title}
                    description={midCTA.description}
                    buttonText={midCTA.buttonText}
                    href={midCTA.href}
                    variant="accent"
                  />
                </div>

                <AuthorCard
                  author={post.author}
                  publishedAt={post.publishedAt}
                  readTime={post.readTime}
                />

                {/* Bottom CTA - Related Tools */}
                <div className="mt-8 p-5 rounded-xl border border-emerald-200 dark:border-emerald-800/50 bg-gradient-to-br from-emerald-50/80 to-teal-50/60 dark:from-emerald-950/40 dark:to-teal-950/30">
                  <div className="flex items-start gap-4">
                    <div className="p-2.5 rounded-lg bg-emerald-100 dark:bg-emerald-900/50 shrink-0">
                      <Wrench className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-sm text-foreground mb-1">Explore more tools</p>
                      <p className="text-sm text-muted-foreground mb-3">
                        {TOOLS_LABEL} free tools for SEO, PC gaming, job hunting and content. No signup, and they run in your browser.
                      </p>
                      <Link href="/tools" className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 transition-colors">
                        Browse All Tools
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="hidden lg:block lg:col-span-4 xl:col-span-4">
              <div className="sticky top-24 space-y-6">
                <TableOfContents content={post.content} />
                <BlogSidebar currentSlug={post.slug} recentPosts={sidebarPosts} categories={sidebarCategories} topics={sidebarTopics} />
              </div>
            </div>
          </div>

          {/* Related Posts */}
          <div className="mt-16 pt-12 border-t">
            <RelatedPosts posts={relatedPosts} />
          </div>

          {/* Newsletter */}
          <div className="mt-16 max-w-xl mx-auto">
            <NewsletterCard />
          </div>
        </div>

        {/* Mobile TOC Drawer */}
        <TableOfContentsDrawer content={post.content} />
      </article>
    </>
  );
}
