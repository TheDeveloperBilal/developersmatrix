"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { HardwarePicker } from "@/components/tools/hardware-picker";
import { track } from "@/lib/analytics";
import { CPUS, GPUS, matchHardware } from "@/lib/hardware/catalogue";
import { STORAGE_NOT_CHECKED, checkPc, windowsFit, type Status, type WindowsVersion } from "@/lib/hardware/check";
import type { HomeGame } from "@/lib/home-games";
import AnswerPanel from "./answer-panel";
import GameList from "./game-list";
import { verdictFor, type MyPc } from "./verdict";

/*
 * The homepage checker. The form and the comparison are one sheet: each row
 * holds what the publisher asks for next to the box for your part, and marks
 * itself as soon as it can. There is no button and no request, because the
 * scoring (lib/hardware/check) runs in the browser. It is the same scoring the
 * Can You Run It page uses.
 *
 * The first game's specs are in the server HTML, and so is the whole game list.
 */

// No game here asks for more than 16 GB, so everything from 32 GB up gives the same answer.
const MEMORY = [4, 8, 12, 16, 32];
const CHIP_IDS = ["gta-5", "fortnite", "minecraft", "battlefield-6", "roblox", "valorant", "gta-6"];

// A common older PC, so a visitor who does not know their parts can still see an answer.
const EXAMPLE = { gpu: "NVIDIA GeForce GTX 1650", cpu: "Intel Core i5-8400", ram: 8, windows: 10 as const };

const MARK: Record<Status, { label: string; dot: string; text: string }> = {
  excellent: { label: "Plenty", dot: "border-emerald-600 bg-emerald-500", text: "text-emerald-700" },
  good: { label: "Enough", dot: "border-emerald-600 bg-emerald-500", text: "text-emerald-700" },
  pass: { label: "Just enough", dot: "border-amber-600 bg-amber-400", text: "text-amber-700" },
  fail: { label: "Too low", dot: "border-rose-600 bg-rose-500", text: "text-rose-700" },
};

const pill = (on: boolean) =>
  `h-11 rounded-xl border text-sm font-medium tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-slate-900/10 ${
    on
      ? "border-slate-900 bg-slate-900 text-white"
      : "border-slate-900/10 bg-white/80 text-slate-700 hover:border-slate-900/30 hover:text-slate-900"
  }`;

function Row({
  part,
  needs,
  mark,
  last = false,
  children,
}: {
  part: string;
  needs: string;
  mark: { label: string; dot: string; text: string } | null;
  last?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="relative grid grid-cols-[1fr_auto] gap-x-4 gap-y-2.5 py-4 pl-8 lg:grid-cols-[5.5rem_minmax(0,1fr)_minmax(0,1.6fr)_5.25rem] xl:grid-cols-[6.75rem_minmax(0,1fr)_minmax(0,1.25fr)_6rem] lg:items-center lg:gap-x-4 lg:py-3 xl:gap-x-5">
      {/* The trace that joins the rows. Each node fills in when its part is known. */}
      {!last && <span aria-hidden="true" className="absolute left-[0.4375rem] top-[1.9rem] h-full w-px bg-slate-900/15 lg:top-1/2" />}
      <span
        aria-hidden="true"
        className={`absolute left-0 top-[1.3rem] h-[0.9375rem] w-[0.9375rem] rounded-full border-2 transition-colors lg:top-1/2 lg:-translate-y-1/2 ${
          mark ? mark.dot : "border-slate-400 bg-white"
        }`}
      />
      <span className="text-[0.9375rem] font-semibold text-slate-900">{part}</span>
      <span className="col-span-2 row-start-2 text-[0.8125rem] leading-snug text-slate-600 lg:col-span-1 lg:row-start-auto">
        <span className="text-slate-500 lg:sr-only">Needs at least: </span>
        {needs}
      </span>
      <div className="col-span-2 min-w-0 lg:col-span-1">{children}</div>
      <span className={`col-start-2 row-start-1 text-right text-[0.8125rem] font-semibold lg:col-start-auto lg:row-start-auto lg:text-left ${mark?.text ?? "text-slate-400"}`}>
        {mark?.label ?? ""}
      </span>
    </div>
  );
}

export default function GameChecker({ games }: { games: HomeGame[] }) {
  const id = useId();
  const [gameId, setGameId] = useState(CHIP_IDS[0]);
  const [gpuText, setGpuText] = useState("");
  const [cpuText, setCpuText] = useState("");
  const [ram, setRam] = useState<number | null>(null);
  const [space, setSpace] = useState("");
  const [windows, setWindows] = useState<WindowsVersion | null>(null);
  const top = useRef<HTMLDivElement>(null);

  const game = games.find((g) => g.id === gameId) ?? games[0];
  const alphabetical = useMemo(() => games.slice().sort((a, b) => a.name.localeCompare(b.name)), [games]);
  const chips = CHIP_IDS.flatMap((c) => games.find((g) => g.id === c) ?? []);

  const gpu = useMemo(() => matchHardware(gpuText, "gpu"), [gpuText]);
  const cpu = useMemo(() => matchHardware(cpuText, "cpu"), [cpuText]);
  const freeSpace = space.trim() === "" ? null : Number(space);

  const pc = useMemo<MyPc | null>(
    () => (gpu && cpu && ram ? { gpu, cpu, ram, space: freeSpace, windows } : null),
    [gpu, cpu, ram, freeSpace, windows]
  );
  const verdict = useMemo(() => (pc && game.published ? verdictFor(pc, game) : null), [pc, game]);

  // One part's mark does not depend on the others, so a row can be marked before
  // the rest is filled in. A stand in fills the gaps and its marks are not shown.
  const rows = game.published
    ? checkPc(cpu ?? CPUS[0], gpu ?? GPUS[0], { ram: ram ?? 64, storage: freeSpace ?? STORAGE_NOT_CHECKED }, game)
    : null;
  const storageNeeded = rows?.compared.storage.required ?? 0;
  const windowsMark =
    windows && game.published
      ? windowsFit(windows, game) === "listed"
        ? { ...MARK.pass, label: "Asks for 11" }
        : { ...MARK.good, label: "Fine" }
      : null;

  // Counts answers given, never the visitor's parts.
  const answerWord = verdict?.word;
  useEffect(() => {
    if (answerWord) track("home_game_check", { game: gameId, answer: answerWord });
  }, [answerWord, gameId]);

  const chooseFromList = (next: string) => {
    setGameId(next);
    top.current?.scrollIntoView({ block: "start" });
  };

  const fillExample = () => {
    setGpuText(EXAMPLE.gpu);
    setCpuText(EXAMPLE.cpu);
    setRam(EXAMPLE.ram);
    setWindows(EXAMPLE.windows);
  };

  const missing = [!gpu && "graphics card", !cpu && "processor", !ram && "memory"].filter(Boolean) as string[];

  return (
    <>
      <div
        ref={top}
        id="check"
        className="scroll-mt-24 rounded-3xl border border-white/80 bg-white/90 p-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_30px_80px_-40px_rgba(15,23,42,0.45)] sm:bg-white/60 sm:p-3 sm:backdrop-blur-xl"
      >
        <div className="grid gap-2 sm:gap-3 lg:grid-cols-[minmax(0,1fr)_17.5rem] xl:grid-cols-[minmax(0,1fr)_22rem]">
          <div className="min-w-0 rounded-2xl border border-slate-900/[0.06] bg-white/75 p-4 sm:p-6">
            {/* The game */}
            <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:gap-5">
              <div className="relative xl:w-[21rem] xl:shrink-0">
                <label htmlFor={`${id}-game`} className="sr-only">
                  Game
                </label>
                <select
                  id={`${id}-game`}
                  value={game.id}
                  onChange={(e) => setGameId(e.target.value)}
                  className="h-14 w-full cursor-pointer appearance-none truncate rounded-xl border border-slate-900/15 bg-white pl-4 pr-10 font-sora text-base font-semibold sm:text-lg text-slate-900 outline-none transition-colors hover:border-slate-900/30 focus:border-slate-900/40 focus:ring-4 focus:ring-slate-900/5"
                >
                  {alphabetical.map((g) => (
                    <option key={g.id} value={g.id}>
                      {g.name}
                    </option>
                  ))}
                </select>
                <ChevronDown aria-hidden="true" className="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500" />
              </div>
              <div role="group" aria-label="Popular games" className="flex flex-wrap gap-1.5">
                {chips.map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    aria-pressed={g.id === game.id}
                    onClick={() => setGameId(g.id)}
                    className={`h-9 rounded-full border px-3 text-[0.8125rem] font-medium transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-slate-900/10 ${
                      g.id === game.id
                        ? "border-slate-900 bg-slate-900 text-white"
                        : "border-slate-900/10 bg-white/70 text-slate-600 hover:border-slate-900/30 hover:text-slate-900"
                    }`}
                  >
                    {g.short}
                  </button>
                ))}
              </div>
            </div>

            {/* The sheet: what the game needs, next to what you have */}
            <div className="mt-5 hidden grid-cols-[5.5rem_minmax(0,1fr)_minmax(0,1.6fr)_5.25rem] gap-x-4 xl:grid-cols-[6.75rem_minmax(0,1fr)_minmax(0,1.25fr)_6rem] xl:gap-x-5 border-b border-slate-900/10 pb-2.5 pl-8 text-[0.8125rem] text-slate-500 lg:grid" aria-hidden="true">
              <span />
              <span>{game.short} needs at least</span>
              <span>Your PC</span>
            </div>
            <div className="mt-3 divide-y divide-slate-900/[0.07] border-t border-slate-900/10 lg:mt-0 lg:border-t-0">
              <Row part="Graphics" needs={game.minimumRequirements.graphics} mark={rows && gpu ? MARK[rows.performance.gpu] : null}>
                <HardwarePicker kind="gpu" label="Your graphics card" hideLabel value={gpuText} onChange={setGpuText} />
              </Row>
              <Row part="Processor" needs={game.minimumRequirements.processor} mark={rows && cpu ? MARK[rows.performance.cpu] : null}>
                <HardwarePicker kind="cpu" label="Your processor" hideLabel value={cpuText} onChange={setCpuText} />
              </Row>
              <Row part="Memory" needs={game.minimumRequirements.memory} mark={rows && ram ? MARK[rows.performance.ram] : null}>
                <div role="group" aria-label="Your memory in GB" className="grid grid-cols-5 gap-1.5">
                  {MEMORY.map((m) => (
                    <button key={m} type="button" aria-pressed={ram === m} onClick={() => setRam(m)} className={pill(ram === m)}>
                      {m === 32 ? "32+" : m}
                      <span className="ml-0.5 hidden text-[0.6875rem] font-normal opacity-70 sm:inline lg:hidden xl:inline">GB</span>
                    </button>
                  ))}
                </div>
              </Row>
              <Row part="Windows" needs={game.minimumRequirements.os} mark={windowsMark}>
                <div role="group" aria-label="Your Windows version" className="grid grid-cols-2 gap-1.5">
                  {([10, 11] as const).map((v) => (
                    <button
                      key={v}
                      type="button"
                      aria-pressed={windows === v}
                      onClick={() => setWindows(windows === v ? null : v)}
                      className={pill(windows === v)}
                    >
                      Windows {v}
                    </button>
                  ))}
                </div>
              </Row>
              <Row
                part="Free space"
                needs={game.minimumRequirements.storage}
                mark={rows && freeSpace !== null && storageNeeded > 0 ? MARK[rows.performance.storage] : null}
                last
              >
                <label className="flex h-11 items-center rounded-xl border border-slate-900/10 bg-white/80 px-3.5 focus-within:border-slate-900/30 focus-within:ring-4 focus-within:ring-slate-900/5">
                  <span className="sr-only">Free space on your drive in GB</span>
                  <input
                    inputMode="numeric"
                    autoComplete="off"
                    placeholder="Optional"
                    value={space}
                    onChange={(e) => setSpace(e.target.value.replace(/\D/g, "").slice(0, 5))}
                    className="h-full w-full min-w-0 bg-transparent text-sm tabular-nums text-slate-900 outline-none placeholder:text-slate-500"
                  />
                  <span className="text-sm text-slate-500">GB</span>
                </label>
              </Row>
            </div>

            {game.source && (
              <p className="mt-2 border-t border-slate-900/[0.07] pt-4 text-xs leading-relaxed text-slate-500">
                Minimum specs from{" "}
                <a href={game.source.url} target="_blank" rel="noopener noreferrer" className="font-medium text-slate-700 underline underline-offset-2 hover:text-slate-900">
                  {game.source.label}
                </a>
                {game.checkedOn ? `, last compared on ${game.checkedOn}.` : "."}
              </p>
            )}

            {/* On phones the full answer sits below this sheet, so it follows the visitor down. */}
            {verdict && (
              <a
                href="#answer"
                className="sticky bottom-3 z-20 mt-4 flex items-center justify-between gap-3 rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white shadow-[0_12px_30px_-10px_rgba(15,23,42,0.6)] lg:hidden"
              >
                <span>
                  {verdict.word}, {verdict.line}
                </span>
                <ChevronDown aria-hidden="true" className="h-4 w-4 shrink-0 text-white/60" />
              </a>
            )}
          </div>

          <AnswerPanel game={game} games={games} pc={pc} verdict={verdict} missing={missing} onExample={fillExample} />
        </div>
      </div>

      <GameList games={games} pc={pc} selected={game.id} onChoose={chooseFromList} />
    </>
  );
}
