// The "About this tool" box shown under every tool page (src/app/tools/layout.tsx).
// Every line here describes what the code actually does. Change it whenever the
// tool changes, and update TOOL_FACTS_CHECKED when the whole list is reviewed.

export const TOOL_FACTS_CHECKED = 'December 2026';

export type ToolSource = { label: string; url: string };

export type ToolAbout = {
  name: string;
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
    how: 'Reads the HTML and headers of the page you enter and up to 4 pages it links to, then scores over 70 named checks across seven areas: SEO, technical, performance, security, content, accessibility and mobile.',
    data: 'Mobile speed figures come from Google PageSpeed Insights whenever Google returns them.',
    sources: [{ label: 'Google PageSpeed Insights', url: 'https://pagespeed.web.dev/' }],
    runs: 'On our server, because it has to fetch your site. Results are not saved by us.',
    limits: 'It does not load pages in a real browser, so it cannot measure font size, tap targets or colour contrast, and it cannot see your Search Console or analytics data.',
  },
  '/tools/ai-crawler-checker': {
    name: 'AI Crawler Checker',
    how: 'Fetches your robots.txt and reads it the way Google applies the robots.txt standard (RFC 9309), then shows for each AI crawler whether it is allowed and the exact line that decides it.',
    data: 'Crawler names and what each one does come from the documentation published by OpenAI, Anthropic, Google, Perplexity, Meta, Apple and Microsoft.',
    sources: [{ label: 'RFC 9309, the robots.txt standard', url: 'https://www.rfc-editor.org/rfc/rfc9309' }],
    runs: 'On our server, because it has to fetch your robots.txt. Results are not saved by us.',
    limits: 'robots.txt is a request, not a lock. The checker cannot see firewall or CDN rules that block bots, and it cannot stop a crawler that ignores robots.txt.',
  },
  '/tools/can-you-run-it': {
    name: 'Can You Run It',
    how: 'Compares your graphics card, processor, memory and storage with the minimum and recommended specs each publisher released, and weights the result: graphics card 40%, processor 30%, memory and storage 15% each.',
    data: 'Game requirements come from each publisher and are linked and dated on every game page. Part speeds come from our hardware scale.',
    runs: 'Your parts are sent to our server to be matched and scored. Nothing is saved.',
    limits: 'The frame rate it shows is an estimate, not a benchmark. Laptop graphics chips usually run slower than desktop cards with the same name.',
  },
  '/tools/fps-calculator': {
    name: 'FPS Calculator',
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
    how: 'Measures statistical style signals in your text, combines them into a score from 0 to 100 and shows which signals drove it. It does not run a large language model.',
    runs: 'Your text is sent to our server to be analysed. It is not saved by us.',
    limits: 'No AI detector is proof. Short texts and AI text that a person has edited are hard to call, so treat the score as a prompt to look closer, never as a verdict.',
  },
  '/tools/ai-resume-builder': {
    name: 'Resume Builder',
    how: 'Shows your resume on a live A4 page, checks every bullet for weak openers and missing numbers, and compares your resume with a pasted job posting using a list of about 150 skills. It does not use an AI model and does not write bullets for you.',
    runs: BROWSER,
    limits: 'It checks wording and coverage, not whether a claim is true, and no tool can promise how a particular applicant tracking system will read your file.',
  },
  '/tools/ai-cover-letter-generator': {
    name: 'Cover Letter Generator',
    how: 'Picks out the skills a job posting asks for and writes the letter only from what you entered. It never adds a skill or result you did not type, then checks length, numbers, stock phrases and placeholders. It does not use an AI model.',
    runs: BROWSER,
    limits: 'It cannot research the company for you. Why you want the job has to come from you, and the letter leaves a marked gap until you add it.',
  },
  '/tools/ai-interview-simulator': {
    name: 'Interview Simulator',
    how: 'Draws questions from a bank written by hand for each role and level. Your answer is scored against that question’s rubric for key points, structure and detail, using fixed rules rather than an AI model.',
    runs: 'Your answer is sent to our server to be scored. It is not saved by us.',
    limits: 'It checks what your answer covers and how it is built, not whether every statement in it is true.',
  },
  '/tools/ai-email-assistant': {
    name: 'Email Assistant',
    how: 'Gives you common work emails written by hand in several tones, plus a checker for your own draft. Optional buttons open your text in ChatGPT or Claude, which is where any AI rewriting happens.',
    runs: BROWSER,
    limits: 'The checker flags common problems in a draft. It cannot judge your relationship with the person you are writing to.',
  },
  '/tools/ai-prompt-library': {
    name: 'AI Prompt Library',
    how: 'A library of prompts written by hand and grouped by task. You fill in the blanks and copy the prompt into ChatGPT, Claude or another assistant.',
    runs: BROWSER,
    limits: 'The answer you get depends on the assistant and model you paste the prompt into.',
  },
  '/tools/salary-estimator': {
    name: 'Salary Estimator',
    how: 'Looks up pay for your role and area in the official U.S. government wage survey and shows the range, not just one number.',
    data: 'U.S. Bureau of Labor Statistics, Occupational Employment and Wage Statistics, May 2025 estimates, released May 15, 2026.',
    sources: [{ label: 'BLS Occupational Employment and Wage Statistics', url: 'https://www.bls.gov/oes/' }],
    runs: BROWSER,
    limits: 'U.S. areas only, based on pay reported by employers. The survey runs about a year behind the current market.',
  },
  '/tools/startup-idea-generator': {
    name: 'Startup Idea Generator',
    how: 'Matches your answers to business models and industries written by hand, using clear rules rather than a language model, and lays each idea out with costs, risks and a 7 day test plan.',
    runs: BROWSER,
    limits: 'Ideas are starting points. It does not check your local market, competitors or regulations.',
  },
  '/tools/budget-planner': {
    name: 'Budget Planner',
    how: 'Adds up income and spending at any frequency, compares your split with the 50/30/20 rule and plans a savings goal.',
    runs: BROWSER,
    limits: 'It does not connect to your bank, and it is a planning aid, not financial advice.',
  },
  '/tools/habit-tracker': {
    name: 'Habit Tracker',
    how: 'Counts streaks from real calendar dates and shows a 12 week history for every habit, with backup and restore.',
    data: 'Guidance on how long habits take cites Lally and colleagues, European Journal of Social Psychology, 2010.',
    runs: BROWSER,
    limits: 'Your habits live in this browser only. Use backup to move them to another device.',
  },
  '/tools/productivity-planner': {
    name: 'Productivity Planner',
    how: 'Builds an hour by hour plan for your day with a Top 3, warns when the day is overbooked and exports the plan to your calendar.',
    runs: BROWSER,
    limits: 'Calendar export is a one time copy. Changes you make later are not synced.',
  },
};
