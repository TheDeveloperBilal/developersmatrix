"use client";

import { useId, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { auditLink, looksLikeSite } from "@/lib/audit-link";
import styles from "./home.module.css";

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
      <div className={styles.auditRow}>
        <label className={styles.auditField}>
          Your website address
          <input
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
          />
        </label>
        <button type="submit" className={styles.button}>
          Run the free audit
        </button>
      </div>
      <p id={`${id}-help`} aria-live="polite" className={error ? `${styles.auditHelp} ${styles.auditError}` : styles.auditHelp}>
        {error ? "Type an address like yourbusiness.com" : "Takes about a minute. No signup."}
      </p>
    </form>
  );
}
