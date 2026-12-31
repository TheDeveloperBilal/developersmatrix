'use client';

import { useCallback, useEffect, useId, useMemo, useState } from 'react';
import { ArrowUpRight, Check, ChevronDown, Link2, X } from 'lucide-react';
import { steamUrl, trackedGames, type TrackedGame } from '@/data/windows-11-games';
import { onStateHashChange, readUrlParams } from '@/lib/url-state';
import { track } from '@/lib/analytics';

/* ------------------------------------------------------------------ */
/* The visitor's PC, limited to the lines a graphics card check skips  */
/* ------------------------------------------------------------------ */

type Pc = { windows: '10' | '11'; ram: number; space: number; drive: 'ssd' | 'hdd' };

const DEFAULT_PC: Pc = { windows: '10', ram: 16, space: 100, drive: 'ssd' };
const RAM_STEPS = [8, 12, 16, 32];
const SPACE_STEPS = [25, 50, 75, 100, 150, 200, 250, 500];

type Verdict = { state: 'blocked' | 'clear' | 'waiting'; stops: string[]; gaps: boolean };

function check(game: TrackedGame, pc: Pc): Verdict {
  if (game.windows === 'unpublished') return { state: 'waiting', stops: [], gaps: true };
  const stops: string[] = [];
  if (game.windows === '11' && pc.windows === '10') stops.push('Windows');
  if (game.storageGb !== null && game.storageGb > pc.space) stops.push('Space');
  if (game.ssd === 'required' && pc.drive === 'hdd') stops.push('Drive');
  if (game.ramGb !== null && game.ramGb > pc.ram) stops.push('Memory');
  return { state: stops.length ? 'blocked' : 'clear', stops, gaps: game.storageGb === null || game.ramGb === null };
}

/* ------------------------------------------------------------------ */
/* Dates. Built from the ISO text, so no time zone can move a day.     */
/* ------------------------------------------------------------------ */

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const NO_DAY = 'No day yet';

const monthOf = (g: TrackedGame) => (g.date ? MONTHS[Number(g.date.slice(5, 7)) - 1] : NO_DAY);
const shortDay = (iso: string) => `${MONTHS[Number(iso.slice(5, 7)) - 1].slice(0, 3)} ${Number(iso.slice(8, 10))}`;
const longDay = (iso: string) => `${MONTHS[Number(iso.slice(5, 7)) - 1]} ${Number(iso.slice(8, 10))}, ${iso.slice(0, 4)}`;

const GROUPS = [...new Set(trackedGames.map(monthOf))];
const LANES = [
  { key: '11', label: 'Windows 11' },
  { key: '10', label: 'Windows 10 or 11' },
  { key: 'unpublished', label: 'Not published' },
] as const;

const FILTERS = [
  { key: 'all', label: 'All games' },
  { key: '11', label: 'Need Windows 11' },
  { key: '10', label: 'Accept Windows 10' },
  { key: 'unpublished', label: 'Not published yet' },
] as const;
type Filter = (typeof FILTERS)[number]['key'];

const gb = (n: number) => (n < 1 ? `${Math.round(n * 1000)} MB` : `${n} GB`);

const glass =
  'rounded-3xl border border-white/80 bg-white/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_30px_80px_-40px_rgba(15,23,42,0.4)] sm:bg-white/65 sm:backdrop-blur-2xl';

/* ------------------------------------------------------------------ */
/* Small parts                                                         */
/* ------------------------------------------------------------------ */

function Choice<T extends string | number>({
  legend, options, value, onChange, format = String,
}: {
  legend: string;
  options: readonly T[];
  value: T;
  onChange: (v: T) => void;
  format?: (v: T) => string;
}) {
  const name = useId();
  return (
    <fieldset>
      <legend className="text-sm font-medium text-slate-900">{legend}</legend>
      <div className="mt-2 grid auto-cols-fr grid-flow-col gap-1 rounded-xl bg-slate-900/[0.05] p-1">
        {options.map((o) => (
          <label key={o} className="relative">
            <input
              type="radio"
              name={name}
              checked={o === value}
              onChange={() => onChange(o)}
              className="peer absolute inset-0 h-full w-full cursor-pointer opacity-0"
            />
            <span className="block whitespace-nowrap rounded-lg px-2 py-2 text-center text-sm text-slate-600 transition-colors peer-checked:bg-white peer-checked:font-semibold peer-checked:text-slate-900 peer-checked:shadow-sm peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-slate-900">
              {format(o)}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function WindowsTag({ game }: { game: TrackedGame }) {
  if (game.windows === '11') {
    return <span className="inline-block justify-self-start whitespace-nowrap rounded-md bg-slate-900 px-2 py-1 text-xs font-semibold text-white">Windows 11</span>;
  }
  if (game.windows === '10') {
    return <span className="inline-block justify-self-start whitespace-nowrap rounded-md border border-slate-300 bg-white px-2 py-1 text-xs font-medium text-slate-700">Windows 10</span>;
  }
  return <span className="inline-block justify-self-start whitespace-nowrap rounded-md border border-dashed border-slate-400 px-2 py-1 text-xs text-slate-600">Not published</span>;
}

function VerdictText({ verdict }: { verdict: Verdict }) {
  if (verdict.state === 'waiting') return <span className="text-sm text-slate-500">Too early to say</span>;
  if (verdict.state === 'clear') {
    return (
      <span className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-800">
        <Check className="h-4 w-4 shrink-0" aria-hidden="true" />{verdict.gaps ? 'Nothing listed so far' : 'Nothing listed stops it'}
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 text-sm font-medium text-rose-800">
      <X className="h-4 w-4 shrink-0" aria-hidden="true" />{verdict.stops.join(', ')}
    </span>
  );
}

function Fact({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="text-xs text-slate-500">{label}</dt>
      <dd className="mt-0.5 text-sm text-slate-900">{children}</dd>
    </div>
  );
}

const srcLink = 'inline-flex items-center gap-1 font-medium text-slate-900 underline decoration-slate-400 underline-offset-4 hover:decoration-slate-900';

function Row({ game, verdict }: { game: TrackedGame; verdict: Verdict }) {
  return (
    <details id={game.id} className="group scroll-mt-28 border-t border-slate-900/[0.08] first:border-t-0">
      <summary className="grid cursor-pointer list-none grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2 px-4 py-3 transition-colors hover:bg-white/80 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-slate-900 sm:px-6 lg:grid-cols-[4.5rem_minmax(0,1fr)_7.5rem_5rem_5rem_12rem_1.25rem] [&::-webkit-details-marker]:hidden">
        <span className="hidden text-sm tabular-nums text-slate-600 lg:block">{game.date ? shortDay(game.date) : '2027?'}</span>
        <span className="min-w-0">
          <span className="block text-base font-semibold leading-snug text-slate-900">{game.name}</span>
          <span className="mt-0.5 block text-sm text-slate-500">
            <span className="lg:hidden">{game.date ? `${shortDay(game.date)}, ` : ''}</span>
            {game.publisher}
            {game.earlyAccess ? ', early access' : ''}
          </span>
        </span>
        <ChevronDown className="h-5 w-5 text-slate-400 transition-transform group-open:rotate-180 lg:order-last" aria-hidden="true" />
        <span className="col-span-2 flex flex-wrap items-center gap-x-4 gap-y-2 lg:contents">
          <WindowsTag game={game} />
          <span className="text-sm tabular-nums text-slate-700">
            {game.storageGb === null ? <span className="text-slate-400"><span className="lg:hidden">Space </span>TBD</span> : gb(game.storageGb)}
          </span>
          <span className="text-sm tabular-nums text-slate-700">
            {game.ramGb === null ? <span className="text-slate-400"><span className="lg:hidden">Memory </span>TBD</span> : <>{game.ramGb} GB<span className="lg:hidden"> RAM</span></>}
          </span>
          <VerdictText verdict={verdict} />
        </span>
      </summary>

      <div className="px-4 pb-6 sm:px-6 lg:pl-[7rem]">
        {game.note && (
          <p className="max-w-2xl text-[0.9375rem] leading-relaxed text-slate-700">
            {game.note}
            {game.noteSource && (
              <> Source: <a href={game.noteSource.url} target="_blank" rel="noopener noreferrer" className="underline decoration-slate-400 underline-offset-4 hover:decoration-slate-900">{game.noteSource.label}</a>.</>
            )}
          </p>
        )}
        {game.steamId ? (
          <>
            <dl className="mt-4 grid max-w-3xl gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
              <Fact label="Windows line on Steam">{game.windowsText ?? 'Left blank'}</Fact>
              <Fact label="Lowest graphics card">{game.graphics ?? 'Not published'}</Fact>
              <Fact label="Lowest processor">{game.processor ?? 'Not published'}</Fact>
              <Fact label="PC release">{game.date ? longDay(game.date) : game.dateText}</Fact>
              <Fact label="SSD">{game.ssd === 'required' ? 'Required' : game.ssd === 'recommended' ? 'Recommended' : 'Not mentioned'}</Fact>
              <Fact label="Secure Boot or TPM">{game.secureBoot ?? 'Not mentioned'}</Fact>
            </dl>
            <p className="mt-5 text-sm text-slate-600">
              <a href={steamUrl(game.steamId)} target="_blank" rel="noopener noreferrer" className={srcLink}>
                {game.name} on Steam<ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <span className="ml-3">Read on {longDay(game.checkedOn)}</span>
            </p>
          </>
        ) : (
          <p className="mt-4 text-sm text-slate-600">
            <a href="/tools/can-you-run-it/gta-6" className={srcLink}>What Rockstar has published for PC</a>
            <span className="ml-3">Checked on {longDay(game.checkedOn)}</span>
          </p>
        )}
      </div>
    </details>
  );
}

/* ------------------------------------------------------------------ */
/* The tracker                                                         */
/* ------------------------------------------------------------------ */

export default function TrackerClient() {
  const [pc, setPc] = useState<Pc>(DEFAULT_PC);
  const [filter, setFilter] = useState<Filter>('all');
  const [pointed, setPointed] = useState<TrackedGame | null>(null);
  const [copied, setCopied] = useState(false);

  const set = <K extends keyof Pc>(key: K, value: Pc[K]) => {
    setPc((p) => ({ ...p, [key]: value }));
    setCopied(false);
  };

  // A row link (#fable) opens that row. A settings link (#windows=10&space=100) fills in the PC.
  const openRow = useCallback((id: string) => {
    const row = document.getElementById(id);
    if (row instanceof HTMLDetailsElement) {
      row.open = true;
      row.scrollIntoView({ block: 'start' });
    }
  }, []);

  useEffect(() => {
    const apply = () => {
      const q = readUrlParams();
      const ram = Number(q.get('ram'));
      const space = Number(q.get('space'));
      const windows = q.get('windows');
      const drive = q.get('drive');
      setPc((p) => ({
        windows: windows === '10' || windows === '11' ? windows : p.windows,
        ram: RAM_STEPS.includes(ram) ? ram : p.ram,
        space: SPACE_STEPS.includes(space) ? space : p.space,
        drive: drive === 'ssd' || drive === 'hdd' ? drive : p.drive,
      }));
    };
    const openLinked = () => {
      const id = window.location.hash.slice(1);
      if (!trackedGames.some((g) => g.id === id)) return;
      setFilter('all');
      requestAnimationFrame(() => requestAnimationFrame(() => openRow(id)));
    };
    apply();
    openLinked();
    window.addEventListener('hashchange', openLinked);
    const stop = onStateHashChange(apply, 'your-pc');
    return () => {
      window.removeEventListener('hashchange', openLinked);
      stop();
    };
  }, [openRow]);

  const verdicts = useMemo(() => new Map(trackedGames.map((g) => [g.id, check(g, pc)])), [pc]);

  const summary = useMemo(() => {
    const all = [...verdicts.values()];
    const known = all.filter((v) => v.state !== 'waiting');
    const blocked = known.filter((v) => v.state === 'blocked');
    const per = (what: string) => blocked.filter((v) => v.stops.includes(what)).length;
    return {
      known: known.length,
      blocked: blocked.length,
      onlyWindows: blocked.filter((v) => v.stops.length === 1 && v.stops[0] === 'Windows').length,
      parts: ([['Windows', per('Windows')], ['Free space', per('Space')], ['Hard disk', per('Drive')], ['Memory', per('Memory')]] as [string, number][]).filter(([, n]) => n > 0),
    };
  }, [verdicts]);

  const copyLink = async () => {
    const url = `${window.location.origin}${window.location.pathname}#windows=${pc.windows}&ram=${pc.ram}&space=${pc.space}&drive=${pc.drive}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      track('tracker_copy_link', { windows: pc.windows });
    } catch {
      setCopied(false);
    }
  };

  const goTo = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    setFilter('all');
    window.history.replaceState(null, '', `#${id}`);
    // The row may have been filtered out, so wait for it to be back on the page.
    requestAnimationFrame(() => requestAnimationFrame(() => openRow(id)));
  };

  const shown = trackedGames.filter((g) => filter === 'all' || g.windows === filter);

  return (
    <>
      <section id="your-pc" aria-labelledby="your-pc-title" className={`${glass} scroll-mt-24`}>
        <div className="grid lg:grid-cols-[21rem_1fr]">
          <div className="border-b border-slate-900/[0.07] p-5 sm:p-7 lg:border-b-0 lg:border-r">
            <h2 id="your-pc-title" className="text-xl font-semibold text-slate-900">What stops your PC?</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
              Set the four things people forget to check. The squares and the list below follow.
            </p>
            <div className="mt-6 space-y-6">
              <Choice legend="Windows" options={['10', '11'] as const} value={pc.windows} onChange={(v) => set('windows', v)} format={(v) => `Windows ${v}`} />
              <Choice legend="Memory" options={RAM_STEPS} value={pc.ram} onChange={(v) => set('ram', v)} format={(v) => `${v} GB`} />
              <div>
                <label htmlFor="tracker-space" className="flex items-baseline justify-between text-sm font-medium text-slate-900">
                  Free space
                  <output htmlFor="tracker-space" className="tabular-nums">{pc.space === 500 ? '500 GB or more' : `${pc.space} GB`}</output>
                </label>
                <input
                  id="tracker-space"
                  type="range"
                  min={0}
                  max={SPACE_STEPS.length - 1}
                  step={1}
                  value={SPACE_STEPS.indexOf(pc.space)}
                  aria-valuetext={`${pc.space} gigabytes`}
                  onChange={(e) => set('space', SPACE_STEPS[Number(e.target.value)])}
                  className="mt-3 h-6 w-full cursor-pointer accent-slate-900"
                />
              </div>
              <Choice legend="Drive" options={['ssd', 'hdd'] as const} value={pc.drive} onChange={(v) => set('drive', v)} format={(v) => (v === 'ssd' ? 'SSD' : 'Hard disk')} />
            </div>
          </div>

          <div className="min-w-0 p-5 sm:p-7">
            <div aria-live="polite">
              <p className="text-2xl font-semibold leading-tight tracking-tight text-slate-900 sm:text-3xl">
                {summary.blocked === 0
                  ? `Nothing listed stops this PC in any of the ${summary.known} games.`
                  : `${summary.blocked} of ${summary.known} games ask for something this PC does not have.`}
              </p>
              {summary.parts.length > 0 && (
                <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-slate-600">
                  {summary.parts.map(([what, n]) => (
                    <li key={what}>{what} stops <span className="font-semibold tabular-nums text-slate-900">{n}</span></li>
                  ))}
                </ul>
              )}
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {summary.onlyWindows > 0 && `If your PC can take Windows 11, moving to it clears ${summary.onlyWindows} of them. `}
                Your graphics card and processor still have to pass. This only covers the other lines on the store page.
              </p>
            </div>

            {/* One square per game. Months run across on a wide screen and down on a phone. */}
            <div className="mt-7 grid grid-cols-[3rem_repeat(3,minmax(0,1fr))] gap-x-2 gap-y-px md:grid-cols-[6.5rem_repeat(var(--months),minmax(0,1fr))] md:gap-x-1.5 md:gap-y-3" style={{ '--months': GROUPS.length } as React.CSSProperties}>
              {LANES.map((lane, l) => (
                <p key={lane.key} style={{ '--l': l + 2 } as React.CSSProperties} className="col-start-[var(--l)] row-start-1 pb-1.5 text-[0.6875rem] font-medium leading-tight text-slate-600 md:col-start-1 md:row-start-[var(--l)] md:self-start md:pb-0 md:pt-1.5 md:text-xs">
                  {lane.label}
                </p>
              ))}
              {GROUPS.map((month, m) => (
                <p key={month} style={{ '--m': m + 2 } as React.CSSProperties} className="col-start-1 row-start-[var(--m)] pt-2 text-[0.6875rem] leading-tight text-slate-500 md:col-start-[var(--m)] md:row-start-1 md:pt-0 md:text-xs">
                  {month === NO_DAY ? 'No day' : month.slice(0, 3)}
                </p>
              ))}
              {LANES.flatMap((lane, l) =>
                GROUPS.map((month, m) => (
                  <div
                    key={`${lane.key}${month}`}
                    style={{ '--l': l + 2, '--m': m + 2 } as React.CSSProperties}
                    className="col-start-[var(--l)] row-start-[var(--m)] flex min-h-8 flex-wrap content-start gap-1 border-t border-slate-900/[0.07] py-1 md:col-start-[var(--m)] md:row-start-[var(--l)] md:min-h-14 md:border-t-0 md:border-l md:py-0 md:pl-1.5"
                  >
                    {trackedGames.filter((g) => g.windows === lane.key && monthOf(g) === month).map((g) => {
                      const v = verdicts.get(g.id)!;
                      const look =
                        v.state === 'blocked' ? 'bg-rose-700 text-white'
                        : v.state === 'clear' ? 'bg-emerald-100 text-emerald-900 ring-1 ring-inset ring-emerald-700/40'
                        : 'border border-dashed border-slate-400 bg-white text-slate-500';
                      const says = v.state === 'blocked' ? `stopped by ${v.stops.join(', ').toLowerCase().replace('windows', 'Windows')}` : v.state === 'clear' ? 'nothing listed stops it' : 'requirements not published';
                      return (
                        <a
                          key={g.id}
                          href={`#${g.id}`}
                          onClick={(e) => goTo(e, g.id)}
                          onMouseEnter={() => setPointed(g)}
                          onFocus={() => setPointed(g)}
                          aria-label={`${g.name}, ${g.date ? shortDay(g.date) : 'no day yet'}: ${says}`}
                          className={`flex h-6 w-6 items-center justify-center rounded-[5px] transition-transform hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 motion-reduce:transition-none ${look}`}
                        >
                          {v.state === 'blocked' && <X className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" />}
                          {v.state === 'clear' && <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" />}
                        </a>
                      );
                    })}
                  </div>
                )),
              )}
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-900/[0.07] pt-4">
              <p className="min-h-5 text-sm text-slate-600" aria-hidden="true">
                {pointed
                  ? <><span className="font-semibold text-slate-900">{pointed.name}</span>, {pointed.date ? shortDay(pointed.date) : 'no day yet'}</>
                  : 'Each square is one game. Pick one to open it in the list.'}
              </p>
              <button type="button" onClick={copyLink} className="inline-flex items-center gap-1.5 rounded-lg border border-slate-900/15 bg-white px-3 py-2 text-sm font-medium text-slate-800 transition-colors hover:border-slate-900/40">
                {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Link2 className="h-4 w-4" aria-hidden="true" />}
                <span aria-live="polite">{copied ? 'Link copied' : 'Copy a link to this check'}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <section id="games" aria-labelledby="games-title" className="mt-16 scroll-mt-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="games-title" className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">Every 2027 game we track, by release date</h2>
          <div role="group" aria-label="Show" className="-mx-1 flex flex-wrap gap-1">
            {FILTERS.map((f) => (
              <button
                key={f.key}
                type="button"
                aria-pressed={filter === f.key}
                onClick={() => setFilter(f.key)}
                className={`rounded-lg px-3 py-2 text-sm transition-colors ${filter === f.key ? 'bg-slate-900 font-semibold text-white' : 'text-slate-600 hover:bg-slate-900/[0.06] hover:text-slate-900'}`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 overflow-clip rounded-3xl border border-slate-900/[0.08] bg-white/70">
          <div aria-hidden="true" className="hidden grid-cols-[4.5rem_minmax(0,1fr)_7.5rem_5rem_5rem_12rem_1.25rem] gap-x-4 border-b border-slate-900/[0.08] px-6 py-3 text-xs text-slate-500 lg:grid">
            <span>PC date</span><span>Game</span><span>Lowest Windows</span><span>Space</span><span>Memory</span><span>What stops your PC</span><span />
          </div>
          {GROUPS.map((month) => {
            const rows = shown.filter((g) => monthOf(g) === month);
            if (rows.length === 0) return null;
            return (
              <div key={month}>
                <h3 className="border-y border-slate-900/[0.08] bg-slate-900/[0.035] px-4 py-2 text-sm font-semibold text-slate-700 first:border-t-0 sm:px-6">
                  {month === NO_DAY ? month : `${month} 2027`}
                </h3>
                {rows.map((g) => <Row key={g.id} game={g} verdict={verdicts.get(g.id)!} />)}
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
