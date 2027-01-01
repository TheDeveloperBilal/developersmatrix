import { Metadata } from "next";
import { generatePageMetadata, toolMetadata } from '@/lib/seo/metadata';
import Link from "next/link";
import { ArrowLeft, Check } from "lucide-react";
import { SidebarAd, InContentAd } from "@/components/ads/AdBanner";
import { FAQSchema, BreadcrumbSchema, SoftwareApplicationSchema } from "@/components/seo/SchemaMarkup";
import { getToolBySlug } from "@/data/tools";
import { siteConfig } from "@/data/config";
import CoverLetterClient from "./CoverLetterClient";
import { ToolFaq } from "@/components/tools/tool-faq";
import { analyseJob, composeLetter } from "@/lib/cover-letter/compose";
import { reviewLetter } from "@/lib/cover-letter/review";
import { EMPTY_INPUT, type LetterInput } from "@/lib/cover-letter/validate";

export const metadata: Metadata = generatePageMetadata(toolMetadata['ai-cover-letter-generator']);

/** A made up candidate. The letter and its check below come from the tool's own code. */
const EXAMPLE: LetterInput = {
  ...EMPTY_INPUT,
  jobTitle: 'Backend Engineer',
  company: 'Tallyroot',
  name: 'Alex Morgan',
  currentRole: 'Software Engineer at Northwind Billing',
  years: '4',
  skills: 'Python, PostgreSQL, AWS, Docker',
  achievement1:
    'moved invoicing from a nightly batch job to queue workers, which cut time to invoice from 24 hours to 5 minutes',
  achievement2: 'ended duplicate charges by adding idempotency keys to our payment API',
  whyCompany: "I've used your free plan for my own freelance invoices since last year",
  jobDescription:
    'We are hiring a Backend Engineer for our billing team. You will build and maintain payment services in Python, design PostgreSQL schemas and run services on AWS. Experience with Docker and Kubernetes is a plus.',
};

const EXAMPLE_LETTER = composeLetter(EXAMPLE, 0, new Date(2026, 11, 24));
const EXAMPLE_MATCH = analyseJob(EXAMPLE);
const EXAMPLE_CHECKS = reviewLetter(EXAMPLE_LETTER, {
  company: EXAMPLE.company,
  jobTitle: EXAMPLE.jobTitle,
  length: EXAMPLE.length,
  match: EXAMPLE_MATCH,
});

const EXAMPLE_NOTES: [string, string][] = [
  ['Job', `${EXAMPLE.jobTitle} at ${EXAMPLE.company}`],
  ['Current role', `${EXAMPLE.currentRole}, ${EXAMPLE.years} years`],
  ['Skills', EXAMPLE.skills],
  ['Best result', EXAMPLE.achievement1],
  ['Second result', EXAMPLE.achievement2],
  ['Why this company', EXAMPLE.whyCompany],
];

const toolFaqs = [
  {
    question: "Does this use ChatGPT or another AI model?",
    answer: "No. The letter is put together by a set of writing rules that run in your browser. The good side is that it can't invent a skill or a result you never had, which chatbots sometimes do. It does add a few set sentences, so check that each one is true for you. The limit is that it won't surprise you with a clever line, so the personal detail has to come from you."
  },
  {
    question: "Is it free, and is there a limit?",
    answer: "It's free, there is no account, and you can write as many letters as you like. There is no paid version. The ads on the page cover the cost."
  },
  {
    question: "Where does my information go?",
    answer: "Nowhere. The letter is written on your own device and nothing you type is sent to our server. If you leave the remember box ticked, your name, contact details and skills stay in this browser so the next letter is quicker. Untick it before you write and nothing is kept."
  },
  {
    question: "How long should a cover letter be?",
    answer: "One page at most, and shorter is usually better. The letter check looks for 150 to 400 words on the standard length and 100 to 250 on the short one. Use the short one for quick apply forms and emails."
  },
  {
    question: "Can I use it for jobs outside tech?",
    answer: "Yes. The skill matching knows about 230 skill names, mostly tech plus common business, design and marketing ones. If your field uses terms it doesn't know, the letter still uses your own words. It just won't be able to compare them with the posting for you."
  }
];

export default function CoverLetterPage() {
  const tool = getToolBySlug('ai-cover-letter-generator');

  return (
    <>
      <FAQSchema faqs={toolFaqs} />

      <BreadcrumbSchema
        items={[
          { name: "Home", url: siteConfig.url },
          { name: "Tools", url: `${siteConfig.url}/tools` },
          { name: "AI Cover Letter Generator", url: `${siteConfig.url}/tools/ai-cover-letter-generator` }
        ]}
      />
      <SoftwareApplicationSchema
        name="Developers Matrix AI Cover Letter Generator"
        applicationCategory="BusinessApplication"
        operatingSystem="Web"
        description="Free cover letter generator for developers and tech professionals. Builds a tailored, ATS friendly letter from your own results and the job description, then checks it for stock phrases, missing numbers and keyword gaps. No signup needed."
        url={`${siteConfig.url}/tools/ai-cover-letter-generator`}
        offers={{
          price: "0",
          priceCurrency: "USD"
        }}
      />

      <div className="min-h-screen bg-background">
        {/* Hero + Tool */}
        <section className="relative isolate border-b border-slate-900/[0.06] dark:border-white/[0.06]">
          {/* Background layer. Clipping lives here, not on the section, so a
              focused field can never scroll the section sideways on phones. */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-clip">
            <div className="absolute inset-0 bg-[#f5f6fa] dark:bg-[#07080c]" />
            <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(15,23,42,0.045)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,23,42,0.045)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_75%_55%_at_50%_0%,black,transparent)] dark:bg-[linear-gradient(to_right,rgba(255,255,255,0.045)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.045)_1px,transparent_1px)]" />
            <div className="absolute -top-56 left-[8%] h-[36rem] w-[36rem] rounded-full bg-indigo-300/30 blur-[150px] dark:bg-indigo-500/[0.14]" />
            <div className="absolute top-40 right-[4%] h-[30rem] w-[30rem] rounded-full bg-sky-200/40 blur-[150px] dark:bg-sky-500/[0.08]" />
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12 sm:pt-10 sm:pb-16">
            <Link href="/tools" className="inline-flex items-center text-sm text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white">
              <ArrowLeft className="w-4 h-4 mr-2" aria-hidden="true" />
              Back to Tools
            </Link>
            <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
              Cover letter writer
            </p>
            <h1 className="mt-3 max-w-3xl text-3xl sm:text-5xl font-semibold tracking-tight text-slate-900 dark:text-white text-balance">
              {tool?.name}
            </h1>
            <p className="mt-4 text-lg text-slate-600 dark:text-slate-300 max-w-2xl">{tool?.description}</p>
            <dl className="mt-7 flex flex-wrap gap-x-10 gap-y-4">
              {[
                ["Built from", "Your results and the job posting"],
                ["Checks", "Length, numbers, stock phrases, keywords"],
                ["Price", "Free, no signup, runs in your browser"],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="text-xs text-slate-500 dark:text-slate-400">{k}</dt>
                  <dd className="mt-0.5 text-sm font-medium text-slate-900 dark:text-white">{v}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-10">
              <div id="cover-letter-generator" className="scroll-mt-24">
                <CoverLetterClient />
              </div>
              <InContentAd />

              <div className="mt-8 grid grid-cols-1 gap-3 lg:grid-cols-[minmax(0,1fr)_minmax(0,360px)]">
                <div className="min-w-0 rounded-2xl border border-white/70 bg-white/55 p-5 backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] dark:border-white/[0.08] dark:bg-slate-900/40 dark:shadow-none sm:p-6">
                  <h2 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400">How the letter is written</h2>
                  <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    The tool reads the job posting and picks out the skills it asks for. It then writes the letter from what you entered: your role, your results, your reason for wanting the job. Skills you share with the posting go first, and one duty from the posting that matches your work is named in the letter.
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    It never adds a skill or a result you did not type. If you leave out why you want the company, the letter marks the spot in square brackets instead of filling it with flattery. Random letters and placeholder text are rejected before anything is written.
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                    The letter check then looks at length, numbers, stock phrases, keywords from the posting and placeholders, and updates as you edit.
                  </p>
                </div>
                <aside className="min-w-0 rounded-2xl border border-white/70 bg-white/55 p-5 backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] dark:border-white/[0.08] dark:bg-slate-900/40 dark:shadow-none">
                  <h2 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400">Related tools</h2>
                  <div className="mt-3 flex flex-wrap gap-2 text-sm">
                    {[
                      ["/tools/ai-resume-builder", "AI Resume Builder"],
                      ["/tools/ai-interview-simulator", "Interview Simulator"],
                      ["/tools/salary-estimator", "Salary Estimator"],
                    ].map(([href, label]) => (
                      <Link
                        key={href}
                        href={href}
                        className="rounded-lg border border-slate-900/[0.07] bg-white/70 px-3 py-1.5 text-slate-700 transition-colors hover:border-slate-900/20 hover:text-slate-900 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300 dark:hover:text-white"
                      >
                        {label}
                      </Link>
                    ))}
                  </div>
                  <SidebarAd />
                </aside>
              </div>
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
          <section aria-labelledby="example-letter">
            <h2 id="example-letter" className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
              An example letter, from notes to finished draft
            </h2>
            <p className="mt-3 max-w-3xl leading-relaxed text-slate-600 dark:text-slate-300">
              Alex and both companies are made up. The letter isn&rsquo;t: it&rsquo;s exactly what the tool wrote from the notes on the left, with nothing touched afterwards.
            </p>
            <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
              <div className="min-w-0">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-white">What went in</h3>
                <dl className="mt-3 space-y-3 text-sm">
                  {EXAMPLE_NOTES.map(([k, v]) => (
                    <div key={k}>
                      <dt className="text-slate-500 dark:text-slate-400">{k}</dt>
                      <dd className="mt-0.5 leading-relaxed text-slate-800 dark:text-slate-200">{v}</dd>
                    </div>
                  ))}
                </dl>
                <h3 className="mt-6 text-sm font-semibold text-slate-900 dark:text-white">The job posting</h3>
                <blockquote className="mt-3 border-l-2 border-slate-300 pl-4 text-sm leading-relaxed text-slate-600 dark:border-slate-600 dark:text-slate-300">
                  {EXAMPLE.jobDescription}
                </blockquote>
              </div>
              <div className="min-w-0">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-white">What came out</h3>
                <div className="mt-3 whitespace-pre-line rounded-lg border border-slate-200 bg-white p-5 font-serif text-[15px] leading-relaxed text-slate-800 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 sm:p-7">
                  {EXAMPLE_LETTER}
                </div>
                <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-600 dark:text-slate-300">
                  {EXAMPLE_CHECKS.filter((c) => c.ok).map((c) => (
                    <li key={c.id} className="inline-flex items-center gap-1.5">
                      <Check className="h-4 w-4 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
                      {c.label}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <p className="mt-8 max-w-3xl leading-relaxed text-slate-600 dark:text-slate-300">
              Notice what is missing. The posting also mentions {EXAMPLE_MATCH?.missing.join(' and ')}, but Alex never listed it, so the tool points that out next to the letter and keeps it out of the text. If you do have that experience, add it to your skills and write the letter again.
            </p>
          </section>

          <section aria-labelledby="before-sending" className="mt-14">
            <h2 id="before-sending" className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
              What to change before you send it
            </h2>
            <div className="mt-4 max-w-3xl space-y-4 leading-relaxed text-slate-600 dark:text-slate-300">
              <p>
                <strong className="font-semibold text-slate-900 dark:text-white">Work on the reason.</strong> &ldquo;I&rsquo;ve used your free plan since last year&rdquo; is the best line in that letter, and no tool could have written it. Use something you know first hand: a product you use, a talk you watched, a person who works there.
              </p>
              <p>
                <strong className="font-semibold text-slate-900 dark:text-white">Expect a question on every claim.</strong> If the letter says you cut a job from 24 hours to 5 minutes, someone will ask how. Take out anything you wouldn&rsquo;t enjoy explaining.
              </p>
              <p>
                <strong className="font-semibold text-slate-900 dark:text-white">Change one sentence in each paragraph.</strong> The tool has a limited set of openings and closings. Other people use them too, so put at least a few in your own voice.
              </p>
              <p>
                <strong className="font-semibold text-slate-900 dark:text-white">Read it out loud once.</strong> You&rsquo;ll hear the sentence that doesn&rsquo;t sound like you.
              </p>
            </div>
          </section>

          <InContentAd />

          <section aria-labelledby="worth-writing" className="mt-14">
            <h2 id="worth-writing" className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
              Does anyone still read cover letters?
            </h2>
            <div className="mt-4 max-w-3xl space-y-4 leading-relaxed text-slate-600 dark:text-slate-300">
              <p>
                It depends who opens it. Resume Genius asked 625 hiring managers in the US, and{' '}
                <a href="https://resumegenius.com/blog/cover-letter-help/cover-letter-statistics" target="_blank" rel="noopener noreferrer" className="font-medium text-indigo-700 underline underline-offset-2 dark:text-indigo-300">
                  83% said they always or frequently read them
                </a>
                . Novoresume asked recruiters as well, and{' '}
                <a href="https://novoresume.com/career-blog/cover-letter-statistics" target="_blank" rel="noopener noreferrer" className="font-medium text-indigo-700 underline underline-offset-2 dark:text-indigo-300">
                  52.8% of them skip letters completely
                </a>
                . Both companies sell resume tools, so read the numbers with that in mind.
              </p>
              <p>
                Our advice: write one when the form asks for it, when you&rsquo;re changing field, or when you want this job more than the others on your list. Skip it when there is nowhere to put it. Our{' '}
                <Link href="/blog/how-to-write-cover-letter-2026" className="font-medium text-indigo-700 underline underline-offset-2 dark:text-indigo-300">
                  cover letter guide
                </Link>{' '}
                goes through the research on AI written letters, and the{' '}
                <Link href="/tools/ai-resume-builder" className="font-medium text-indigo-700 underline underline-offset-2 dark:text-indigo-300">
                  resume builder
                </Link>{' '}
                will take the same results and turn them into bullets.
              </p>
            </div>
          </section>

          <section aria-labelledby="cover-letter-questions" className="mt-14">
            <h2 id="cover-letter-questions" className="mb-6 text-2xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
              Questions about the tool
            </h2>
            <ToolFaq items={toolFaqs} />
          </section>
        </div>
      </div>
    </>
  );
}
