import { Tool, FAQ } from '@/types';

const resumeBuilderFaqs: FAQ[] = [
  {
    question: "How does the AI Resume Builder work?",
    answer: "You fill in each section and see your resume on a live A4 page as you type. A built in check flags weak openers, bullets without numbers, pronouns, tense mistakes and missing details, and a summary helper drafts a summary from your own details. Paste a job posting to see which of its skills your resume already shows. Then download a PDF or copy the text."
  },
  {
    question: "Is this resume builder suitable for all industries?",
    answer: "It works for any role, and it is tuned for tech: the skills matching knows more than 200 tech, product, data and marketing skills, and the check rules (a verb first, a result with a number, one idea per line) apply to every industry."
  },
  {
    question: "Can I customize the generated resume?",
    answer: "Yes. Everything on the resume is your own text, and you can switch between three templates and five accent colours at any time. The builder never rewrites your bullets; it shows you what to fix."
  },
  {
    question: "What formats can I export my resume in?",
    answer: "You can download a PDF, download a plain text file, or copy the text. PDF is recommended for most applications. If an employer asks for Word, paste the text into Word and save it as DOCX."
  }
];

const coverLetterFaqs: FAQ[] = [
  {
    question: "How do I write an effective cover letter with AI?",
    answer: "Paste the job posting, add your current role, one or two results with numbers and why you want the job. The tool matches the skills in the posting against yours, writes the letter from your details, and then checks it for stock phrases, missing numbers and placeholders."
  },
  {
    question: "What makes a cover letter stand out to employers?",
    answer: "A standout cover letter is personalized to the company, demonstrates knowledge of the role, highlights relevant achievements with specific examples, and shows enthusiasm for the position. The tool asks for each of these, and its letter check tells you which one is missing."
  },
  {
    question: "Should I customize my cover letter for each application?",
    answer: "Yes, absolutely! Each cover letter should be tailored to the specific role and company. Paste each new job description and the letter is rebuilt around the skills that posting asks for, while your saved details stay filled in."
  }
];

const interviewFaqs: FAQ[] = [
  {
    question: "How does the AI Interview Simulator work?",
    answer: "It picks a question written for your role and level. When you answer, it checks your answer against a rubric for that question, its structure and its detail, then shows what you covered, what you missed, a model answer and the follow up an interviewer would likely ask."
  },
  {
    question: "What types of interview questions are included?",
    answer: "Behavioral questions, technical questions for your role, and a third round that is system design for engineers or a product, analytics or team case for other roles. You choose the role, the round and an entry, mid or senior level."
  },
  {
    question: "Can I practice for specific companies?",
    answer: "Not yet. The questions are organised by role and level rather than by company. They cover the behavioral, technical and system design patterns that large tech companies use, so they are still useful for company preparation, but there are no company specific tracks."
  }
];

const budgetPlannerFaqs: FAQ[] = [
  {
    question: "How does the Budget Planner work?",
    answer: "List your take home pay and your bills, each with how often it happens. Weekly, yearly and other amounts are turned into a monthly figure, so you see what is left over, how each 100 you take home is split, and how long a savings goal will take."
  },
  {
    question: "Is my financial data secure?",
    answer: "Your budget is saved in your own browser and is not sent to our servers. Clearing your browser data deletes it, so download the CSV if you want a copy."
  },
  {
    question: "Can I track multiple income sources?",
    answer: "Yes. Add each source as its own line with its own frequency, such as a salary paid every two weeks and freelance work paid monthly."
  }
];

const habitTrackerFaqs: FAQ[] = [
  {
    question: "How are streaks counted?",
    answer: "Every check in is saved against a real date, so a streak is the number of days in a row you ticked the habit. Today still counts until midnight, and you can fix missed check ins for past days."
  },
  {
    question: "What types of habits can I track?",
    answer: "Daily habits you can answer with a yes or no, such as reading 10 pages, a 20 minute walk or practicing coding. It does not track amounts or weekly targets."
  },
  {
    question: "Does the app send reminders?",
    answer: "No. It runs in your browser and does not send notifications. If you want reminders, set a daily alarm or use a phone app alongside it."
  }
];

const salaryEstimatorFaqs: FAQ[] = [
  {
    question: "Where does the salary data come from?",
    answer: "From the U.S. Bureau of Labor Statistics (BLS) Occupational Employment and Wage Statistics survey, where employers report what they pay. The tool shows the latest official estimates, not job ads or self reported salaries."
  },
  {
    question: "How accurate are the salary figures?",
    answer: "They are the official government estimates from a large employer survey, so they make a solid benchmark. They describe everyone in a job category, so your own pay still depends on your employer, industry, skills and experience."
  },
  {
    question: "How often is the salary data updated?",
    answer: "Once a year. BLS publishes new estimates each spring and the tool is rebuilt from the official files when it does."
  },
  {
    question: "Do the salaries include bonuses and stock?",
    answer: "No. The figures are pay before tax: base pay plus commissions, tips and production bonuses. Overtime, other bonuses, benefits and stock are not included."
  },
  {
    question: "Can I see salaries by experience level?",
    answer: "Not directly, because BLS does not record years of experience. The tool shows the full spread from the 10th to the 90th percentile instead, so you can see where people early or late in their career tend to sit."
  },
  {
    question: "Which jobs and places are covered?",
    answer: "35 job categories across software, IT, data, design, marketing and business, for the whole US, every state, DC, US territories and every metro and nonmetro area BLS publishes. Titles BLS does not track separately, such as DevOps engineer, point you to the closest official categories."
  },
  {
    question: "Is this salary estimator free to use?",
    answer: "Yes. It is free with no signup and no limits."
  }
];

const startupIdeaFaqs: FAQ[] = [
  {
    question: "How does the Startup Idea Generator work?",
    answer: "Answer five questions about your skills, an industry you know, how you want to earn, your hours and your budget. It combines hand written business models with industries and ranks the ideas by how well they fit you. Each idea opens as a one page canvas with a 7 day test plan."
  },
  {
    question: "Are the ideas validated?",
    answer: "No tool can validate an idea for you, so there are no viability scores or market sizes. Each idea comes with a 7 day plan to test it with real customers before you build."
  },
  {
    question: "Can I save ideas?",
    answer: "Yes. Saved ideas and your answers are kept in your own browser. You can also copy the canvas or share a link to an idea."
  },
  {
    question: "Is it free?",
    answer: "Yes. Free with no signup and no limits."
  }
];

const productivityPlannerFaqs: FAQ[] = [
  {
    question: "What makes this productivity planner different?",
    answer: "It turns today's tasks into a timeline. You give each task a time estimate and priority, star a Top 3 and pin meetings to fixed times, and it shows the whole day hour by hour with a warning if it runs past the end of your day."
  },
  {
    question: "Can I integrate this with other tools?",
    answer: "You can export the day as an .ics file for Google Calendar, Outlook or Apple Calendar. It is a one time copy, not a live sync."
  },
  {
    question: "How does the AI help with prioritization?",
    answer: "The planner itself uses simple rules you set: Top 3 first, then your list order. The optional AI button opens your task list as a prompt in ChatGPT or Claude, which suggests an order and flags estimates that look too tight."
  }
];

export const tools: Tool[] = [
  {
    id: 'website-audit',
    slug: 'website-audit',
    name: 'Website Audit',
    description: 'Run over 70 named checks on any website across SEO, speed, security, mobile, accessibility and content, then get a fix list ordered by severity. Speed data comes from Google PageSpeed.',
    shortDescription: 'Score any website and get a prioritized fix list',
    icon: 'FileSearch',
    category: 'seo',
    features: [
      'Over 70 named checks in seven scored areas',
      'Fixes ordered by how much they matter',
      'Core Web Vitals from Google PageSpeed',
      'Downloadable report'
    ],
    benefits: [
      'See what holds a site back in minutes',
      'Know which fix to make first',
      'No signup needed'
    ],
    faqs: [],
    keywords: ['website audit', 'SEO audit', 'site checker', 'website health check'],
    path: '/tools/website-audit'
  },
  {
    id: 'ai-crawler-checker',
    slug: 'ai-crawler-checker',
    name: 'AI Crawler Checker',
    description: 'See whether your robots.txt lets ChatGPT, Claude, Perplexity, Google and other AI crawlers read your site, with the exact line that decides each one. Also checks for llms.txt and builds rules to copy.',
    shortDescription: 'See which AI crawlers your robots.txt allows',
    icon: 'ScanSearch',
    category: 'seo',
    features: [
      '17 AI crawlers and control tokens',
      'AI search, fetches and training kept apart',
      'The robots.txt line behind every result',
      'llms.txt and Content-Signal check',
      'Rules to copy for your robots.txt'
    ],
    benefits: [
      'Stay visible in AI search answers',
      'Keep content out of training if you want',
      'No signup needed'
    ],
    faqs: [],
    keywords: ['AI crawler checker', 'GPTBot checker', 'robots.txt AI bots', 'AI search visibility'],
    path: '/tools/ai-crawler-checker'
  },
  {
    id: 'ai-content-detector',
    slug: 'ai-content-detector',
    name: 'AI Content Detector',
    description: 'Paste at least 80 words to see whether text reads like AI or human writing, which sentences carry AI style patterns, and the signals behind the score.',
    shortDescription: 'See whether text reads like AI or human writing',
    icon: 'Fingerprint',
    category: 'seo',
    features: [
      'AI signal score out of 100',
      'Sentence by sentence highlights',
      'Each signal explained in plain words',
      'Copy the full report'
    ],
    benefits: [
      'Check content before you publish',
      'Find the lines that sound machine written',
      'No signup needed'
    ],
    faqs: [],
    keywords: ['AI content detector', 'AI text checker', 'ChatGPT detector', 'AI writing detector'],
    path: '/tools/ai-content-detector'
  },
  {
    id: 'ai-resume-builder',
    slug: 'ai-resume-builder',
    name: 'AI Resume Builder',
    description: 'Write your resume on a live A4 page with three ATS friendly templates. A built in check flags weak bullets and missing numbers, a job posting comparison shows skill gaps, and you download a clean PDF.',
    shortDescription: 'Build ATS friendly resumes with a live check',
    icon: 'FileUser',
    category: 'career',
    features: [
      'Live A4 preview with page breaks',
      'Three ATS friendly templates',
      'Resume check on every bullet',
      'Job posting skill matching',
      'Summary helper from your own details',
      'PDF, text and copy export'
    ],
    benefits: [
      'Save hours of resume writing time',
      'Catch weak bullets before a recruiter does',
      'Pass ATS screening systems',
      'Professional formatting automatically'
    ],
    faqs: resumeBuilderFaqs,
    keywords: ['resume builder', 'AI resume', 'ATS resume', 'professional resume', 'resume maker', 'job application'],
    path: '/tools/ai-resume-builder'
  },
  {
    id: 'ai-cover-letter-generator',
    slug: 'ai-cover-letter-generator',
    name: 'AI Cover Letter Generator',
    description: 'Paste the job description, add your best results, and get a tailored cover letter built from your own experience. It leads with the skills the posting asks for and checks the letter for stock phrases, missing numbers and gaps.',
    shortDescription: 'Generate personalized cover letters for any job',
    icon: 'NotebookPen',
    category: 'career',
    features: [
      'Job description skill matching',
      'Built only from your own results',
      'Formal, warm and direct tones',
      'Short and standard lengths',
      'Live letter check as you edit',
      'Copy, download as text or print to PDF'
    ],
    benefits: [
      'Stand out from other applicants',
      'Save time on each application',
      'Tailored content for every job',
      'No invented skills or claims'
    ],
    faqs: coverLetterFaqs,
    keywords: ['cover letter generator', 'AI cover letter', 'job application letter', 'cover letter maker'],
    path: '/tools/ai-cover-letter-generator'
  },
  {
    id: 'ai-interview-simulator',
    slug: 'ai-interview-simulator',
    name: 'AI Interview Simulator',
    description: 'Practice interviews with our simulator. Get realistic questions written by hand, practice your responses, and receive instant feedback to improve your interview performance and confidence.',
    shortDescription: 'Practice interview answers with instant feedback',
    icon: 'Mic',
    category: 'career',
    features: [
      '101 questions across 12 roles',
      'Instant scored feedback on each answer',
      'Session history with an average score',
      'Multiple interview types',
      'Model answers for every question',
      'Speak your answer where supported'
    ],
    benefits: [
      'Build interview confidence',
      'Identify improvement areas',
      'Practice anywhere, anytime',
      'See exactly what your answer is missing'
    ],
    faqs: interviewFaqs,
    keywords: ['interview simulator', 'interview practice', 'AI interview', 'mock interview', 'job interview prep'],
    path: '/tools/ai-interview-simulator'
  },
  {
    id: 'budget-planner',
    slug: 'budget-planner',
    name: 'Budget Planner',
    description: 'Build a monthly budget from your take home pay and bills. Weekly and yearly amounts are converted to monthly, with a 50/30/20 check and a savings goal planner.',
    shortDescription: 'Monthly budget with a savings goal',
    icon: 'PiggyBank',
    category: 'finance',
    features: [
      'Money in and money out with any frequency',
      'Where every 100 goes',
      '50/30/20 check',
      'Savings goal with a target date',
      '15 currencies',
      'CSV export and print'
    ],
    benefits: [
      'See what is really left over each month',
      'Stop forgetting yearly bills',
      'Know when you will reach a savings goal',
      'Keep your numbers private in your browser'
    ],
    faqs: budgetPlannerFaqs,
    keywords: ['budget planner', 'expense tracker', 'personal finance', 'money management', 'savings calculator'],
    path: '/tools/budget-planner'
  },
  {
    id: 'habit-tracker',
    slug: 'habit-tracker',
    name: 'Daily Habit Tracker',
    description: 'Track daily habits with streaks counted from real dates, a 7 day check in strip and a 12 week wall for every habit. Saved in your browser with backup and restore.',
    shortDescription: 'Daily habits with real streaks',
    icon: 'Repeat',
    category: 'productivity',
    features: [
      'Daily check ins tied to real dates',
      'Current and best streaks',
      '12 week wall',
      '30 day completion rate',
      'Fix missed days',
      'Backup and restore'
    ],
    benefits: [
      'Build consistency in daily routines',
      'Visual motivation through streaks',
      'Identify patterns in behavior',
      'Achieve personal growth goals'
    ],
    faqs: habitTrackerFaqs,
    keywords: ['habit tracker', 'daily habits', 'habit building', 'productivity tracker', 'routine tracker'],
    path: '/tools/habit-tracker'
  },
  {
    id: 'salary-estimator',
    slug: 'salary-estimator',
    name: 'Salary Estimator',
    description: 'See what a job really pays using official U.S. Bureau of Labor Statistics wage data. Get the median and full pay range for 35 jobs in any US state or metro area, check an offer and compare places.',
    shortDescription: 'Official pay ranges by job and US location',
    icon: 'BadgeDollarSign',
    category: 'career',
    features: [
      'Official BLS wage data',
      'Pay range from the 10th to the 90th percentile',
      'Every US state and metro area',
      'Offer check by percentile',
      'Compare up to four places',
      'Yearly, monthly and hourly pay'
    ],
    benefits: [
      'Negotiate with a sourced number',
      'Compare places fairly',
      'Understand what is normal for your job',
      'Make informed career decisions'
    ],
    faqs: salaryEstimatorFaqs,
    keywords: ['salary estimator', 'salary calculator', 'pay comparison', 'salary range', 'compensation calculator'],
    path: '/tools/salary-estimator'
  },
  {
    id: 'startup-idea-generator',
    slug: 'startup-idea-generator',
    name: 'Startup Idea Generator',
    description: 'Answer five questions and get startup and side business ideas matched to your skills, time and budget. Each idea opens as a one page canvas with risks and a 7 day plan to test it with real customers.',
    shortDescription: 'Business ideas matched to your skills, with a test plan',
    icon: 'Lightbulb',
    category: 'productivity',
    features: [
      'Ideas matched to your skills, time and budget',
      'Twenty industries and five ways to earn',
      'One page idea canvas',
      'Seven day customer test plan',
      'Pressure test prompt for ChatGPT or Claude',
      'Saved ideas and share links'
    ],
    benefits: [
      'Start from what you already know',
      'Compare ideas against your real time and budget',
      'Test with customers before you build',
      'See the risks early'
    ],
    faqs: startupIdeaFaqs,
    keywords: ['startup ideas', 'business ideas', 'AI business generator', 'entrepreneur ideas', 'startup generator'],
    path: '/tools/startup-idea-generator'
  },
  {
    id: 'productivity-planner',
    slug: 'productivity-planner',
    name: 'Productivity Planner',
    description: 'Turn your tasks into an hour by hour plan with a Top 3, fixed time meetings, an overbooked warning, calendar export and an optional AI planning prompt.',
    shortDescription: 'Plan your day as a timeline',
    icon: 'CalendarClock',
    category: 'productivity',
    features: [
      'Must, Should and Could priorities',
      'Top 3 first',
      'Hour by hour timeline',
      'Overbooked warning',
      'Move unfinished tasks to tomorrow',
      'Calendar export and AI prompt'
    ],
    benefits: [
      'Accomplish more daily',
      'Reduce decision fatigue',
      'Build productive habits',
      'Achieve work-life balance'
    ],
    faqs: productivityPlannerFaqs,
    keywords: ['productivity planner', 'task manager', 'daily planner', 'time management', 'work organizer'],
    path: '/tools/productivity-planner'
  },
  {
    id: 'can-you-run-it',
    slug: 'can-you-run-it',
    name: 'Can You Run It?',
    description: 'Check if your PC can run popular games before buying. Compare your CPU, GPU and RAM with the minimum and recommended specs publishers released for Cyberpunk 2077, Elden Ring, Battlefield 6 and more.',
    shortDescription: 'Check if your PC can run popular games',
    icon: 'Gamepad2',
    category: 'gaming',
    features: [
      'Compare PC specs to game requirements',
      'Minimum and recommended specs side by side',
      '36 games checked against publisher specs',
      'Performance prediction',
      'Hardware upgrade suggestions',
      'FPS estimator'
    ],
    benefits: [
      'Save money on games you can\'t run',
      'Know what upgrades you need',
      'Make informed purchase decisions',
      'Avoid disappointment'
    ],
    faqs: [
      { question: "How does the checker work?", answer: "Enter your PC specs and select a game. We compare your hardware against official requirements." },
      { question: "Is it accurate?", answer: "We use official game requirements and benchmark data for accurate comparisons." }
    ],
    keywords: ['can you run it', 'game requirements', 'PC specs checker', 'system requirements', 'gaming hardware'],
    path: '/tools/can-you-run-it'
  },
  {
    id: 'bottleneck-calculator',
    slug: 'bottleneck-calculator',
    name: 'Bottleneck Calculator',
    description: 'Pick your CPU and GPU to see which one limits your frame rate at 1080p, 1440p and 4K, the frame rate to expect in demanding games, and which upgrade would help. Built on review benchmarks.',
    shortDescription: 'See whether your CPU or GPU limits your frame rate',
    icon: 'Gauge',
    category: 'gaming',
    features: [
      '153 processors and 121 graphics cards',
      'Bottleneck percentage at 1080p, 1440p and 4K',
      'Expected frame rate in demanding games',
      'Upgrade suggestions for the limiting part',
      'The data source behind every result'
    ],
    benefits: [
      'Know which part to upgrade first',
      'Avoid paying for a card your processor cannot feed',
      'No signup needed'
    ],
    faqs: [],
    keywords: ['bottleneck calculator', 'CPU GPU bottleneck', 'PC bottleneck', 'frame rate estimate'],
    path: '/tools/bottleneck-calculator'
  },
  {
    id: 'fps-calculator',
    slug: 'fps-calculator',
    name: 'FPS Calculator',
    description: 'Pick your CPU and GPU to see how many frames per second your PC should get at 1080p, 1440p and 4K, whether it can keep up with your monitor, and how much a new graphics card or processor would add. Built on review benchmarks.',
    shortDescription: 'See how many FPS your PC will get in games',
    icon: 'Activity',
    category: 'gaming',
    features: [
      'Frame rate at 1080p, 1440p and 4K',
      'Checks your PC against a 60, 144, 165 or 240 Hz monitor',
      'Before and after comparison for a new card or processor',
      'FPS table for current graphics cards',
      'The data source behind every result'
    ],
    benefits: [
      'Know what to expect before you buy a part',
      'Pick the resolution your PC can really handle',
      'No signup needed'
    ],
    faqs: [],
    keywords: ['fps calculator', 'pc fps calculator', 'game fps calculator', 'how many fps will i get'],
    path: '/tools/fps-calculator'
  },
  {
    id: 'ai-prompt-library',
    slug: 'ai-prompt-library',
    name: 'AI Prompt Library',
    description: 'Free library of ready to use AI prompts for ChatGPT, Claude, Gemini and Midjourney. Fill in the blanks, then copy the prompt or open it in ChatGPT or Claude.',
    shortDescription: 'Ready prompts with a fill in the blanks builder',
    icon: 'Library',
    category: 'ai',
    features: [
      '64 prompts in 8 categories',
      'Fill in the blanks prompt builder',
      'Open in ChatGPT or Claude',
      'Chat and image prompts',
      'Save prompts in your browser',
      'Copy or share a link to any prompt'
    ],
    benefits: [
      'Get a better first answer from AI',
      'Learn how strong prompts are built',
      'Save time writing prompts',
      'Keep your favourite prompts in one place'
    ],
    faqs: [
      { question: "What is the AI Prompt Library?", answer: "A free collection of ready to use prompts for ChatGPT, Claude, Gemini and image tools, with a builder that turns each blank into a field you fill in." },
      { question: "Can I save prompts?", answer: "Yes. Bookmark any prompt to keep it in your Saved list. It is stored in your browser, and you can copy a link to share any prompt." }
    ],
    keywords: ['AI prompts', 'prompt library', 'ChatGPT prompts', 'Midjourney prompts', 'prompt engineering'],
    path: '/tools/ai-prompt-library'
  },
  {
    id: 'ai-email-assistant',
    slug: 'ai-email-assistant',
    name: 'AI Email Assistant',
    description: 'Write clear work emails from 18 hand written templates in three tones, check any draft for common mistakes, and open ready prompts in ChatGPT or Claude to reply or rewrite.',
    shortDescription: 'Email templates, a draft checker and AI prompts',
    icon: 'Send',
    category: 'ai',
    features: [
      '18 email templates in three tones',
      'Blanks you fill in right inside the email',
      'Draft checker with problems marked in the text',
      'Open as a draft in Gmail, Outlook or your mail app',
      'Ready prompts for ChatGPT and Claude to reply or rewrite',
      'Runs in your browser, no signup'
    ],
    benefits: [
      'Start from a clear structure',
      'Pick the right tone for the person',
      'Catch common mistakes before you send',
      'Hand harder emails to AI with a careful prompt'
    ],
    faqs: [
      { question: "What can it do?", answer: "Write an email from 18 templates in three tones, check a draft you paste for common mistakes, and build a prompt to reply or rewrite in ChatGPT or Claude." },
      { question: "Is my email private?", answer: "Templates and the draft checker run in your browser and nothing is sent to us. If you choose to open a prompt in ChatGPT or Claude, your text goes to that service." }
    ],
    keywords: ['email assistant', 'AI email writer', 'professional email', 'email drafter', 'email tone'],
    path: '/tools/ai-email-assistant'
  }
];

export function getToolBySlug(slug: string): Tool | undefined {
  return tools.find(tool => tool.slug === slug);
}

export function getToolsByCategory(category: Tool['category']): Tool[] {
  return tools.filter(tool => tool.category === category);
}

export function getAllToolSlugs(): string[] {
  return tools.map(tool => tool.slug);
}
