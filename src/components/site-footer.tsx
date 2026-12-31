import Link from "next/link";
import Image from "next/image";
import { TOOLS_LABEL } from "@/lib/home-data";
import { Facebook, Instagram, Linkedin } from "lucide-react";

function PinterestIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="9.2" />
      <path d="M9.2 20.2c.7-2.4 1.6-6.2 1.6-6.2" strokeLinecap="round" />
      <path d="M10.8 14s.5 1 1.9 1c2.3 0 3.6-2.1 3.6-4.3 0-2.2-1.7-3.9-4.1-3.9a4.4 4.4 0 0 0-4.6 4.4c0 .9.3 1.7 1 2.2" strokeLinecap="round" />
    </svg>
  );
}

// Every tool is listed here because the header menu only loads its links once
// someone opens it, so this is where search engines find them on each page.
const columns = [
  {
    title: "PC games",
    links: [
      { name: "Can You Run It?", href: "/tools/can-you-run-it" },
      { name: "FPS Calculator", href: "/tools/fps-calculator" },
      { name: "Bottleneck Calculator", href: "/tools/bottleneck-calculator" },
      { name: "2027 Windows 11 Games", href: "/windows-11-games" },
      { name: "GTA 6 hub", href: "/gta-6" },
    ],
  },
  {
    title: "Websites",
    links: [
      { name: "Free Website Audit", href: "/tools/website-audit" },
      { name: "Audit service and prices", href: "/services/website-audit" },
      { name: "AI Crawler Checker", href: "/tools/ai-crawler-checker" },
      { name: "AI Content Detector", href: "/tools/ai-content-detector" },
    ],
  },
  {
    title: "Other tools",
    links: [
      { name: "AI Resume Builder", href: "/tools/ai-resume-builder" },
      { name: "Cover Letter Generator", href: "/tools/ai-cover-letter-generator" },
      { name: "Interview Simulator", href: "/tools/ai-interview-simulator" },
      { name: "Salary Estimator", href: "/tools/salary-estimator" },
      { name: "AI Prompt Library", href: "/tools/ai-prompt-library" },
      { name: "AI Email Assistant", href: "/tools/ai-email-assistant" },
      { name: "Budget Planner", href: "/tools/budget-planner" },
      { name: "Habit Tracker", href: "/tools/habit-tracker" },
      { name: "Productivity Planner", href: "/tools/productivity-planner" },
      { name: "Startup Idea Generator", href: "/tools/startup-idea-generator" },
      { name: `All ${TOOLS_LABEL} tools`, href: "/tools" },
    ],
  },
  {
    title: "Company",
    links: [
      { name: "About", href: "/about" },
      { name: "Blog", href: "/blog" },
      { name: "Trend Radar", href: "/trends" },
      { name: "Editorial Policy", href: "/editorial-policy" },
      { name: "How We Test Tools", href: "/how-we-test-tools" },
      { name: "Connect", href: "/connect" },
      { name: "Contact", href: "/contact" },
      { name: "Privacy Policy", href: "/privacy" },
      { name: "Terms of Service", href: "/terms" },
      { name: "Cookie Policy", href: "/cookies" },
    ],
  },
];

const socials = [
  { name: "LinkedIn", href: "https://linkedin.com/company/developersmatrix", icon: Linkedin },
  { name: "Facebook", href: "https://www.facebook.com/developersmatrix/", icon: Facebook },
  { name: "Instagram", href: "https://www.instagram.com/developermatrix/", icon: Instagram },
  { name: "Pinterest", href: "https://www.pinterest.com/developersmatrix/", icon: PinterestIcon },
];

export default function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-ink-950">
      {/* Background decoration matching Explore by goal */}
      <div
        aria-hidden="true"
        className="dot-grid absolute inset-0 opacity-[0.12] [background-image:radial-gradient(circle,rgba(255,255,255,0.6)_1px,transparent_1px)]"
      />
      <div aria-hidden="true" className="absolute -left-56 -top-16 h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(closest-side,rgba(124,58,237,0.25),transparent)]" />
      <div aria-hidden="true" className="absolute -right-56 -bottom-16 h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(closest-side,rgba(91,33,182,0.3),transparent)]" />

      <div className="shell relative py-14 lg:py-16">
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1fr] lg:gap-x-10">
          <div className="col-span-2 lg:col-span-1">
            <Link href="/" className="flex items-center gap-2.5" aria-label="Developers Matrix home">
              <Image
                src="/logo.webp"
                alt="Developers Matrix"
                width={160}
                height={36}
                className="h-8 w-auto brightness-0 invert"
                priority
              />
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/55">
              Check if a game will run on your PC, with specs taken from the publisher. We audit
              websites too, and keep a set of free tools that need no account.
            </p>
            <p className="mt-4 text-sm text-white/55">
              Email{" "}
              <a href="mailto:info@developersmatrix.com" className="font-medium text-white/80 underline decoration-white/25 underline-offset-4 transition-colors hover:text-white">
                info@developersmatrix.com
              </a>
            </p>
            <div className="mt-6 flex gap-2.5">
              {socials.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.name}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-white/60 transition-all hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/10 hover:text-white"
                >
                  <s.icon className="h-4 w-4" strokeWidth={1.8} />
                </a>
              ))}
            </div>
          </div>

          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <p className="font-sora text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-white/40">
                {col.title}
              </p>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.name}>
                    <Link prefetch={false}
                      href={link.href}
                      className="text-sm text-white/60 transition-colors hover:text-white"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
          <p className="text-xs text-white/40">
            {`© ${new Date().getFullYear()} Developers Matrix. All rights reserved.`}
          </p>
          <p className="text-xs text-white/40">Made for the global community</p>
        </div>
      </div>
    </footer>
  );
}
