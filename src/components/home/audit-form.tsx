"use client";

import { useId, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { auditLink, looksLikeSite } from "@/lib/audit-link";

/** Opens the free audit with the address filled in and the scan started. */
export default function AuditForm() {
  const id = useId();
  const router = useRouter();
  const [site, setSite] = useState("");
  const [error, setError] = useState(false);

  const start = (e: FormEvent) => {
    e.preventDefault();
    if (!looksLikeSite(site)) {
      setError(true);
      return;
    }
    router.push(auditLink(site));
  };

  return (
    <form onSubmit={start} action="/tools/website-audit" noValidate>
      <label htmlFor={id} className="text-sm font-semibold text-slate-900">
        Your website address
      </label>
      <div className="mt-2 flex flex-col gap-2 sm:flex-row">
        <input
          id={id}
          type="text"
          inputMode="url"
          autoComplete="url"
          spellCheck={false}
          value={site}
          onChange={(e) => {
            setSite(e.target.value);
            if (error) setError(false);
          }}
          placeholder="yourbusiness.com"
          aria-invalid={error}
          aria-describedby={`${id}-help`}
          className={`h-12 w-full min-w-0 rounded-xl border bg-white px-4 text-base text-slate-900 outline-none transition placeholder:text-slate-500 focus:ring-4 focus:ring-slate-900/5 ${
            error ? "border-rose-500" : "border-slate-900/15 focus:border-slate-900/40"
          }`}
        />
        <button
          type="submit"
          className="h-12 shrink-0 rounded-xl bg-slate-900 px-6 text-sm font-semibold text-white transition-colors hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-slate-900/15"
        >
          Run the free audit
        </button>
      </div>
      <p id={`${id}-help`} aria-live="polite" className={`mt-2 text-sm ${error ? "text-rose-700" : "text-slate-600"}`}>
        {error ? "Type an address like yourbusiness.com" : "Takes about a minute. No signup."}
      </p>
    </form>
  );
}
