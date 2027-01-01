"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { track } from "@/lib/analytics";
import { matchHardware, type HardwareItem } from "@/lib/hardware/catalogue";
import { windowsFit, type WindowsVersion } from "@/lib/hardware/check";
import { FPS_GAME_IDS } from "@/lib/hardware/game-ids";
import type { HomeGame } from "@/lib/home-games";
import GameBands from "./game-bands";
import PartBars, { riseOver } from "./part-bars";
import PartEditor, { memoryLabel } from "./part-editor";
import { PART_LABEL, listAnd, shortPart, type PartKey } from "./part-names";
import { verdictFor, type MyPc } from "./verdict";
import styles from "./home.module.css";

/*
 * The homepage checker. The game's minimum is a line across the page and the
 * visitor's parts stand under it, so the page shows how close a PC is and not
 * only whether it passes. The scoring (lib/hardware/check) runs in the browser
 * and is the same scoring the Can You Run It page uses.
 *
 * It opens with an example older PC, clearly labelled, so an answer is on the
 * screen and in the server HTML before the visitor types anything.
 */

const POPULAR = ["gta-5", "battlefield-6", "fortnite", "minecraft", "roblox", "valorant", "gta-6"];

const EXAMPLE = { gpu: "NVIDIA GeForce GTX 1650", cpu: "Intel Core i5-8400", ram: 8, windows: 10 as WindowsVersion };

const PARTS: PartKey[] = ["gpu", "cpu", "ram"];

/** Same rule as slugify in lib/hardware/bottleneck, kept here so the homepage does not load the frame rate table. */
const partSlug = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const sentence = (text: string) => `${text.charAt(0).toUpperCase()}${text.slice(1)}.`;

const TONE = { Yes: styles.yes, No: styles.no, Maybe: styles.nearly, Almost: styles.nearly } as const;

export default function GameChecker({ games }: { games: HomeGame[] }) {
  const [gameId, setGameId] = useState(POPULAR[0]);
  const [gpuName, setGpuName] = useState(EXAMPLE.gpu);
  const [cpuName, setCpuName] = useState(EXAMPLE.cpu);
  const [ram, setRam] = useState(EXAMPLE.ram);
  const [windows, setWindows] = useState<WindowsVersion | null>(EXAMPLE.windows);
  const [space, setSpace] = useState("");
  const [editing, setEditing] = useState<PartKey | null>(null);
  // Parts swapped by a "Try this PC with" button, with what was there before.
  const [before, setBefore] = useState<Partial<Record<PartKey, string | number>>>({});
  // Which parts the visitor has set. The rest still belong to the example PC, and the page says so.
  const [own, setOwn] = useState<PartKey[]>([]);
  const [touched, setTouched] = useState(false);
  const [touchedWindows, setTouchedWindows] = useState(false);
  const top = useRef<HTMLElement>(null);
  const partButtons = useRef<Partial<Record<PartKey, HTMLButtonElement | null>>>({});

  const game = games.find((g) => g.id === gameId) ?? games[0];
  const alphabetical = useMemo(() => games.slice().sort((a, b) => a.name.localeCompare(b.name)), [games]);
  const popular = POPULAR.flatMap((id) => games.find((g) => g.id === id) ?? []);

  const gpu = matchHardware(gpuName, "gpu") as HardwareItem;
  const cpu = matchHardware(cpuName, "cpu") as HardwareItem;
  const freeSpace = space === "" ? null : Number(space);
  const pc = useMemo<MyPc>(() => ({ gpu, cpu, ram, space: freeSpace, windows }), [gpu, cpu, ram, freeSpace, windows]);
  const verdict = useMemo(() => (game.published ? verdictFor(pc, game) : null), [pc, game]);

  // Counts answers a visitor asked for, never the example and never their parts.
  const word = verdict?.word;
  useEffect(() => {
    if (touched && word) track("home_game_check", { game: gameId, answer: word });
  }, [touched, word, gameId]);

  const chooseGame = (id: string) => {
    setGameId(id);
    setTouched(true);
  };
  const chooseFromList = (id: string) => {
    chooseGame(id);
    top.current?.scrollIntoView({ block: "start" });
  };

  const setPart = (key: PartKey, next: string | number) => {
    if (key === "gpu") setGpuName(String(next));
    else if (key === "cpu") setCpuName(String(next));
    else setRam(Number(next));
    setTouched(true);
  };
  const choosePart = (key: PartKey, next: string | number) => {
    setPart(key, next);
    setBefore(({ [key]: _, ...rest }) => rest);
    // Windows 10 belongs to the example. It is not a fact about the visitor's PC.
    if (own.length === 0 && !touchedWindows) setWindows(null);
    if (!own.includes(key)) setOwn([...own, key]);
    closeEditor(key);
  };
  const tryPart = (key: PartKey, next: string | number) => {
    setPart(key, next);
    setBefore({ [key]: key === "gpu" ? gpu.name : key === "cpu" ? cpu.name : ram, ...before });
    document.getElementById("games")?.scrollIntoView({ block: "start" });
  };
  const undoTries = () => {
    PARTS.forEach((key) => {
      const old = before[key];
      if (old !== undefined) setPart(key, old);
    });
    setBefore({});
  };
  const chooseWindows = (v: WindowsVersion) => {
    setWindows(v);
    setTouchedWindows(true);
    setTouched(true);
  };
  const closeEditor = (key: PartKey) => {
    setEditing(null);
    partButtons.current[key]?.focus({ preventScroll: true });
  };

  const mine: Record<PartKey, string> = { gpu: shortPart(gpu.name), cpu: shortPart(cpu.name), ram: memoryLabel(ram) };
  const borrowed = PARTS.filter((k) => !own.includes(k)).map((k) => PART_LABEL[k].toLowerCase());
  const tried = PARTS.filter((k) => before[k] !== undefined).map((k) => (k === "ram" ? `${mine.ram} of memory` : `the ${mine[k]}`));
  const whose = own.length === 0 ? "the example PC" : "your PC";
  const pcNote =
    tried.length > 0
      ? `You are trying ${whose} with ${listAnd(tried)}.`
      : own.length === 0
        ? "This is an example of an older PC. Change the three parts to yours and every answer on this page follows."
        : borrowed.length > 0
          ? `The ${listAnd(borrowed)} ${borrowed.length > 1 ? "are" : "is"} still from our example PC. Change ${borrowed.length > 1 ? "them" : "it"} to get your own answer.`
          : "This is your PC. Every answer on this page follows it.";

  const answer = verdict?.word ?? "Not yet";
  const line = verdict ? sentence(verdict.line) : `Nobody knows if ${game.short} will run on a PC.`;
  const under = !verdict || verdict.word === "No";
  const notes: string[] = [];
  if (!verdict) {
    notes.push(`${game.developer} has not announced a PC version or published any PC specs.`);
  } else {
    if (verdict.fps) notes.push(`Our estimate is ${verdict.fps}. It comes from the specs, not from a test on your PC.`);
    // A No lists what is missing. What the publisher recommends can wait until the PC passes.
    if (verdict.word === "No") notes.push(...verdict.fixes.filter((f) => !f.includes("recommend")).slice(0, 2));
    else if (verdict.windowsNote) notes.push(verdict.windowsNote);
    else if (windows === null && windowsFit(10, game) === "listed") notes.push("The minimum also asks for Windows 11.");
    else notes.push(...verdict.fixes.filter((f) => !f.startsWith("Storage")).slice(0, 1));
  }

  const explain = (
    <div className={styles.explain}>
      <p className={styles.explainLine}>{line}</p>
      {notes.map((n) => (
        <p key={n}>{n}</p>
      ))}
    </div>
  );
  const bigWord = (
    <p className={answer.length < 4 ? styles.word : `${styles.word} ${styles.wordLong}`} aria-hidden="true">
      {answer}
    </p>
  );

  return (
    <>
      <section ref={top} id="check" aria-label="Game checker" className={`${styles.hero} ${verdict ? TONE[verdict.word] : styles.unknown}`} style={{ "--rise": riseOver(verdict) } as React.CSSProperties}>
        <div className={styles.up} aria-hidden="true" />
        <div className={styles.low} aria-hidden="true" />
        <div className={styles.floor} aria-hidden="true" />
        <div className={styles.line} aria-hidden="true" />

        <div className={styles.say}>
          <h1 className={styles.h1}>Will this game run on your PC?</h1>
          <p className={styles.intro}>Pick a game, add your parts and get a straight answer. No signup, and nothing to download.</p>
        </div>

        <div className={styles.pick}>
          <label htmlFor="home-game" className={styles.pickLabel}>
            I want to play
          </label>
          <div className={styles.selectBox}>
            <select id="home-game" value={game.id} onChange={(e) => chooseGame(e.target.value)} className={styles.select}>
              {alphabetical.map((g) => (
                <option key={g.id} value={g.id}>
                  {g.name}
                </option>
              ))}
            </select>
            <svg aria-hidden="true" viewBox="0 0 22 14" className={styles.chevron}>
              <path d="M2 2l9 9 9-9" />
            </svg>
          </div>
          <div role="group" aria-label="Popular games" className={styles.popular}>
            {popular.map((g) => (
              <button key={g.id} type="button" aria-pressed={g.id === game.id} onClick={() => chooseGame(g.id)} className={styles.toggle}>
                {g.short}
              </button>
            ))}
          </div>
        </div>

        <p role="status" className="sr-only">
          {game.short} on {whose}: {answer}. {line}
        </p>

        {/* The word stands on the line for a yes and hangs under it for a no. */}
        <div className={styles.over}>{under ? explain : bigWord}</div>
        <div className={styles.beneath}>{under ? bigWord : explain}</div>

        {/* Phones get the same answer above the chart. */}
        <div className={styles.phoneAnswer} aria-hidden="true">
          <p className={answer.length < 4 ? styles.phoneWord : `${styles.phoneWord} ${styles.phoneWordLong}`}>{answer}</p>
          <p className={styles.phoneLine}>{line}</p>
        </div>

        <p className={styles.lineLabel}>{verdict ? "The minimum" : "No minimum yet"}</p>

        <PartBars game={game} verdict={verdict} />

        <div className={styles.parts}>
          {PARTS.map((key) => (
            <button
              key={key}
              ref={(el) => {
                partButtons.current[key] = el;
              }}
              type="button"
              aria-expanded={editing === key}
              aria-controls="part-editor"
              onClick={() => setEditing(editing === key ? null : key)}
              className={styles.partButton}
            >
              <span className={styles.partLabel}>{PART_LABEL[key]}</span>
              <span className={styles.partName}>{mine[key]}</span>
              <span className={styles.partAction}>{editing === key ? "Close" : "Change"}</span>
            </button>
          ))}
        </div>

        <div className={styles.mine}>
          <div className={styles.phoneNotes}>
            {notes.map((n) => (
              <p key={n}>{n}</p>
            ))}
          </div>
          <p>
            {pcNote}
            {tried.length > 0 && (
              <button type="button" onClick={undoTries} className={styles.linkButton}>
                Undo
              </button>
            )}
          </p>
          <div className={styles.extras}>
            <div role="group" aria-label="Your Windows version" className={styles.windows}>
              <span className={styles.partLabel}>Windows</span>
              {([10, 11] as const).map((v) => (
                <button key={v} type="button" aria-pressed={windows === v} onClick={() => chooseWindows(v)} className={styles.toggle}>
                  <span className="sr-only">Windows </span>
                  {v}
                </button>
              ))}
            </div>
            <label className={styles.space}>
              <span className={styles.partLabel}>Free space</span>
              <input
                inputMode="numeric"
                autoComplete="off"
                placeholder="not set"
                value={space}
                onChange={(e) => {
                  setSpace(e.target.value.replace(/\D/g, "").slice(0, 5));
                  setTouched(true);
                }}
              />
              <span>GB</span>
            </label>
          </div>
        </div>

        {editing && (
          <PartEditor
            key={editing}
            part={editing}
            value={editing === "gpu" ? gpu.name : editing === "cpu" ? cpu.name : ram}
            onPick={(next) => choosePart(editing, next)}
            onClose={() => closeEditor(editing)}
          />
        )}
      </section>

      <div className={`${styles.inner} ${styles.caption}`}>
        {verdict ? (
          <p>
            {game.source && (
              <>
                The line is the minimum from{" "}
                <a href={game.source.url} target="_blank" rel="noopener noreferrer" className={styles.link}>
                  {game.source.label}
                </a>
                {game.checkedOn ? `, last compared on ${game.checkedOn}. ` : ". "}
              </>
            )}
            Bar heights for the graphics card and processor are our own speed estimates, not tests.
          </p>
        ) : (
          <p>There is no line to draw. Any score you see elsewhere for this game is a guess, so we do not give one.</p>
        )}
        <p className={styles.captionLinks}>
          <Link href={`/tools/can-you-run-it/${game.id}`} className={styles.link}>
            {game.published ? `All ${game.short} specs` : `What we know about ${game.short} on PC`}
          </Link>
          {game.published && FPS_GAME_IDS.includes(game.id) && (
            <Link href={`/tools/fps-calculator#cpu=${partSlug(cpu.name)}&gpu=${partSlug(gpu.name)}&game=${game.id}`} className={styles.link}>
              How many FPS in {game.short}?
            </Link>
          )}
        </p>
      </div>

      <GameBands games={games} pc={pc} who={tried.length > 0 ? `${whose} with ${listAnd(tried)}` : whose} onUndo={tried.length > 0 ? undoTries : null} onChoose={chooseFromList} onTry={tryPart} onChange={setEditing} />
    </>
  );
}
