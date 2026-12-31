import type { HardwareItem } from "@/lib/hardware/catalogue";
import { STORAGE_NOT_CHECKED, checkPc, meetsMinimum, whatToChange, windowsFit, type PcCheck, type WindowsVersion } from "@/lib/hardware/check";
import type { HomeGame } from "@/lib/home-games";

export type MyPc = {
  gpu: HardwareItem;
  cpu: HardwareItem;
  ram: number;
  /** null when the visitor left it empty, so the page never claims it was checked. */
  space: number | null;
  windows: WindowsVersion | null;
};

export type Tone = "good" | "warn" | "bad";

export type Verdict = {
  tone: Tone;
  /** The straight answer, set large. */
  word: "Yes" | "Almost" | "Maybe" | "No";
  /** Finishes the sentence the word starts. */
  line: string;
  /** For one row in the game list. */
  label: string;
  /** True when the processor, graphics card and memory all meet the minimum. */
  runs: boolean;
  fps: string | null;
  /** What to change, worst first. */
  fixes: string[];
  windowsNote: string | null;
  check: PcCheck;
};

const PART_NAMES = { gpu: "graphics card", cpu: "processor", ram: "memory" } as const;

const listOf = (items: string[]) =>
  items.length < 2 ? items.join("") : `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;

// The preset comes from the shared scoring, for example "Low to Medium (1080p)".
function settingsOf(preset: string): { line: string; label: string; tone: Tone } {
  if (preset.startsWith("High to Ultra")) return { line: "on high settings, with room for 1440p", label: "High settings", tone: "good" };
  if (preset.startsWith("High")) return { line: "on high settings", label: "High settings", tone: "good" };
  if (preset.startsWith("Medium")) return { line: "on medium settings", label: "Medium settings", tone: "good" };
  return { line: "on low to medium settings", label: "Low settings", tone: "warn" };
}

/** The answer for one PC and one game. Every number comes from lib/hardware/check. */
export function verdictFor(pc: MyPc, game: HomeGame): Verdict {
  const check = checkPc(pc.cpu, pc.gpu, { ram: pc.ram, storage: pc.space ?? STORAGE_NOT_CHECKED }, game);
  const { performance, compared } = check;
  const windows = pc.windows ? windowsFit(pc.windows, game) : "ok";
  const base = {
    check,
    fixes: whatToChange(game, check),
    windowsNote:
      windows === "recommended"
        ? "The publisher recommends Windows 11. Windows 10 meets the minimum."
        : null,
  };

  if (!meetsMinimum(performance)) {
    const low = (Object.keys(PART_NAMES) as (keyof typeof PART_NAMES)[]).filter((k) => performance[k] === "fail");
    return {
      ...base,
      tone: "bad",
      word: "No",
      line: `your ${listOf(low.map((k) => PART_NAMES[k]))} ${low.length > 1 ? "are" : "is"} below the minimum`,
      label: "Below minimum",
      runs: false,
      fps: null,
    };
  }

  const settings = settingsOf(performance.settings);
  const passes = { ...base, runs: true, fps: performance.fps_estimate };

  if (windows === "listed") {
    return {
      ...passes,
      tone: "warn",
      word: "Maybe",
      line: "your parts pass, but the minimum says Windows 11",
      label: "Asks for Windows 11",
      windowsNote: "We have not seen proof either way that it refuses to start on Windows 10, so check the refund terms before you buy.",
    };
  }
  if (performance.storage === "fail") {
    const more = Math.ceil(compared.storage.required - compared.storage.yours);
    return { ...passes, tone: "warn", word: "Almost", line: `free up ${more} GB more and it runs`, label: "Needs more space" };
  }
  return { ...passes, tone: settings.tone, word: "Yes", line: settings.line, label: settings.label };
}
