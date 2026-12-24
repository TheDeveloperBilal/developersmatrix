import { ChevronDown } from 'lucide-react';

export type ToolFaqItem = { question: string; answer: string };

/** Plain question list for tool pages. The same items feed the FAQ markup. */
export function ToolFaq({ items }: { items: ToolFaqItem[] }) {
  return (
    <div className="divide-y divide-slate-900/10 border-y border-slate-900/10 dark:divide-white/10 dark:border-white/10">
      {items.map((faq) => (
        <details key={faq.question} className="group">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-4 py-4 text-base font-semibold text-slate-900 dark:text-white [&::-webkit-details-marker]:hidden">
            {faq.question}
            <ChevronDown aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-slate-500 transition-transform group-open:rotate-180 dark:text-slate-400" />
          </summary>
          <p className="max-w-3xl pb-5 leading-relaxed text-slate-600 dark:text-slate-300">{faq.answer}</p>
        </details>
      ))}
    </div>
  );
}
