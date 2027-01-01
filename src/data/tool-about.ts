// The "About this tool" box shown under every tool page (src/app/tools/layout.tsx).
// Every line here describes what the code actually does. Change it whenever the
// tool changes, and update TOOL_FACTS_CHECKED when the whole list is reviewed.

export const TOOL_FACTS_CHECKED = 'December 2026';

export type ToolSource = { label: string; url: string };

export type ToolAbout = {
  name: string;
  /** Who the tool is for, in one sentence. */
  who: string;
  /** What you give the tool. */
  inputs: string;
  /** What you get back. */
  outputs: string;
  how: string;
  data?: string;
  sources?: ToolSource[];
  runs: string;
  limits: string;
};

const BROWSER = 'In your browser. What you type stays on your device and is not sent to Developers Matrix.';

export const TOOL_ABOUT: Record<string, ToolAbout> = {
  '/tools/website-audit': {
    name: 'Website Audit',
    who: 'Small business owners, freelancers and marketers who want a quick technical check of a website before paying anyone for an audit.',
    inputs: 'One web address. No signup or account.',
    outputs: 'A score out of 100, a pass or fail for each of over 70 named checks, mobile Core Web Vitals from Google when available, and a fix list ordered by impact.',
    how: 'Reads the HTML and headers of the page you enter and up to 4 pages it links to, then runs over 70 named checks across seven areas: SEO, technical, performance, security, content, accessibility and mobile.',
    data: 'Mobile speed figures come from Google PageSpeed Insights whenever Google returns them.',
    sources: [{ label: 'Google PageSpeed Insights', url: 'https://pagespeed.web.dev/' }],
    runs: 'On our server, because it has to fetch your site. We do not keep the report. Our analytics records the domain, the score and the number of findings.',
    limits: 'It does not load pages in a real browser, so it cannot measure font size, tap targets or colour contrast, and it cannot see your Search Console or analytics data.',
  },
  '/tools/ai-crawler-checker': {
    name: 'AI Crawler Checker',
    who: 'Site owners and SEOs deciding whether AI search and AI training bots should be able to read their site.',
    inputs: 'A domain or page address.',
    outputs: 'For each AI crawler, whether it is allowed or blocked, the exact robots.txt line that decides it, and whether the site has an llms.txt file.',
    how: 'Fetches your robots.txt and reads it with the main rules of the robots.txt standard (RFC 9309), in the order Google applies them, then shows for each AI crawler whether it is allowed and the exact line that decides it.',
    data: 'Crawler names and what each one does come from the documentation published by OpenAI, Anthropic, Google, Perplexity, Meta, Apple, Microsoft and Common Crawl.',
    sources: [{ label: 'RFC 9309, the robots.txt standard', url: 'https://www.rfc-editor.org/rfc/rfc9309' }],
    runs: 'On our server, because it has to fetch your robots.txt. We do not save the file or the result.',
    limits: 'robots.txt is a request, not a lock. The checker cannot see firewall or CDN rules that block bots, and it cannot stop a crawler that ignores robots.txt.',
  },
  '/tools/can-you-run-it': {
    name: 'Can You Run It',
    who: 'PC gamers checking a game before they buy it or upgrade their computer.',
    inputs: 'A game, plus your graphics card, processor, memory and free storage.',
    outputs: "How each part compares with the publisher's minimum and recommended specs, an overall score, an estimated frame rate and, on most game pages, which common graphics cards meet each spec.",
    how: 'Compares your graphics card, processor, memory and storage with the minimum and recommended specs each publisher released, and weights the result: graphics card 40%, processor 30%, memory and storage 15% each.',
    data: 'Game requirements come from each publisher and are linked and dated on every game page. Part speeds come from our hardware scale.',
    runs: 'Your parts are sent to our server to be matched and scored. Nothing is saved.',
    limits: 'The frame rate it shows is an estimate, not a benchmark. Laptop graphics chips usually run slower than desktop cards with the same name.',
  },
  '/tools/fps-calculator': {
    name: 'FPS Calculator',
    who: 'PC gamers choosing settings, a monitor or an upgrade.',
    inputs: "Your processor and graphics card, and optionally a game and your monitor's refresh rate.",
    outputs: 'Average frame rate and 1% lows at 1080p, 1440p and 4K, whether each keeps up with your monitor, and how many frames an upgrade would add.',
    how: 'Starts from measured frame rates and scales them to your processor and graphics card at 1080p, 1440p and 4K.',
    data: 'Graphics card results from the Tom’s Hardware GPU benchmarks hierarchy (the average of 11 demanding games at Ultra settings) and its separate results for 10 popular games.',
    sources: [
      { label: 'Tom’s Hardware GPU benchmarks hierarchy', url: 'https://www.tomshardware.com/reviews/gpu-hierarchy,4388.html' },
      { label: 'Tom’s Hardware CPU benchmarks hierarchy', url: 'https://www.tomshardware.com/reviews/cpu-hierarchy,4312.html' },
    ],
    runs: BROWSER,
    limits: 'Cards without measured results are read off our own hardware scale and marked as estimates. Drivers, settings and background apps change real results.',
  },
  '/tools/bottleneck-calculator': {
    name: 'Bottleneck Calculator',
    who: 'PC builders and gamers deciding which part to upgrade next.',
    inputs: 'Your processor, graphics card, resolution and monitor refresh rate.',
    outputs: 'Which part limits your frame rate at 1080p, 1440p and 4K, the frame rate to expect in demanding games, and which upgrade would actually help.',
    how: 'Compares how fast your processor and your graphics card are at each resolution and shows which one limits your frame rate.',
    data: 'Processor and graphics card speeds from the Tom’s Hardware CPU and GPU benchmarks hierarchies. Every result says whether its figures were measured or estimated.',
    sources: [
      { label: 'Tom’s Hardware GPU benchmarks hierarchy', url: 'https://www.tomshardware.com/reviews/gpu-hierarchy,4388.html' },
      { label: 'Tom’s Hardware CPU benchmarks hierarchy', url: 'https://www.tomshardware.com/reviews/cpu-hierarchy,4312.html' },
    ],
    runs: BROWSER,
    limits: 'It works from average results across many games. A single game can lean much harder on the processor or the graphics card than the average does.',
  },
  '/tools/ai-content-detector': {
    name: 'AI Content Detector',
    who: 'Editors, teachers and writers who want a second look at a piece of text, not a verdict on it.',
    inputs: 'Pasted text. Longer passages give steadier results than a few sentences.',
    outputs: 'A score from 0 to 100, the style signals that drove it and the sentences that carry AI style patterns.',
    how: 'Measures statistical style signals in your text, combines them into a score from 0 to 100 and shows which signals drove it. It does not run a large language model.',
    runs: 'Your text is sent to our server to be analysed. It is not saved by us.',
    limits: 'No AI detector is proof. Short texts and AI text that a person has edited are hard to call, so treat the score as a prompt to look closer, never as a verdict.',
  },
  '/tools/ai-resume-builder': {
    name: 'Resume Builder',
    who: 'Job seekers, especially developers and other tech applicants, who need a resume that applicant tracking systems can read.',
    inputs: 'Your experience, education, projects and skills, section by section, and optionally a job posting.',
    outputs: "A live A4 preview in three single column templates, flags on weak bullets and missing numbers, the job posting's keywords you cover or miss, and a PDF download.",
    how: 'Shows your resume on a live A4 page, checks every bullet for weak openers and missing numbers, and compares your resume with a pasted job posting using a list of about 150 skills. It does not use an AI model and does not write bullets for you.',
    runs: BROWSER,
    limits: 'It checks wording and coverage, not whether a claim is true, and no tool can promise how a particular applicant tracking system will read your file.',
  },
  '/tools/ai-cover-letter-generator': {
    name: 'Cover Letter Generator',
    who: 'Job seekers writing a letter for one specific job posting.',
    inputs: 'The job description, your best results and experience, and the tone you want.',
    outputs: 'A cover letter written only from what you entered, checked for length, stock phrases, missing numbers and placeholders, ready to copy, download or print.',
    how: 'Picks out the skills a job posting asks for and writes the letter only from what you entered. It never adds a skill or result you did not type, then checks length, numbers, stock phrases and placeholders. It does not use an AI model.',
    runs: BROWSER,
    limits: 'It cannot research the company for you. Why you want the job has to come from you, and the letter leaves a marked gap until you add it.',
  },
  '/tools/ai-interview-simulator': {
    name: 'Interview Simulator',
    who: 'Developers and other tech candidates practising behavioural, technical and system design interviews.',
    inputs: 'Your role and level, then your typed answer to each question.',
    outputs: 'Questions for your role and level, and feedback on what each answer covers, how it is structured and what it leaves out.',
    how: 'Draws questions from a bank written by hand for each role and level. Your answer is scored against that question’s rubric for key points, structure and detail, using fixed rules rather than an AI model.',
    runs: 'Your answer is sent to our server to be scored. It is not saved by us.',
    limits: 'It checks what your answer covers and how it is built, not whether every statement in it is true.',
  },
  '/tools/ai-email-assistant': {
    name: 'Email Assistant',
    who: 'Anyone who writes work emails, from job seekers to freelancers and managers.',
    inputs: 'A situation and the blanks in its template, or a draft of your own.',
    outputs: 'A ready email in the tone you pick, a check of your draft for common mistakes, or a prompt to rewrite it in ChatGPT or Claude.',
    how: 'Gives you common work emails written by hand in several tones, plus a checker for your own draft. Optional buttons open your text in ChatGPT or Claude, which is where any AI rewriting happens.',
    runs: BROWSER,
    limits: 'The checker flags common problems in a draft. It cannot judge your relationship with the person you are writing to.',
  },
  '/tools/ai-prompt-library': {
    name: 'AI Prompt Library',
    who: 'People who use ChatGPT, Claude, Gemini or Midjourney for work and want a tested starting prompt.',
    inputs: 'A task category and the blanks in the prompt you choose.',
    outputs: 'A filled in prompt to copy, or to open straight in ChatGPT or Claude.',
    how: 'A library of prompts written by hand and grouped by task. You fill in the blanks and copy the prompt into ChatGPT, Claude or another assistant.',
    runs: BROWSER,
    limits: 'The answer you get depends on the assistant and model you paste the prompt into.',
  },
  '/tools/salary-estimator': {
    name: 'Salary Estimator',
    who: 'US job seekers and employees checking pay before an offer, a raise talk or a move.',
    inputs: 'A job and a US state or metro area, and optionally other places to compare or an offer to check.',
    outputs: 'The median and the 10th to 90th percentile pay for that job and place, per year, month or hour.',
    how: 'Looks up pay for your role and area in the official U.S. government wage survey and shows the range, not just one number.',
    data: 'U.S. Bureau of Labor Statistics, Occupational Employment and Wage Statistics, May 2025 estimates, released May 15, 2026.',
    sources: [{ label: 'BLS Occupational Employment and Wage Statistics', url: 'https://www.bls.gov/oes/' }],
    runs: BROWSER,
    limits: 'U.S. areas only, based on pay reported by employers. The survey runs about a year behind the current market.',
  },
  '/tools/startup-idea-generator': {
    name: 'Startup Idea Generator',
    who: 'Would be founders and side project builders looking for an idea that fits their skills, time and budget.',
    inputs: 'Your answers to five questions about skills, time, budget and interests.',
    outputs: 'Business ideas laid out on a one page canvas with costs and risks, and a 7 day plan to test each one with real customers.',
    how: 'Matches your answers to business models and industries written by hand, using clear rules rather than a language model, and lays each idea out with costs, risks and a 7 day test plan.',
    runs: BROWSER,
    limits: 'Ideas are starting points. It does not check your local market, competitors or regulations.',
  },
  '/tools/budget-planner': {
    name: 'Budget Planner',
    who: 'Anyone planning a monthly budget, including freelancers with uneven income.',
    inputs: 'Take home pay and spending at any frequency, and an optional savings goal.',
    outputs: 'A monthly statement of money in and out, what is left over, a 50/30/20 check and a savings plan.',
    how: 'Adds up income and spending at any frequency, compares your split with the 50/30/20 rule and plans a savings goal.',
    runs: BROWSER,
    limits: 'It does not connect to your bank, and it is a planning aid, not financial advice.',
  },
  '/tools/habit-tracker': {
    name: 'Habit Tracker',
    who: 'Anyone building a daily routine who wants honest streaks.',
    inputs: 'The habits you want to track and a tick for each day you do them.',
    outputs: 'Streaks counted from real dates, a 12 week history wall, a 30 day completion rate and a backup file.',
    how: 'Counts streaks from real calendar dates and shows a 12 week history for every habit, with backup and restore.',
    data: 'Guidance on how long habits take cites Lally and colleagues, European Journal of Social Psychology, 2010.',
    runs: BROWSER,
    limits: 'Your habits live in this browser only. Use backup to move them to another device.',
  },
  '/tools/productivity-planner': {
    name: 'Productivity Planner',
    who: 'Anyone who wants to turn a task list into a realistic plan for the day.',
    inputs: 'Your tasks with time estimates, your Top 3 and any fixed meetings.',
    outputs: 'An hour by hour plan, a warning when the day is overbooked, and a calendar file you can import.',
    how: 'Builds an hour by hour plan for your day with a Top 3, warns when the day is overbooked and exports the plan to your calendar.',
    runs: BROWSER,
    limits: 'Calendar export is a one time copy. Changes you make later are not synced.',
  },
};
