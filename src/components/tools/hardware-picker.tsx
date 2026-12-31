'use client';

import { useId, useMemo, useState } from 'react';
import { Check, X } from 'lucide-react';
import { matchHardware, suggestHardware, type HardwareItem, type HardwareKind } from '@/lib/hardware/catalogue';

/**
 * A combobox limited to the hardware catalogue, so a checker can only ever
 * score parts it actually knows. Used by Can You Run It and the homepage.
 * With hideLabel the label is kept for screen readers only, for a row that
 * already shows the part's name and its own mark. A green tick for "recognised"
 * next to "Too low" would read as a pass, so it is left out there.
 */
export function HardwarePicker({
  kind,
  label,
  icon,
  value,
  onChange,
  serverError,
  hideLabel = false,
}: {
  kind: HardwareKind;
  label: string;
  icon?: React.ReactNode;
  value: string;
  onChange: (value: string) => void;
  serverError?: string;
  hideLabel?: boolean;
}) {
  const id = useId();
  const listId = `${id}-list`;
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [touched, setTouched] = useState(false);

  const matched = useMemo(() => matchHardware(value, kind), [value, kind]);
  // Six suggestions fit without the list needing its own scrollbar.
  const options = useMemo(() => suggestHardware(value, kind, 6), [value, kind]);
  const showList = open && value.trim().length > 0 && options.length > 0 && matched?.name !== value;
  const invalid = touched && value.trim().length > 0 && !matched;

  const choose = (item: HardwareItem) => {
    onChange(item.name);
    setOpen(false);
    setTouched(true);
  };

  return (
    <div className="relative">
      <label
        htmlFor={id}
        className={hideLabel ? 'sr-only' : 'mb-2 flex items-center gap-2 text-sm font-medium text-slate-800 dark:text-slate-200'}
      >
        {icon && <span className="text-slate-400 dark:text-slate-500" aria-hidden="true">{icon}</span>}
        {label}
      </label>
      <div
        className={[
          'flex items-center rounded-xl border bg-white/80 px-3.5 transition-colors dark:bg-slate-950/40',
          invalid || serverError
            ? 'border-rose-400/70 ring-4 ring-rose-500/10'
            : matched && !hideLabel
            ? 'border-emerald-500/40'
            : 'border-slate-900/10 focus-within:border-slate-900/30 focus-within:ring-4 focus-within:ring-slate-900/5 dark:border-white/10 dark:focus-within:border-white/25 dark:focus-within:ring-white/5',
        ].join(' ')}
      >
        <input
          id={id}
          role="combobox"
          aria-expanded={showList}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-invalid={invalid || !!serverError}
          autoComplete="off"
          spellCheck={false}
          placeholder={kind === 'cpu' ? 'Start typing, e.g. Ryzen 5 5600X' : 'Start typing, e.g. RTX 3060'}
          value={value}
          onChange={(e) => {
            onChange(e.target.value);
            setOpen(true);
            setActive(0);
          }}
          onFocus={() => setOpen(true)}
          onBlur={() => {
            setTouched(true);
            // Delay so a click on an option registers before the list closes.
            setTimeout(() => setOpen(false), 120);
          }}
          onKeyDown={(e) => {
            if (!showList) return;
            if (e.key === 'ArrowDown') {
              e.preventDefault();
              setActive((a) => Math.min(a + 1, options.length - 1));
            } else if (e.key === 'ArrowUp') {
              e.preventDefault();
              setActive((a) => Math.max(a - 1, 0));
            } else if (e.key === 'Enter') {
              e.preventDefault();
              choose(options[active]);
            } else if (e.key === 'Escape') {
              setOpen(false);
            }
          }}
          className="h-12 w-full bg-transparent font-mono text-[13.5px] text-slate-900 outline-none placeholder:font-sans placeholder:text-slate-400 dark:text-slate-100 dark:placeholder:text-slate-500"
        />
        {matched && !hideLabel && (
          <Check className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" aria-label="Recognised" />
        )}
        {value && !matched && (
          <button
            type="button"
            onClick={() => onChange('')}
            className="rounded-md p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
            aria-label={`Clear ${label}`}
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {showList && (
        <ul
          id={listId}
          role="listbox"
          className="absolute z-30 mt-2 w-full rounded-2xl border border-slate-900/10 bg-white/95 p-1.5 shadow-[0_24px_60px_-20px_rgba(15,23,42,0.35)] backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/95"
        >
          {options.map((item, i) => (
            <li
              key={item.name}
              role="option"
              aria-selected={i === active}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => choose(item)}
              onMouseEnter={() => setActive(i)}
              className={[
                'flex cursor-pointer items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-sm',
                i === active ? 'bg-slate-900/[0.05] dark:bg-white/[0.06]' : '',
              ].join(' ')}
            >
              <span className="font-mono text-[13px] text-slate-900 dark:text-slate-100">{item.name}</span>
              {item.integrated && (
                <span className="shrink-0 text-[11px] text-slate-500 dark:text-slate-400">Integrated</span>
              )}
            </li>
          ))}
        </ul>
      )}

      <p className={`mt-1.5 text-xs ${hideLabel ? 'empty:hidden' : 'min-h-[1.25rem]'}`} aria-live="polite">
        {serverError ? (
          <span className="text-rose-600 dark:text-rose-400">{serverError}</span>
        ) : invalid ? (
          <span className="text-rose-600 dark:text-rose-400">
            Not recognised. Pick your exact model from the list.
          </span>
        ) : matched && matched.name !== value ? (
          <span className="text-slate-500 dark:text-slate-400">
            Matched to <span className="font-mono text-slate-700 dark:text-slate-300">{matched.name}</span>
          </span>
        ) : null}
      </p>
    </div>
  );
}
