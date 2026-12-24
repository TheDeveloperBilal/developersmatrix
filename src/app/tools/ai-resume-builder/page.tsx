import React from 'react';
import { Metadata } from 'next';
import { generatePageMetadata, toolMetadata } from '@/lib/seo/metadata';
import { FAQSchema, BreadcrumbSchema, SoftwareApplicationSchema } from '@/components/seo/SchemaMarkup';
import { getToolBySlug } from '@/data/tools';
import { siteConfig } from '@/data/config';
import { InContentAd } from '@/components/ads/AdBanner';
import Link from 'next/link';
import ResumeBuilderClient from './ResumeBuilderClient';
import { ToolFaq } from '@/components/tools/tool-faq';
import { checkResume } from '@/lib/resume/check';
import { EXAMPLE_RESUME } from '@/lib/resume/types';

export async function generateMetadata(): Promise<Metadata> {
  return generatePageMetadata(toolMetadata['ai-resume-builder']);
}

const tool = getToolBySlug('ai-resume-builder');

/**
 * One job written two ways. The scores and the notes come from the same check
 * that runs in the builder, with everything else on the resume kept identical.
 */
const EXAMPLE_VERSIONS = [
  {
    title: 'As most people write it',
    bullets: ['Responsible for backend services', 'Worked on various improvements to the payment system', 'My team used Docker'],
  },
  {
    title: 'With the detail put back',
    bullets: [
      'Moved invoicing from a nightly batch job to queue workers, cutting time to invoice from 24 hours to 5 minutes',
      'Added idempotency keys to the payment API, ending about 30 duplicate charges a month',
      'Moved 12 services to Docker, so a new developer can start in one day instead of three',
    ],
  },
].map((v, i) => ({
  ...v,
  result: checkResume(
    {
      ...EXAMPLE_RESUME,
      projects: [],
      roles: [
        {
          id: `compare${i}`,
          title: 'Software Engineer',
          company: 'Northwind Billing',
          location: '',
          start: '2023-03',
          end: '',
          current: true,
          bullets: v.bullets.join('\n'),
        },
      ],
    },
    { pages: 1 }
  ),
}));

const toolFaqs = [
  {
    question: "Does this use an AI model to write my resume?",
    answer: "No. You write it, and the builder checks it with fixed rules: weak openers, missing numbers, pronouns, tense, thin bullets, contact details and page count. That means it never makes up experience for you, and it also means the words have to be yours."
  },
  {
    question: "Will this resume pass an ATS?",
    answer: "No builder can promise that, because every employer sets up its own system. What we can say is that the three templates avoid the things Greenhouse lists as causes of a bad parse: columns, tables, text boxes, graphics, and contact details in a header or footer. The PDF holds real text, so you can select and copy it to check."
  },
  {
    question: "Is it really free to download?",
    answer: "Yes. The PDF and the text version are both free, with no account, no watermark and no trial that turns into a subscription. The ads on the page cover the cost."
  },
  {
    question: "Where is my resume stored?",
    answer: "In your own browser. Nothing is uploaded, which also means we can't recover it if you clear your browser data or switch computer. Download a text copy if you want a backup."
  },
  {
    question: "One page or two?",
    answer: "One page suits most people with less than about ten years of experience. Go to two when the second page holds work you'd want to talk about in an interview. The A4 preview shows where the page breaks, so you can see if you're spilling over by three lines or by half a page."
  }
];

export default function ResumeBuilderPage() {
  if (!tool) return null;

  return (
    <>
      <div className="min-h-screen bg-stone-50/40 dark:bg-stone-950">
      {/* Breadcrumb Schema */}
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: siteConfig.url },
          { name: 'Tools', url: `${siteConfig.url}/tools` },
          { name: tool.name, url: `${siteConfig.url}/tools/ai-resume-builder` }
        ]}
      />

      {/* Software Application Schema */}
      <SoftwareApplicationSchema
        name="Developers Matrix AI Resume Builder"
        applicationCategory="BusinessApplication"
        operatingSystem="Web"
        description="Free resume builder for developers and tech professionals. Live A4 preview, three ATS friendly templates, a built in resume check and job posting skill matching. No signup."
        url={`${siteConfig.url}/tools/ai-resume-builder`}
        offers={{
          price: "0",
          priceCurrency: "USD"
        }}
      />

      {/* FAQ Schema */}
      <FAQSchema faqs={toolFaqs} />

      {/* Hero: ruled paper, a quieter look than the other tools */}
      <section className="relative isolate border-b border-stone-200 dark:border-stone-800">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-clip bg-stone-50 dark:bg-stone-950">
          <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(120,113,108,0.12)_1px,transparent_1px)] [background-size:100%_32px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
          <div className="absolute inset-y-0 left-2 w-px bg-rose-300/50 dark:bg-rose-400/20 sm:left-[max(0.5rem,calc(50%-42.75rem))]" />
        </div>
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-end gap-8 px-4 pb-10 pt-10 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,380px)] lg:px-8 lg:pt-14">
          <div className="min-w-0">
            <nav aria-label="Breadcrumb" className="text-sm text-stone-500 dark:text-stone-400">
              <Link href="/tools" className="hover:text-stone-900 dark:hover:text-white">Tools</Link>
              <span className="mx-2 text-stone-300 dark:text-stone-600">/</span>
              <span className="text-stone-700 dark:text-stone-300">Resume Builder</span>
            </nav>
            <h1 className="mt-4 max-w-3xl text-balance font-serif text-4xl tracking-tight text-stone-900 dark:text-stone-50 sm:text-[3.4rem] sm:leading-[1.05]">
              Free AI Resume Builder for ATS Resumes
            </h1>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-stone-600 dark:text-stone-300">
              Write your resume section by section and watch it take shape on a real A4 page. A built in check flags weak bullets, missing numbers and gaps before a recruiter does, then you download a clean PDF.
            </p>
          </div>
          <dl className="grid grid-cols-3 gap-px overflow-hidden rounded-2xl border border-stone-200 bg-stone-200 text-center dark:border-stone-800 dark:bg-stone-800">
            {[
              ["3", "ATS safe templates"],
              ["Live", "resume check"],
              ["0", "signups needed"],
            ].map(([v, k]) => (
              <div key={k} className="bg-white px-3 py-4 dark:bg-stone-900">
                <dt className="sr-only">{k}</dt>
                <dd>
                  <span className="block font-serif text-2xl text-stone-900 dark:text-stone-50">{v}</span>
                  <span className="mt-0.5 block text-[11.5px] leading-tight text-stone-500 dark:text-stone-400">{k}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Main Tool Interface */}
      <div className="mx-auto max-w-[1400px] px-2 pt-6 sm:px-6 lg:px-8">
        <div id="resume-builder" className="scroll-mt-20">
          <ResumeBuilderClient />
        </div>
        <div className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-3">
          {[
            ["What the check looks at", "Weak openers such as Responsible for, bullets without numbers, pronouns, tense, length, dates, missing contact details and page count."],
            ["How the PDF is made", "Your browser prints the same page you see, with real selectable text and standard fonts, so tracking systems can read every line."],
            ["Where your data lives", "Everything is saved in this browser only. Nothing is uploaded, and Start over clears it completely."],
          ].map(([t, d]) => (
            <div key={t} className="rounded-2xl border border-stone-200 bg-white p-5 dark:border-stone-800 dark:bg-stone-900">
              <p className="text-sm font-semibold text-stone-900 dark:text-stone-100">{t}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-stone-600 dark:text-stone-400">{d}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
        <section aria-labelledby="two-ways">
          <h2 id="two-ways" className="font-serif text-3xl tracking-tight text-stone-900 dark:text-stone-50">
            The same job, written two ways
          </h2>
          <p className="mt-3 max-w-3xl leading-relaxed text-stone-600 dark:text-stone-300">
            Same made up person, same employer, same three pieces of work. Only the bullets changed, and the check scores them very differently.
          </p>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {EXAMPLE_VERSIONS.map(({ title, bullets, result }) => (
              <div key={title} className="flex min-w-0 flex-col rounded-lg border border-stone-200 bg-white p-6 dark:border-stone-800 dark:bg-stone-900">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-semibold text-stone-900 dark:text-stone-50">{title}</h3>
                  <p className="shrink-0 font-serif text-2xl tabular-nums text-stone-900 dark:text-stone-50">
                    {result.score}
                    <span className="text-sm text-stone-500 dark:text-stone-400"> of 100</span>
                  </p>
                </div>
                <ul className="mt-4 list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-stone-800 dark:text-stone-200">
                  {bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                <div className="mt-5 border-t border-stone-200 pt-4 dark:border-stone-800">
                  <p className="text-sm font-medium text-stone-900 dark:text-stone-100">What the check says</p>
                  <ul className="mt-2 space-y-1.5 text-sm text-stone-600 dark:text-stone-300">
                    {[...new Set(result.findings.map((f) => f.title))].map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-6 max-w-3xl leading-relaxed text-stone-600 dark:text-stone-300">
            If you don&rsquo;t have exact figures, count something you can stand behind: how many people used it, how often it ran, how long it took before and after. &ldquo;About 30 a month&rdquo; is fine. A percentage you can&rsquo;t explain is worse than no number at all.
          </p>
        </section>

        <section aria-labelledby="ats-truth" className="mt-14">
          <h2 id="ats-truth" className="font-serif text-3xl tracking-tight text-stone-900 dark:text-stone-50">
            What the tracking software really does
          </h2>
          <div className="mt-4 max-w-3xl space-y-4 leading-relaxed text-stone-600 dark:text-stone-300">
            <p>
              You&rsquo;ve probably read that a robot rejects 75% of resumes. There is no study behind that figure. When Enhancv{' '}
              <a href="https://enhancv.com/blog/does-ats-reject-resumes/" target="_blank" rel="noopener noreferrer" className="font-medium text-indigo-700 underline underline-offset-2 dark:text-indigo-300">
                interviewed 25 US recruiters
              </a>
              , 23 of them said their system doesn&rsquo;t reject anyone automatically for formatting.
            </p>
            <p>
              Two things do matter. The software has to read your details correctly, which is why{' '}
              <a href="https://support.greenhouse.io/hc/en-us/articles/200989175-Unsuccessful-resume-parse" target="_blank" rel="noopener noreferrer" className="font-medium text-indigo-700 underline underline-offset-2 dark:text-indigo-300">
                Greenhouse warns against columns, tables and text boxes
              </a>
              . And recruiters can search it by skill name, so if the posting says PostgreSQL and you&rsquo;ve used PostgreSQL, write that word. Paste a posting into Match a job to see which of its skills your resume doesn&rsquo;t mention, then add the ones that are true. Our{' '}
              <Link href="/blog/ats-resume-guide-2026" className="font-medium text-indigo-700 underline underline-offset-2 dark:text-indigo-300">
                ATS resume guide
              </Link>{' '}
              has the full list of what breaks parsing.
            </p>
          </div>
        </section>

        <InContentAd />

        <section aria-labelledby="next-steps" className="mt-14">
          <h2 id="next-steps" className="font-serif text-3xl tracking-tight text-stone-900 dark:text-stone-50">
            Once the resume is done
          </h2>
          <p className="mt-4 max-w-3xl leading-relaxed text-stone-600 dark:text-stone-300">
            Use the same results in a letter with the{' '}
            <Link href="/tools/ai-cover-letter-generator" className="font-medium text-indigo-700 underline underline-offset-2 dark:text-indigo-300">
              cover letter generator
            </Link>
            , practice explaining them in the{' '}
            <Link href="/tools/ai-interview-simulator" className="font-medium text-indigo-700 underline underline-offset-2 dark:text-indigo-300">
              interview simulator
            </Link>
            , and check what the job pays in your city with the{' '}
            <Link href="/tools/salary-estimator" className="font-medium text-indigo-700 underline underline-offset-2 dark:text-indigo-300">
              salary estimator
            </Link>
            . Not sure this is the right builder for you? We{' '}
            <Link href="/blog/best-free-resume-builders-2026" className="font-medium text-indigo-700 underline underline-offset-2 dark:text-indigo-300">
              compared seven free resume builders
            </Link>
            , including where ours falls short.
          </p>
        </section>

        <section aria-labelledby="resume-questions" className="mt-14">
          <h2 id="resume-questions" className="mb-6 font-serif text-3xl tracking-tight text-stone-900 dark:text-stone-50">
            Questions about the builder
          </h2>
          <ToolFaq items={toolFaqs} />
        </section>
      </div>
    </div>
    </>
  );
}
