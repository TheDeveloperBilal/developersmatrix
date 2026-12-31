"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import type { HomeGame } from "@/lib/home-games";
import { verdictFor, type MyPc, type Tone } from "./verdict";

const TONE: Record<Tone, { dot: string; text: string }> = {
  good: { dot: "bg-emerald-500", text: "text-emerald-800" },
  warn: { dot: "bg-amber-500", text: "text-amber-800" },
  bad: { dot: "bg-rose-500", text: "text-rose-800" },
};

// Rows shown before "Show all". The rest are in the HTML, only hidden.
const FIRST = 10;

const COLUMNS = "lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1.6fr)_4.5rem_4.5rem_6.5rem_10.5rem]";

type Filter = "all" | "runs" | "below";

export default function GameList({
  games,
  pc,
  selected,
  onChoose,
}: {
  games: HomeGame[];
  pc: MyPc | null;
  selected: string;
  onChoose: (id: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const [filter, setFilter] = useState<Filter>("all");

  const rows = useMemo(
    () => games.map((game) => ({ game, verdict: pc && game.published ? verdictFor(pc, game) : null })),
    [games, pc]
  );
  const checked = rows.filter((r) => r.game.published);
  const count = { all: rows.length, runs: checked.filter((r) => r.verdict?.runs).length, below: checked.filter((r) => r.verdict && !r.verdict.runs).length };
  // The filters only mean something once there is a PC to compare with.
  const active: Filter = pc ? filter : "all";
  const shown = rows.filter((r) => active === "all" || (active === "runs" ? r.verdict?.runs : r.verdict && !r.verdict.runs));

  return (
    <section id="games" aria-labelledby="games-title" className="scroll-mt-24 pt-14 lg:pt-20">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <h2 id="games-title" className="font-sora text-[1.75rem] font-semibold leading-tight tracking-tight text-slate-900 sm:text-4xl">
            What games can my PC run?
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            {pc
              ? `Checked against ${pc.gpu.name}, ${pc.cpu.name} and ${pc.ram} GB of memory. Change a part above and the list follows.`
              : `Add your parts above and every row gets its own answer. Until then, this is the least each publisher asks for in ${checked.length} games.`}
          </p>
        </div>
        {pc && (
          <div role="group" aria-label="Filter the games" className="flex gap-1.5">
            {(
              [
                ["all", "All"],
                ["runs", "Runs"],
                ["below", "Below minimum"],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                aria-pressed={active === key}
                onClick={() => setFilter(key)}
                className={`h-10 rounded-full border px-4 text-[0.8125rem] font-medium tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-slate-900/10 ${
                  active === key ? "border-slate-900 bg-slate-900 text-white" : "border-slate-900/10 bg-white/70 text-slate-600 hover:border-slate-900/30 hover:text-slate-900"
                }`}
              >
                {label} {count[key]}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="mt-7 rounded-3xl border border-white/80 bg-white/90 px-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_30px_80px_-50px_rgba(15,23,42,0.4)] sm:bg-white/60 sm:px-7 sm:backdrop-blur-xl">
        <div aria-hidden="true" className={`hidden gap-x-5 border-b border-slate-900/10 py-3.5 text-[0.8125rem] text-slate-500 lg:grid ${COLUMNS}`}>
          <span>Game</span>
          <span>Graphics card, minimum</span>
          <span>Memory</span>
          <span>Space</span>
          <span>Windows</span>
          <span>Your PC</span>
        </div>
        {shown.length === 0 && <p className="py-10 text-center text-sm text-slate-600">No games in this group for your PC.</p>}
        <ul className="divide-y divide-slate-900/[0.07]">
          {shown.map(({ game, verdict }, i) => (
            <li
              key={game.id}
              className={`${open || i < FIRST ? "grid" : "hidden"} grid-cols-[minmax(0,1fr)_auto] items-center gap-x-5 gap-y-1 py-3.5 lg:py-2.5 ${COLUMNS}`}
            >
              <Link href={`/tools/can-you-run-it/${game.id}`} className="min-w-0 text-[0.9375rem] font-semibold leading-snug text-slate-900 underline-offset-4 hover:underline">
                {game.name}
              </Link>
              {game.published ? (
                <>
                  <span className="col-span-2 text-[0.8125rem] leading-snug text-slate-600 lg:col-span-1">{game.brief.graphics}</span>
                  <span className="col-span-2 flex flex-wrap gap-x-4 text-[0.8125rem] tabular-nums text-slate-600 lg:contents">
                    <span>{game.brief.memory}<span className="lg:hidden"> memory</span></span>
                    <span>
                      {game.brief.space === "Not listed" ? (
                        <>
                          <span className="lg:hidden">Space not listed</span>
                          <span className="hidden lg:inline">Not listed</span>
                        </>
                      ) : (
                        <>
                          {game.brief.space}
                          <span className="lg:hidden"> space</span>
                        </>
                      )}
                    </span>
                    <span>{game.brief.windows}</span>
                  </span>
                </>
              ) : (
                <span className="col-span-2 text-[0.8125rem] leading-snug text-slate-600 lg:col-span-4">No PC version announced and no PC specs published</span>
              )}
              <button
                type="button"
                onClick={() => onChoose(game.id)}
                className={`col-start-2 row-start-1 inline-flex h-10 items-center justify-end gap-2 rounded-lg text-[0.8125rem] font-semibold underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-slate-900/10 lg:col-start-auto lg:row-start-auto lg:justify-start ${
                  verdict ? TONE[verdict.tone].text : "text-slate-900"
                }`}
              >
                {verdict && <span aria-hidden="true" className={`h-2 w-2 rounded-full ${TONE[verdict.tone].dot}`} />}
                {verdict ? verdict.label : game.id === selected ? "Shown above" : game.published ? "Check" : "Details"}
                <span className="sr-only">: {game.name}. Show it in the checker</span>
              </button>
            </li>
          ))}
        </ul>
        {shown.length > FIRST && (
          <button
            type="button"
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
            className="flex w-full items-center justify-center gap-2 border-t border-slate-900/10 py-4 text-sm font-semibold text-slate-900 hover:underline"
          >
            {open ? "Show fewer games" : `Show all ${shown.length} games`}
            <ChevronDown aria-hidden="true" className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`} />
          </button>
        )}
      </div>
    </section>
  );
}
