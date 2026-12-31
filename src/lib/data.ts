import {
  AppWindow,
  Briefcase,
  Bot,
  Globe,
  PiggyBank,
  ListChecks,
  GraduationCap,
  type LucideIcon,
} from "lucide-react";
import { TOOL_ICONS } from "@/lib/tool-icons";

export type Tool = {
  name: string;
  href: string;
  description: string;
  icon: LucideIcon;
  badge?: "POPULAR" | "NEW";
};

// PC game tools first, because games are what the site is about. A new game
// page joins this list.
export const featuredTools: Tool[] = [
  {
    name: "Can You Run It",
    href: "/tools/can-you-run-it",
    description:
      "Check your PC against the specs each publisher lists, and see which graphics cards pass.",
    icon: TOOL_ICONS["can-you-run-it"],
    badge: "POPULAR",
  },
  {
    name: "FPS Calculator",
    href: "/tools/fps-calculator",
    description:
      "See how many frames per second your processor and graphics card should get at 1080p, 1440p and 4K.",
    icon: TOOL_ICONS["fps-calculator"],
  },
  {
    name: "Bottleneck Calculator",
    href: "/tools/bottleneck-calculator",
    description:
      "Find out whether your processor or your graphics card is holding the other one back.",
    icon: TOOL_ICONS["bottleneck-calculator"],
  },
  {
    name: "2027 Windows 11 Games",
    href: "/windows-11-games",
    description:
      "See which new PC games need Windows 11 and what else could stop your PC.",
    icon: AppWindow,
    badge: "NEW",
  },
  {
    name: "Website Audit",
    href: "/tools/website-audit",
    description:
      "Run a full health check on any website. SEO, speed, security, mobile UX and content quality scored in seconds.",
    icon: TOOL_ICONS["website-audit"],
  },
];

export const moreTools: Tool[] = [
  {
    name: "AI Crawler Checker",
    href: "/tools/ai-crawler-checker",
    description: "See which AI bots your site allows.",
    icon: TOOL_ICONS["ai-crawler-checker"],
  },
  {
    name: "AI Content Detector",
    href: "/tools/ai-content-detector",
    description: "Check if text reads as human or machine written.",
    icon: TOOL_ICONS["ai-content-detector"],
  },
  {
    name: "AI Resume Builder",
    href: "/tools/ai-resume-builder",
    description: "A resume with a check on every line.",
    icon: TOOL_ICONS["ai-resume-builder"],
  },
  {
    name: "Interview Simulator",
    href: "/tools/ai-interview-simulator",
    description: "Practice questions with instant feedback.",
    icon: TOOL_ICONS["ai-interview-simulator"],
  },
  {
    name: "Cover Letter Generator",
    href: "/tools/ai-cover-letter-generator",
    description: "Matched to the exact job posting.",
    icon: TOOL_ICONS["ai-cover-letter-generator"],
  },
  {
    name: "Salary Estimator",
    href: "/tools/salary-estimator",
    description: "Official pay ranges by job and location.",
    icon: TOOL_ICONS["salary-estimator"],
  },
  {
    name: "AI Prompt Library",
    href: "/tools/ai-prompt-library",
    description: "64 ready to use AI prompts.",
    icon: TOOL_ICONS["ai-prompt-library"],
  },
  {
    name: "AI Email Assistant",
    href: "/tools/ai-email-assistant",
    description: "Email templates and a draft checker.",
    icon: TOOL_ICONS["ai-email-assistant"],
  },
  {
    name: "Budget Planner",
    href: "/tools/budget-planner",
    description: "Monthly budget with savings goals.",
    icon: TOOL_ICONS["budget-planner"],
  },
  {
    name: "Habit Tracker",
    href: "/tools/habit-tracker",
    description: "Daily habits with real streaks.",
    icon: TOOL_ICONS["habit-tracker"],
  },
  {
    name: "Productivity Planner",
    href: "/tools/productivity-planner",
    description: "Turn tasks into a timed day plan.",
    icon: TOOL_ICONS["productivity-planner"],
  },
  {
    name: "Startup Idea Generator",
    href: "/tools/startup-idea-generator",
    description: "Business ideas matched to your skills.",
    icon: TOOL_ICONS["startup-idea-generator"],
  },
];

export type Category = {
  name: string;
  href: string;
  description: string;
  count: string;
  icon: LucideIcon;
};

export const categories: Category[] = [
  {
    name: "Career",
    href: "/tools#career",
    description: "Resumes, cover letters, interview practice and salary data",
    count: "4 tools",
    icon: Briefcase,
  },
  {
    name: "AI and Writing",
    href: "/tools#ai",
    description: "Ready prompts and email writing help",
    count: "2 tools",
    icon: Bot,
  },
  {
    name: "SEO and Web",
    href: "/tools#seo",
    description: "Website audits, AI crawler access and AI content detection",
    count: "3 tools",
    icon: Globe,
  },
  {
    name: "Productivity",
    href: "/tools#productivity",
    description: "Habit tracking, day planning and business ideas",
    count: "3 tools",
    icon: ListChecks,
  },
  {
    name: "Finance and Gaming",
    href: "/tools#finance",
    description: "Budget planning, PC game requirements, bottleneck and FPS checks",
    count: "4 tools",
    icon: PiggyBank,
  },
  {
    name: "Learning",
    href: "/learn",
    description: "Short lessons on core developer topics",
    count: "7 lessons",
    icon: GraduationCap,
  },
];

export const tickerItems = [
  { tag: "TOOL", label: "Website Audit", href: "/tools/website-audit" },
  { tag: "TREND", label: "AI Agents for 2027", href: "/trends" },
  { tag: "TOOL", label: "Resume Builder", href: "/tools/ai-resume-builder" },
  { tag: "GUIDE", label: "Technical Interview Prep", href: "/blog/technical-interview-prep-2026" },
  { tag: "TOOL", label: "Interview Simulator", href: "/tools/ai-interview-simulator" },
  { tag: "TREND", label: "GTA 6 · Out now", href: "/gta-6" },
  { tag: "TOOL", label: "Budget Planner", href: "/tools/budget-planner" },
  { tag: "GUIDE", label: "Cover Letters That Convert", href: "/blog/how-to-write-cover-letter-2026" },
  { tag: "TOOL", label: "AI Content Detector", href: "/tools/ai-content-detector" },
  { tag: "LEARN", label: "System Design Basics", href: "/learn" },
];
