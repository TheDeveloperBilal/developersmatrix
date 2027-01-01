"use client";

import { useMemo } from "react";
import { matchHardware } from "@/lib/hardware/catalogue";
import type { HomeGame } from "@/lib/home-games";
import { memoryLabel } from "./part-editor";
import { PART_LABEL, listAnd, shortPart, type PartKey } from "./part-names";
import { verdictFor, type MyPc, type Verdict } from "./verdict";
import styles from "./home.module.css";

type Checked = { game: HomeGame; verdict: Verdict; low: PartKey[] };
type Upgrade = { part: PartKey; title: string; names: string; action: string; next: string | number | null };

const PARTS: PartKey[] = ["gpu", "cpu", "ram"];

/** The smallest change to one part that lets every game in the group pass. */
function upgradeFor(part: PartKey, group: Checked[]): Upgrade {
  const names = `${listAnd(group.map((x) => x.game.short))} would pass.`;
  if (part === "ram") {
    const gb = Math.max(...group.map((x) => parseInt(x.verdict.check.distance.ram.need, 10)));
    return { part, title: `With ${gb} GB of memory`, names, action: `Try this PC with ${gb} GB`, next: gb };
  }
  const label = PART_LABEL[part].toLowerCase();
  const needed = group.flatMap((x) => matchHardware(x.verdict.check.distance[part].need ?? "", part) ?? []);
  // Some publishers describe the minimum in words, so there is no model to suggest.
  if (needed.length < group.length) {
    return { part, title: `With a faster ${label}`, names, action: `Change the ${label}`, next: null };
  }
  const best = needed.reduce((a, b) => (b.score > a.score ? b : a));
  return { part, title: `With a ${label} like the ${shortPart(best.name)}`, names, action: `Try this PC with the ${shortPart(best.name)}`, next: best.name };
}

/** "low", "high", or the reason a passing PC still needs a look. */
const noteFor = (v: Verdict) => (v.word === "Yes" ? v.label.replace(" settings", "").toLowerCase() : v.label.toLowerCase().replace("windows", "Windows"));

/** What games can my PC run: three bands, from what runs now to what is out of reach. */
export default function GameBands({
  games,
  pc,
  who,
  onUndo,
  onChoose,
  onTry,
  onChange,
}: {
  games: HomeGame[];
  pc: MyPc;
  /** "your PC", or "the example PC with 16 GB of memory". */
  who: string;
  onUndo: (() => void) | null;
  onChoose: (id: string) => void;
  onTry: (part: PartKey, next: string | number) => void;
  onChange: (part: PartKey) => void;
}) {
  const { runs, near, far, upgrades, total } = useMemo(() => {
    const checked: Checked[] = games
      .filter((g) => g.published)
      .map((game) => {
        const verdict = verdictFor(pc, game);
        return { game, verdict, low: PARTS.filter((p) => verdict.check.performance[p] === "fail") };
      });
    const near = checked.filter((x) => x.low.length === 1);
    return {
      total: checked.length,
      runs: checked.filter((x) => x.verdict.runs),
      near,
      far: checked.filter((x) => x.low.length > 1),
      upgrades: (["ram", "gpu", "cpu"] as const).flatMap((p) => {
        const group = near.filter((x) => x.low[0] === p);
        return group.length ? [upgradeFor(p, group)] : [];
      }),
    };
  }, [games, pc]);

  return (
    <section id="games" aria-labelledby="games-title" className={styles.games}>
      <div className={`${styles.inner} ${styles.gamesIntro}`}>
        <h2 id="games-title" className={styles.h2big}>
          What games can my PC run?
        </h2>
        <p>
          We checked {total} games against {who}{onUndo ? "" : `: ${shortPart(pc.gpu.name)}, ${shortPart(pc.cpu.name)} and ${memoryLabel(pc.ram)} of memory`}. The small word is the
          settings to expect. Pick any name to see it on the chart above.
        </p>
        {onUndo && (
          <button type="button" onClick={onUndo} className={styles.linkButton}>
            Undo and go back to the old parts
          </button>
        )}
      </div>

      <div className={styles.bandRuns}>
        <div className={`${styles.inner} ${styles.two}`}>
          <h3 className={styles.count}>
            <span className={styles.countBig}>{runs.length}</span> {runs.length === 1 ? "runs on this PC" : "run on this PC"}
          </h3>
          <ul className={styles.runList}>
            {runs.map(({ game, verdict }) => (
              <li key={game.id}>
                <button type="button" onClick={() => onChoose(game.id)}>
                  {game.short} <span>{noteFor(verdict)}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {near.length > 0 && (
        <div className={styles.bandNear}>
          <div className={`${styles.inner} ${styles.two}`}>
            <h3 className={styles.count}>
              <span className={styles.countMid}>{near.length}</span> {near.length === 1 ? "is one part away" : "are one part away"}
            </h3>
            <ul className={styles.upgrades}>
              {upgrades.map((u) => (
                <li key={u.part}>
                  <p className={styles.upgradeTitle}>{u.title}</p>
                  <p>{u.names}</p>
                  <button type="button" onClick={() => (u.next === null ? onChange(u.part) : onTry(u.part, u.next))} className={styles.linkButton}>
                    {u.action}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {far.length > 0 && (
        <div className={styles.bandFar}>
          <div className={`${styles.inner} ${styles.two}`}>
            <h3 className={styles.count}>
              <span className={styles.countMid}>{far.length}</span> {far.length === 1 ? "needs more than one part" : "need more than one part"}
            </h3>
            <ul className={styles.farList}>
              {far.map(({ game }) => (
                <li key={game.id}>
                  <button type="button" onClick={() => onChoose(game.id)}>
                    {game.short}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </section>
  );
}
