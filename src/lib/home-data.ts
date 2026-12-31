import type { LucideIcon } from "lucide-react";
import { TOOL_ICONS } from "@/lib/tool-icons";

export type ExplorerTool = {
  name: string;
  href: string;
  description: string;
  category: string;
  icon: LucideIcon;
  badge?: "NEW" | "POPULAR" | "TRENDING" | "UPDATED" | "HOT";
};

// Only tools that exist. The site counts its tools from this list.
export const explorerTools: ExplorerTool[] = [
  {
    name: "Website Audit",
    href: "/tools/website-audit",
    description: "Over 70 named checks across SEO, speed, security, mobile and more, with a prioritized fix list.",
    category: "SEO",
    icon: TOOL_ICONS["website-audit"],
  },
  {
    name: "AI Content Detector",
    href: "/tools/ai-content-detector",
    description: "Check whether text reads as human or machine written, with a full breakdown.",
    category: "AI Tools",
    icon: TOOL_ICONS["ai-content-detector"],
  },
  {
    name: "AI Resume Builder",
    href: "/tools/ai-resume-builder",
    description: "ATS friendly resume on a live page, with a check on every bullet. No signup.",
    category: "Career",
    icon: TOOL_ICONS["ai-resume-builder"],
    badge: "UPDATED",
  },
  {
    name: "Interview Simulator",
    href: "/tools/ai-interview-simulator",
    description: "Behavioral, technical and system design questions with instant feedback on your answer.",
    category: "Career",
    icon: TOOL_ICONS["ai-interview-simulator"],
    badge: "UPDATED",
  },
  {
    name: "Cover Letter Generator",
    href: "/tools/ai-cover-letter-generator",
    description: "A letter built around the job posting and your own experience, with a length check.",
    category: "Career",
    icon: TOOL_ICONS["ai-cover-letter-generator"],
    badge: "UPDATED",
  },
  {
    name: "AI Prompt Library",
    href: "/tools/ai-prompt-library",
    description: "64 ready prompts for coding, writing, marketing and careers, with a fill in the blanks builder.",
    category: "AI Tools",
    icon: TOOL_ICONS["ai-prompt-library"],
    badge: "UPDATED",
  },
  {
    name: "AI Email Assistant",
    href: "/tools/ai-email-assistant",
    description: "Email templates in three tones, a draft checker and AI prompts.",
    category: "Business",
    icon: TOOL_ICONS["ai-email-assistant"],
    badge: "UPDATED",
  },
  {
    name: "Budget Planner",
    href: "/tools/budget-planner",
    description: "A monthly statement of money in and out, with a 50/30/20 check and a savings goal.",
    category: "Productivity",
    icon: TOOL_ICONS["budget-planner"],
    badge: "UPDATED",
  },
  {
    name: "Habit Tracker",
    href: "/tools/habit-tracker",
    description: "Daily habits with streaks from real dates and a 12 week wall.",
    category: "Productivity",
    icon: TOOL_ICONS["habit-tracker"],
    badge: "UPDATED",
  },
  {
    name: "Productivity Planner",
    href: "/tools/productivity-planner",
    description: "Turn today's tasks into an hour by hour plan with a Top 3.",
    category: "Productivity",
    icon: TOOL_ICONS["productivity-planner"],
    badge: "UPDATED",
  },
  {
    name: "Startup Idea Generator",
    href: "/tools/startup-idea-generator",
    description: "Business ideas matched to your skills, with a plan to test them in a week.",
    category: "Business",
    icon: TOOL_ICONS["startup-idea-generator"],
    badge: "UPDATED",
  },
  {
    name: "Salary Estimator",
    href: "/tools/salary-estimator",
    description: "Look up real pay ranges for your role and location.",
    category: "Business",
    icon: TOOL_ICONS["salary-estimator"],
    badge: "UPDATED",
  },
  {
    name: "Can You Run It",
    href: "/tools/can-you-run-it",
    description: "Check your PC against the requirements publishers list for popular games.",
    category: "Gaming",
    icon: TOOL_ICONS["can-you-run-it"],
    badge: "UPDATED",
  },
  {
    name: "Bottleneck Calculator",
    href: "/tools/bottleneck-calculator",
    description: "See whether your CPU or GPU limits your frame rate, built on review benchmarks.",
    category: "Gaming",
    icon: TOOL_ICONS["bottleneck-calculator"],
    badge: "NEW",
  },
  {
    name: "FPS Calculator",
    href: "/tools/fps-calculator",
    description: "See how many frames per second your CPU and GPU should get at 1080p, 1440p and 4K.",
    category: "Gaming",
    icon: TOOL_ICONS["fps-calculator"],
    badge: "NEW",
  },
  {
    name: "AI Crawler Checker",
    href: "/tools/ai-crawler-checker",
    description: "See which AI crawlers your robots.txt lets in, and the line that decides each one.",
    category: "SEO",
    icon: TOOL_ICONS["ai-crawler-checker"],
    badge: "NEW",
  },
];

export const TOOL_COUNT = explorerTools.length;

// How the site describes its tool count. Counted from the list above, so it can never
// claim more tools than the site has.
export const TOOLS_LABEL = String(TOOL_COUNT);
