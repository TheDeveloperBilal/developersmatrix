import type { HardwareKind } from "@/lib/hardware/catalogue";
import { matchAllHardware } from "@/lib/hardware/catalogue";

export type PartKey = "gpu" | "cpu" | "ram";

export const PART_LABEL: Record<PartKey, string> = { gpu: "Graphics card", cpu: "Processor", ram: "Memory" };

/** "NVIDIA GeForce GTX 1650" becomes "GTX 1650", the way people say it. */
export const shortPart = (name: string) =>
  name.replace(/NVIDIA GeForce |AMD Radeon |Intel Core |NVIDIA |AMD |Intel (?=Arc|Iris|HD|UHD)/g, "").replace(/-/g, " ");

const joined = (items: string[], word: string) =>
  items.length < 2 ? items.join("") : `${items.slice(0, -1).join(", ")} ${word} ${items[items.length - 1]}`;

export const listAnd = (items: string[]) => joined(items, "and");

/** Every part a publisher names in one line: "RTX 2060, RX 5600 XT or Arc A380". */
export const namedParts = (text: string, kind: HardwareKind) =>
  joined([...new Set(matchAllHardware(text, kind).map((p) => shortPart(p.name)))], "or");
