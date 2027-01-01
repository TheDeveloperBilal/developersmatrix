import { Fragment } from "react";
import type { HomeGame } from "@/lib/home-games";
import type { Verdict } from "./verdict";
import { PART_LABEL, namedParts, shortPart, type PartKey } from "./part-names";
import styles from "./home.module.css";

/*
 * The chart at the top of the homepage. The white line across the page is the
 * publisher's minimum. Each part stands on the floor below it, as tall as it is
 * fast, and whatever is missing up to the line is filled in red. The drawings
 * are ours: we have no licence for game or hardware pictures.
 */

const KEYS: PartKey[] = ["gpu", "cpu", "ram"];

// The tallest a part is drawn, in multiples of the line, so a fast PC still fits.
const TALLEST = 1.84;
const SHORTEST = 0.14;

/** How far the tallest part stands over the line, in multiples of the line's height. */
export function riseOver(verdict: Verdict | null): number {
  if (!verdict) return 0;
  const { gpu, cpu, ram } = verdict.check.distance;
  return Number((Math.min(Math.max(gpu.ratio, cpu.ratio, ram.ratio, 1), TALLEST) - 1).toFixed(3));
}

/** What a part's height means, in words. */
function markFor(ratio: number, named: boolean): string {
  if (!named) return ratio >= 1 ? "Enough" : "Too low";
  if (ratio >= 10) return `${Math.round(ratio)} times`;
  if (ratio >= 1.05) return `${Math.round(ratio * 10) / 10} times`;
  if (ratio >= 1) return "Just enough";
  return `${Math.min(99, Math.round(ratio * 100))}% of it`;
}

function Drawing({ part }: { part: PartKey }) {
  return (
    <svg viewBox="0 0 100 420" className={styles.drawing} aria-hidden="true">
      {part === "gpu" && (
        <>
          <defs>
            <pattern id="dm-fan" width="100" height="84" y="6" patternUnits="userSpaceOnUse">
              <rect x="6" width="88" height="84" className={styles.metal} />
              <circle cx="50" cy="46" r="37" className={styles.hole} />
              <circle cx="50" cy="46" r="9" className={styles.hub} />
              <path
                d="M60 46Q73 46 74.1 68.5M56.2 53.8Q64.3 64 47.5 78.9M47.8 55.7Q44.9 68.4 22.7 64.5M41 50.3Q29.3 56 18.5 36.2M41 41.7Q29.3 36 38 15.3M47.8 36.3Q44.9 23.6 66.6 17.5M56.2 38.2Q64.3 28 82.6 41.1"
                className={styles.blades}
              />
            </pattern>
          </defs>
          <rect width="100" height="414" y="6" fill="url(#dm-fan)" />
        </>
      )}
      {part === "cpu" && (
        <>
          <defs>
            <pattern id="dm-fins" width="100" height="10" y="24" patternUnits="userSpaceOnUse">
              <rect x="6" width="88" height="5.5" className={styles.metal} />
              <path d="M26 0v10M42 0v10M58 0v10M74 0v10" className={styles.pipes} strokeWidth="3.4" />
            </pattern>
          </defs>
          <rect x="6" y="6" width="88" height="13" className={styles.metal} />
          <path d="M26 9v7M42 9v7M58 9v7M74 9v7" className={styles.pipes} strokeWidth="6" strokeLinecap="round" />
          <rect width="100" height="396" y="24" fill="url(#dm-fins)" />
        </>
      )}
      {part === "ram" && (
        <>
          <defs>
            <pattern id="dm-chips" width="100" height="42" y="10" patternUnits="userSpaceOnUse">
              <rect x="16" width="52" height="33" className={styles.metal} />
              <circle cx="23" cy="7" r="2.2" className={styles.hole} />
              <path d="M88 2h12M88 8h12M88 14h12M88 20h12M88 26h12M88 32h12M88 38h12" className={styles.pipes} strokeWidth="3.6" />
            </pattern>
          </defs>
          <rect width="100" height="410" y="10" fill="url(#dm-chips)" />
        </>
      )}
    </svg>
  );
}

export default function PartBars({ game, verdict }: { game: HomeGame; verdict: Verdict | null }) {
  const distance = verdict?.check.distance;
  return (
    <div className={styles.bars}>
      {KEYS.map((key) => {
        const part = distance?.[key];
        const ratio = part?.ratio ?? 0;
        const passes = ratio >= 1;
        // With no published minimum the parts only peek over the floor.
        const height = part ? Math.max(SHORTEST, Math.min(ratio, TALLEST)) : 0.1;
        const text = key === "gpu" ? game.minimumRequirements.graphics : game.minimumRequirements.processor;
        const all = !part?.need ? "an entry level part" : key === "ram" ? part.need : namedParts(text, key);
        const lowest = part?.need ? shortPart(part.need) : "entry level";
        return (
          <div key={key} className={styles.column} style={{ "--r": height.toFixed(3) } as React.CSSProperties}>
            {part && !passes && <div className={styles.missing} aria-hidden="true" />}
            <div className={styles.part}>
              <Drawing part={key} />
            </div>
            {part && (
              <Fragment>
                <p className={passes ? styles.markOver : styles.markUnder}>
                  <span className="sr-only">{PART_LABEL[key]}: </span>
                  {markFor(ratio, part.need !== null)}
                </p>
                <p className={styles.ask}>
                  <span className={styles.askTag}>
                    needs
                    <strong className={styles.wideOnly}>{all}</strong>
                    <strong className={styles.narrowOnly}>{lowest}</strong>
                  </span>
                </p>
              </Fragment>
            )}
          </div>
        );
      })}
    </div>
  );
}
