"use client";

import { useMemo } from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { FPS_GAME_IDS } from "@/lib/hardware/game-ids";
import type { HomeGame } from "@/lib/home-games";
import { verdictFor, type MyPc, type Tone, type Verdict } from "./verdict";

const TONE: Record<Tone, string> = { good: "text-emerald-300", warn: "text-amber-300", bad: "text-rose-300" };

const NEEDED = ["graphics card", "processor", "memory"];

/** Same rule as slugify in lib/hardware/bottleneck, kept here so the homepage does not load the frame rate table. */
const partSlug = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const linkStyle =
  "group flex items-center justify-between gap-3 border-t border-white/10 py-3 text-sm font-medium text-white/85 transition-colors hover:text-white";

export default function AnswerPanel({
  game,
  games,
  pc,
  verdict,
  missing,
  onExample,
}: {
  game: HomeGame;
  games: HomeGame[];
  pc: MyPc | null;
  verdict: Verdict | null;
  missing: string[];
  onExample: () => void;
}) {
  const checkable = useMemo(() => games.filter((g) => g.published), [games]);
  const runs = useMemo(() => (pc ? checkable.filter((g) => verdictFor(pc, g).runs).length : 0), [pc, checkable]);

  return (
    <div id="answer" className="flex min-w-0 scroll-mt-24 flex-col rounded-2xl bg-slate-900 p-5 text-white sm:p-6 lg:min-h-[30rem]">
      <div aria-live="polite" className="flex flex-1 flex-col">
        {!game.published ? (
          <>
            <p className="text-sm text-white/60">{game.short} on your PC</p>
            <p className="mt-3 font-sora text-4xl font-semibold leading-tight tracking-tight">Nobody knows yet</p>
            <p className="mt-3 text-[0.9375rem] leading-relaxed text-white/75">
              {game.developer} has not announced a PC version or published any PC specs. Any score you see elsewhere is a guess, so we do not give one.
            </p>
          </>
        ) : verdict && pc ? (
          <>
            <p className="text-sm text-white/60">{game.short} on your PC</p>
            <p className={`mt-2 font-sora text-[4.25rem] font-semibold leading-none tracking-tight ${TONE[verdict.tone]}`}>{verdict.word},</p>
            <p className="mt-2 font-sora text-xl font-medium leading-snug">{verdict.line}.</p>
            {verdict.fps && (
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-white/75">Our estimate is {verdict.fps}. It comes from the specs, not from a test on your PC.</p>
            )}
            {verdict.windowsNote && <p className="mt-3 text-sm leading-relaxed text-white/75">{verdict.windowsNote}</p>}
            {verdict.fixes.length > 0 && (
              <ul className="mt-4 space-y-2 border-l-2 border-white/20 pl-3.5 text-sm leading-relaxed text-white/75">
                {verdict.fixes.slice(0, 2).map((fix) => (
                  <li key={fix}>{fix}</li>
                ))}
              </ul>
            )}
            {pc.space === null && <p className="mt-4 text-[0.8125rem] text-white/60">Free space not checked.</p>}
          </>
        ) : (
          <>
            <p className="text-sm text-white/60">{game.short} on your PC</p>
            <p className="mt-3 font-sora text-2xl font-semibold leading-tight xl:text-[1.75rem] tracking-tight">Add three things and the answer shows here</p>
            <ul className="mt-5 space-y-2.5">
              {NEEDED.map((part) => {
                const done = !missing.includes(part);
                return (
                  <li key={part} className={`flex items-center gap-3 text-[0.9375rem] ${done ? "text-white" : "text-white/70"}`}>
                    <span
                      aria-hidden="true"
                      className={`grid h-5 w-5 shrink-0 place-items-center rounded-full border ${done ? "border-emerald-300 bg-emerald-300 text-slate-900" : "border-white/35"}`}
                    >
                      {done && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
                    </span>
                    Your {part}
                    {done && <span className="sr-only">, added</span>}
                  </li>
                );
              })}
            </ul>
            <p className="mt-6 text-sm leading-relaxed text-white/70">
              Not sure what you have? Press Win + R, type <span className="font-mono text-white">dxdiag</span> and press Enter. The graphics card is on the Display tab.
            </p>
            <button
              type="button"
              onClick={onExample}
              className="mt-5 inline-flex h-11 items-center justify-center rounded-xl border border-white/25 px-4 text-sm font-semibold text-white transition-colors hover:border-white/60 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/20"
            >
              Try it with an older PC
            </button>
          </>
        )}
      </div>

      <div className="mt-6">
        {pc && (
          <a href="#games" className={linkStyle}>
            <span>
              Meets the minimum for {runs} of {checkable.length} games
            </span>
            <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0 rotate-90 text-white/50" />
          </a>
        )}
        {pc && game.published && FPS_GAME_IDS.includes(game.id) && (
          <Link href={`/tools/fps-calculator#cpu=${partSlug(pc.cpu.name)}&gpu=${partSlug(pc.gpu.name)}&game=${game.id}`} className={linkStyle}>
            How many FPS in {game.short}?
            <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0 text-white/50" />
          </Link>
        )}
        <Link href={`/tools/can-you-run-it/${game.id}`} className={linkStyle}>
          {game.published ? `All ${game.short} specs` : `What we know about ${game.short} on PC`}
          <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0 text-white/50" />
        </Link>
      </div>
    </div>
  );
}
