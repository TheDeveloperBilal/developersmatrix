import { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Check, CheckCircle, X } from "lucide-react";
import { SidebarAd, InContentAd } from "@/components/ads/AdBanner";
import { FAQSchema, BreadcrumbSchema, SoftwareApplicationSchema } from "@/components/seo/SchemaMarkup";
import { siteConfig } from "@/data/config";
import { generatePageMetadata } from "@/lib/seo/metadata";
import { BANK, getQuestion } from "@/lib/interview/bank";
import { evaluateAnswer } from "@/lib/interview/evaluate";
import InterviewSimulatorClient from "./InterviewSimulatorClient";
import { ToolFaq } from "@/components/tools/tool-faq";

const QUESTION_COUNT = BANK.length;

export const metadata: Metadata = generatePageMetadata({
  title: "Free AI Interview Simulator for FAANG Prep",
  description: "Free interview simulator for tech jobs and FAANG prep. Practice behavioral, technical and system design questions for 12 roles and get scored feedback.",
  keywords: ['faang interview preparation roadmap 2026', 'ai interview simulator free', 'mock interview practice online', 'coding interview prep 2026', 'technical interview practice free', 'behavioral interview questions and answers', 'star method interview examples', 'system design interview prep', 'software engineer interview questions', 'free interview preparation tool', 'ai mock interview', 'interview feedback tool', 'practice coding interviews', 'google interview prep', 'amazon interview questions', 'meta interview practice', 'netflix interview preparation', 'frontend developer interview questions', 'backend developer interview questions', 'full stack interview questions'],
  path: "/tools/ai-interview-simulator",
});

/**
 * One question answered twice. Both answers are ours; the scores and the lists
 * under them come from the same scorer the simulator uses.
 */
const EXAMPLE_QUESTION = getQuestion('b-failure')!;
const EXAMPLE_ANSWERS = [
  {
    title: 'First try',
    text: 'We had a problem once where a release went wrong and the site had some bugs for a while. The team worked really hard to sort it out and in the end everything was fine. I think it shows that we are good at working together under pressure and that communication is very important.',
  },
  {
    title: 'Second try',
    text: "In my second year I deployed a config change that broke checkout for about 15 minutes. It was my mistake, because I skipped the staging test to save time. I saw the alerts, told my lead straight away and rolled the change back. About 40 customers were affected, so I helped support write to them. The next day I added a check to our pipeline that blocks a deploy until staging has passed. We haven't had the same problem since, and I learned to ask why a step exists before I skip it.",
  },
].map((a) => ({ ...a, result: evaluateAnswer(EXAMPLE_QUESTION, a.text, 'mid') }));

/** Real questions from the bank, picked by id so the wording never drifts. */
const SAMPLE_ROUNDS = [
  { title: 'Behavioral', note: 'Asked for every role', ids: ['b-conflict', 'b-deadline', 'b-feedback', 'b-influence'] },
  { title: 'Technical', note: 'Frontend, backend, DevOps and data examples', ids: ['fe-useeffect', 'be-idempotency', 'do-incident', 'ds-leakage'] },
  { title: 'System design', note: 'For engineering roles', ids: ['sys-url-shortener', 'sys-rate-limiter', 'sys-notifications', 'sys-offline-sync'] },
].map((r) => ({ ...r, questions: r.ids.map((id) => getQuestion(id)!.question) }));

const toolFaqs = [
  {
    question: "Is there an AI model scoring my answers?",
    answer: "No. Each question has a list of points a good answer covers, and fixed rules check your text against that list, its structure and its detail. The same answer always gets the same score, and you can see why it got it. A chatbot can follow your wording more freely, but it can also praise a weak answer."
  },
  {
    question: "What does the score mean?",
    answer: "8.5 and up is a strong answer, 7 to 8.4 is good with small gaps, 5 to 6.9 is partial, and below 5 needs work. It tells you how much of the expected ground you covered. It isn't a prediction of whether you'll get the job, and it can't tell if a story is true."
  },
  {
    question: "Can I practice for Google, Amazon or Meta?",
    answer: "You can practice the kinds of rounds they run, but we don't have question lists for individual companies, and be careful with sites that claim to have the current ones. For Amazon, spend most of your time on the behavioral round, since its interviewers ask about its Leadership Principles and recommend the STAR structure that our scorer also looks for."
  },
  {
    question: "Are my answers saved?",
    answer: "Your answer is sent to our server to be scored and then dropped. We don't store it, and there is no account to attach it to. Your session scores live in the page, so they're gone when you close the tab."
  },
  {
    question: "Is it free?",
    answer: "Yes. There is no account, no paid version and no cap on sessions. The ads on the page cover the cost."
  }
];

export default function InterviewSimulatorPage() {
  return (
    <>
      <FAQSchema faqs={toolFaqs} />

      <BreadcrumbSchema items={[
        { name: "Home", url: siteConfig.url },
        { name: "Tools", url: `${siteConfig.url}/tools` },
        { name: "AI Interview Simulator", url: `${siteConfig.url}/tools/ai-interview-simulator` }
      ]} />
      <SoftwareApplicationSchema
        name="Developers Matrix AI Interview Simulator"
        applicationCategory="BusinessApplication"
        operatingSystem="Web"
        description="Free interview simulator for developers and tech professionals. Practice behavioral, technical, and system design interviews with instant feedback, three experience levels, and role-specific questions."
        url={`${siteConfig.url}/tools/ai-interview-simulator`}
        offers={{
          price: "0",
          priceCurrency: "USD"
        }}
      />

      <div className="min-h-screen bg-background">
        {/* Hero + Tool */}
        <section className="relative isolate border-b border-slate-900/[0.06] dark:border-white/[0.06]">
          {/* Background layer. Clipping lives here, not on the section, so a
              focused textarea can never scroll the section sideways on phones. */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-clip">
            <div className="absolute inset-0 bg-[#f5f6fa] dark:bg-[#07080c]" />
            <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(15,23,42,0.045)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,23,42,0.045)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_75%_55%_at_50%_0%,black,transparent)] dark:bg-[linear-gradient(to_right,rgba(255,255,255,0.045)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.045)_1px,transparent_1px)]" />
            <div className="absolute -top-56 left-[8%] h-[36rem] w-[36rem] rounded-full bg-indigo-300/30 blur-[150px] dark:bg-indigo-500/[0.14]" />
            <div className="absolute top-40 right-[4%] h-[30rem] w-[30rem] rounded-full bg-sky-200/40 blur-[150px] dark:bg-sky-500/[0.08]" />
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12 sm:pt-10 sm:pb-16">
            <Link href="/tools" className="inline-flex items-center text-sm text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white">
              <ArrowLeft className="w-4 h-4 mr-2" aria-hidden="true" />Back to Tools
            </Link>
            <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
              Mock interview practice
            </p>
            <h1 className="mt-3 max-w-3xl text-3xl sm:text-5xl font-semibold tracking-tight text-slate-900 dark:text-white text-balance">
              Free AI Interview Simulator for FAANG Prep and Tech Jobs
            </h1>
            <p className="mt-4 text-lg text-slate-600 dark:text-slate-300 max-w-3xl">
              This interview simulator is a free practice tool that runs realistic mock interviews and gives instant feedback on what your answers cover, how they are structured, and common technical mistakes. Every question is written by hand with a rubric, and answers are scored with fixed rules rather than an AI model. It picks questions for your target role and experience level, giving you unlimited practice without scheduling a human interviewer.
            </p>
            <dl className="mt-7 flex flex-wrap gap-x-10 gap-y-4">
              {[
                ["Questions", `${QUESTION_COUNT} written by hand, each with a rubric`],
                ["Roles", "12, from frontend to engineering manager"],
                ["Price", "Free, no signup"],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="text-xs text-slate-500 dark:text-slate-400">{k}</dt>
                  <dd className="mt-0.5 text-sm font-medium text-slate-900 dark:text-white">{v}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-10">
              <div id="interview-simulator" className="scroll-mt-24">
                <InterviewSimulatorClient />
              </div>
              <InContentAd />

              <div className="mt-8 grid grid-cols-1 gap-3 lg:grid-cols-[minmax(0,1fr)_minmax(0,360px)]">
                <div className="min-w-0 rounded-2xl border border-white/70 bg-white/55 p-5 backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] dark:border-white/[0.08] dark:bg-slate-900/40 dark:shadow-none sm:p-6">
                  <h2 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400">How scoring works</h2>
                  <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    Every question comes with a short rubric: the four to six points a strong answer covers, plus a model answer. Your score out of 10 combines three things. Key points: how many of those ideas you covered. Structure: whether a behavioral answer has a situation, your own actions, a result and a lesson, or whether a design answer covers requirements, components, scale, tradeoffs and failure. Detail: length for your level, numbers and specifics.
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    Random text, placeholder text, a copy of the question, repeated words and answers about something else are not scored. A list of keywords without sentences is capped at 3. For common technical questions, well known wrong statements (such as calling var block scoped) are flagged and lower the score.
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                    What it cannot do: judge whether every sentence you write is true, or hear your tone of voice. Treat the score as a guide to what an interviewer is listening for, and use the model answer to check your facts.
                  </p>
                </div>
                <aside className="min-w-0 rounded-2xl border border-white/70 bg-white/55 p-5 backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] dark:border-white/[0.08] dark:bg-slate-900/40 dark:shadow-none">
                  <h2 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400">What you get</h2>
                  <ul className="mt-3 space-y-2.5 text-sm text-slate-700 dark:text-slate-300">
                    {[
                      "Behavioral, technical and system design rounds",
                      "Product, analytics and team cases for non engineering roles",
                      "Entry, mid and senior levels",
                      "Key points covered and missed, for every answer",
                      "A model answer and the likely follow up question",
                      "Speak your answer in browsers that support dictation",
                    ].map((f) => (
                      <li key={f} className="flex items-start gap-2.5">
                        <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <SidebarAd />
                </aside>
              </div>
            </div>
          </div>
        </section>
        <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
          <section aria-labelledby="scored-twice">
            <h2 id="scored-twice" className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
              The same story, answered twice
            </h2>
            <p className="mt-3 max-w-3xl leading-relaxed text-slate-600 dark:text-slate-300">
              &ldquo;{EXAMPLE_QUESTION.question}&rdquo; It&rsquo;s one of the most common behavioral questions, and one of the easiest to dodge. We wrote two answers about the same bad release and ran both through the scorer at mid level.
            </p>
            <div className="mt-8 divide-y divide-slate-900/10 border-y border-slate-900/10 dark:divide-white/10 dark:border-white/10">
              {EXAMPLE_ANSWERS.map(({ title, text, result }) => (
                <div key={title} className="grid gap-5 py-7 md:grid-cols-[7rem_minmax(0,1fr)] md:gap-8">
                  <div>
                    <h3 className="text-sm font-medium text-slate-600 dark:text-slate-300">{title}</h3>
                    <p className="mt-1 text-4xl font-semibold tabular-nums tracking-tight text-slate-900 dark:text-white">
                      {result.score?.toFixed(1)}
                      <span className="text-base font-normal text-slate-500 dark:text-slate-400"> / 10</span>
                    </p>
                  </div>
                  <div className="min-w-0">
                    <blockquote className="leading-relaxed text-slate-800 dark:text-slate-200">{text}</blockquote>
                    <ul className="mt-4 grid gap-x-6 gap-y-1.5 text-sm text-slate-600 dark:text-slate-300 sm:grid-cols-2">
                      {result.covered.map((p) => (
                        <li key={p} className="flex items-start gap-2">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
                          <span><span className="sr-only">Covered: </span>{p}</span>
                        </li>
                      ))}
                      {result.missed.map((p) => (
                        <li key={p} className="flex items-start gap-2">
                          <X className="mt-0.5 h-4 w-4 shrink-0 text-rose-700 dark:text-rose-400" aria-hidden="true" />
                          <span><span className="sr-only">{result.partial?.includes(p) ? 'Unclear: ' : 'Missed: '}</span>{p}{result.partial?.includes(p) ? ' (close, but not said plainly)' : ''}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-6 max-w-3xl leading-relaxed text-slate-600 dark:text-slate-300">
              The first answer hides behind the team. It never says who caused the problem, who it hurt or what changed afterwards. The second one says &ldquo;it was my mistake&rdquo; early, puts numbers on the damage and ends with a fix to the process. It takes {EXAMPLE_ANSWERS[1].result.wordCount - EXAMPLE_ANSWERS[0].result.wordCount} more words, about fifteen seconds of talking.
            </p>
          </section>

          <section aria-labelledby="sample-questions" className="mt-14">
            <h2 id="sample-questions" className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
              Some of the questions you&rsquo;ll get
            </h2>
            <p className="mt-3 max-w-3xl leading-relaxed text-slate-600 dark:text-slate-300">
              There are {QUESTION_COUNT} in the bank. Product managers, analysts and engineering managers get a product, analytics or team case in place of system design.
            </p>
            <div className="mt-6 grid gap-8 md:grid-cols-3">
              {SAMPLE_ROUNDS.map((round) => (
                <div key={round.title}>
                  <h3 className="font-semibold text-slate-900 dark:text-white">{round.title}</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400">{round.note}</p>
                  <ul className="mt-3 space-y-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {round.questions.map((q) => (
                      <li key={q}>{q}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <InContentAd />

          <section aria-labelledby="week-before" className="mt-14">
            <h2 id="week-before" className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
              Using it the week before an interview
            </h2>
            <ol className="mt-4 max-w-3xl list-decimal space-y-3 pl-5 leading-relaxed text-slate-600 marker:text-slate-500 dark:text-slate-300">
              <li>Do one question from each round without preparing. Your lowest score is where the week should go.</li>
              <li>Write down five or six true stories from work or study: a conflict, a mistake, a deadline, something you led, something you learned fast. Most behavioral questions can be answered with one of them.</li>
              <li>Answer out loud. Typing lets you go back and edit, and the interview won&rsquo;t. You can dictate your answer in browsers that support it, such as Chrome and Edge.</li>
              <li>Read the model answer last, then say yours again in your own words. Don&rsquo;t learn ours by heart.</li>
              <li>Always answer the follow up question too. That is usually where an interviewer finds out how much of the story is yours.</li>
            </ol>
            <p className="mt-5 max-w-3xl leading-relaxed text-slate-600 dark:text-slate-300">
              For how interviews have changed since AI assistants arrived, including which companies now allow them, read our{' '}
              <Link href="/blog/technical-interview-prep-2026" className="font-medium text-indigo-700 underline underline-offset-2 dark:text-indigo-300">
                tech interview guide
              </Link>
              . If you&rsquo;re still applying, start with the{' '}
              <Link href="/tools/ai-resume-builder" className="font-medium text-indigo-700 underline underline-offset-2 dark:text-indigo-300">
                resume builder
              </Link>
              , and look up the pay range for the job in the{' '}
              <Link href="/tools/salary-estimator" className="font-medium text-indigo-700 underline underline-offset-2 dark:text-indigo-300">
                salary estimator
              </Link>{' '}
              before anyone asks what you expect.
            </p>
          </section>

          <section aria-labelledby="simulator-questions" className="mt-14">
            <h2 id="simulator-questions" className="mb-6 text-2xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
              Questions about the simulator
            </h2>
            <ToolFaq items={toolFaqs} />
          </section>
        </div>
      </div>
    </>
  );
}
