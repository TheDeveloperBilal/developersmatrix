"use client";

import { useState } from "react";
import Link from "next/link";
import type { HomeGame } from "@/lib/home-games";
import styles from "./home.module.css";

// Rows shown before "Show all". The rest are in the HTML, only hidden.
const FIRST = 8;

/** "Steam", or the publisher's own name for its support page. */
const sourceName = (source: NonNullable<HomeGame["source"]>) =>
  /store\.steampowered\.com/i.test(source.url) ? "Steam" : source.label.split(":")[0];

/** The least each publisher asks for, with the page it came from. */
export default function SpecTable({ games }: { games: HomeGame[] }) {
  const [open, setOpen] = useState(false);
  return (
    <section aria-labelledby="specs-title" className={`${styles.inner} ${styles.section}`}>
      <h2 id="specs-title" className={styles.h2small}>
        What each publisher asks for
      </h2>
      <div aria-hidden="true" className={`${styles.row} ${styles.rowHead}`}>
        <span>Game</span>
        <span>Graphics card, minimum</span>
        <span>Memory</span>
        <span>Space</span>
        <span>Windows</span>
        <span>Source</span>
      </div>
      <ul>
        {games.map((g, i) => (
          <li key={g.id} className={styles.row} hidden={!open && i >= FIRST}>
            <Link href={`/tools/can-you-run-it/${g.id}`} className={styles.rowName}>
              {g.name}
            </Link>
            {g.published ? (
              <>
                <span>{g.brief.graphics}</span>
                <span>{g.brief.memory}</span>
                <span>{g.brief.space === "Not listed" ? "Size not listed" : g.brief.space}</span>
                <span>{g.brief.windows === "Not listed" ? "Windows not listed" : g.brief.windows}</span>
                <span>
                  {g.source && (
                    <a href={g.source.url} target="_blank" rel="noopener noreferrer" className={styles.link}>
                      {sourceName(g.source)}
                      <span className="sr-only"> page for {g.name}</span>
                    </a>
                  )}
                </span>
              </>
            ) : (
              <span className={styles.rowWide}>No PC version announced and no PC specs published</span>
            )}
          </li>
        ))}
      </ul>
      <button type="button" aria-expanded={open} onClick={() => setOpen((o) => !o)} className={`${styles.button} ${styles.tableButton}`}>
        {open ? "Show fewer games" : `Show all ${games.length} games`}
      </button>
    </section>
  );
}
