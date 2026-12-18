'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { TOOL_ABOUT, TOOL_FACTS_CHECKED } from '@/data/tool-about';

// Rendered by the /tools layout under every tool page. The pathname is known
// during server rendering, so the box is in the HTML that search engines read.
export default function ToolAboutBox() {
  const pathname = usePathname();
  const about = pathname ? TOOL_ABOUT[pathname.replace(/\/$/, '')] : undefined;
  if (!about) return null;

  const rows: [string, React.ReactNode][] = [
    ['Who it is for', about.who],
    ['What you enter', about.inputs],
    ['What you get', about.outputs],
    ['How it works', about.how],
    ...(about.data ? ([['Data', about.data]] as [string, React.ReactNode][]) : []),
    ['Where it runs', about.runs],
    ['What it cannot do', about.limits],
  ];

  return (
    <aside aria-labelledby="tool-about-title" className="mx-auto max-w-5xl px-4 pb-14 sm:px-6 lg:px-8">
      <div className="rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-900/60 sm:p-7">
        <h2 id="tool-about-title" className="text-lg font-bold text-gray-900 dark:text-white">
          About this tool
        </h2>
        <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
          {about.name} is built and maintained by{' '}
          <Link href="/about" rel="author" className="font-medium text-purple-700 underline underline-offset-2 dark:text-purple-300">
            Syed Bilal Shah
          </Link>
          . Facts in this box checked {TOOL_FACTS_CHECKED}.
        </p>
        <dl className="mt-5 grid gap-4 sm:grid-cols-2">
          {rows.map(([label, value]) => (
            <div key={label}>
              <dt className="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">{label}</dt>
              <dd className="mt-1 text-sm leading-relaxed text-gray-700 dark:text-gray-300">{value}</dd>
            </div>
          ))}
        </dl>
        {about.sources && about.sources.length > 0 && (
          <p className="mt-5 text-sm text-gray-600 dark:text-gray-400">
            Sources:{' '}
            {about.sources.map((s, i) => (
              <span key={s.url}>
                {i > 0 && '; '}
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
                  {s.label}
                </a>
              </span>
            ))}
          </p>
        )}
        <p className="mt-5 text-sm text-gray-600 dark:text-gray-400">
          Read{' '}
          <Link href="/how-we-test-tools" className="font-medium text-purple-700 underline underline-offset-2 dark:text-purple-300">
            how we test our tools
          </Link>{' '}
          and our{' '}
          <Link href="/editorial-policy" className="font-medium text-purple-700 underline underline-offset-2 dark:text-purple-300">
            editorial policy
          </Link>
          . Found a mistake? Email{' '}
          <a href="mailto:info@developersmatrix.com" className="underline underline-offset-2">
            info@developersmatrix.com
          </a>
          .
        </p>
      </div>
    </aside>
  );
}
