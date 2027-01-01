"use client";

import { useEffect, useRef, useState } from "react";
import { matchHardware, suggestHardware } from "@/lib/hardware/catalogue";
import { shortPart, type PartKey } from "./part-names";
import styles from "./home.module.css";

// No game here asks for more than 16 GB, so everything from 32 GB up gives the same answer.
const MEMORY = [4, 8, 12, 16, 32];
export const memoryLabel = (gb: number) => (gb === 32 ? "32 GB or more" : `${gb} GB`);

const COMMON = {
  gpu: ["GTX 1050 Ti", "GTX 1060", "GTX 1650", "GTX 1660 Super", "RX 580", "RTX 2060", "RTX 3060", "RTX 4060"],
  cpu: ["i5-4460", "i7-4770", "i5-8400", "i5-10400", "i5-12400", "Ryzen 5 2600", "Ryzen 5 3600", "Ryzen 5 5600X"],
};

const TITLE: Record<PartKey, string> = { gpu: "Your graphics card", cpu: "Your processor", ram: "Your memory" };

/** Changes one part. Picking a part closes it, so the answer above is the next thing seen. */
export default function PartEditor({
  part,
  value,
  onPick,
  onClose,
}: {
  part: PartKey;
  /** The catalogue name, or the memory in GB, that is in use now. */
  value: string | number;
  onPick: (next: string | number) => void;
  onClose: () => void;
}) {
  const [query, setQuery] = useState("");
  const box = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    box.current?.scrollIntoView({ block: "nearest" });
    // On a phone this would open the keyboard over the common parts.
    if (window.matchMedia("(pointer: fine)").matches) input.current?.focus({ preventScroll: true });
  }, []);

  const typed = query.trim();
  const options =
    part === "ram"
      ? MEMORY.map((gb) => ({ value: gb as string | number, label: memoryLabel(gb) }))
      : (typed ? suggestHardware(typed, part, 8) : COMMON[part].flatMap((n) => matchHardware(n, part) ?? [])).map((item) => ({
          value: item.name as string | number,
          label: shortPart(item.name),
        }));

  const note =
    part === "ram"
      ? "Not sure? Press Win + R, type dxdiag and press Enter. Memory is on the first tab."
      : !typed
        ? `Common ones, or type yours above. Not sure? Press Win + R, type dxdiag and press Enter. ${part === "gpu" ? "The graphics card is on the Display tab." : "The processor is on the first tab."}`
        : options.length === 0
          ? `We do not have that one. Try just the model number, like ${part === "gpu" ? "1060" : "8400"}.`
          : "Pick yours from the list.";

  return (
    <div
      ref={box}
      id="part-editor"
      role="group"
      aria-label={TITLE[part]}
      className={styles.editor}
      onKeyDown={(e) => {
        if (e.key === "Escape") onClose();
      }}
    >
      <div className={styles.editorInner}>
        <div className={styles.editorTop}>
          {part === "ram" ? (
            <p className={styles.editorTitle}>{TITLE[part]}</p>
          ) : (
            <label htmlFor="part-search" className={styles.editorTitle}>
              {TITLE[part]}
            </label>
          )}
          <button type="button" onClick={onClose} className={styles.linkButton}>
            Done
          </button>
        </div>
        {part !== "ram" && (
          <input
            ref={input}
            id="part-search"
            type="text"
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            enterKeyHint="done"
            placeholder={part === "gpu" ? "Type a model, like 1060" : "Type a model, like 8400"}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && typed && options[0]) {
                e.preventDefault();
                onPick(options[0].value);
              }
            }}
            aria-describedby="part-note"
            className={styles.editorInput}
          />
        )}
        <p id="part-note" aria-live="polite" className={styles.editorNote}>
          {note}
        </p>
        <div className={styles.options}>
          {options.map((o) => (
            <button key={o.value} type="button" aria-pressed={o.value === value} onClick={() => onPick(o.value)} className={styles.option}>
              {o.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
