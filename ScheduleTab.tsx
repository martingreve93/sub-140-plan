"use client";

import type { ReactNode } from "react";
import { EVENTS, PHASES } from "@/data";
import { SEASONS, seasonOf } from "@/data/helpers";
import { STRENGTH } from "@/data/strength";
import type { SessionType, StrengthId, Week } from "@/data/types";
import { canMakeEasy, isTrainable, type AdaptedSession, type AdaptedWeek } from "@/lib/adaptiveEngine";
import { dateOf, dayName, weekRange, type PlanPosition } from "@/lib/dates";
import { fmtKm } from "@/lib/format";
import { autoColon, formatPace, parseTime } from "@/lib/paceEngine";
import { setLog, setStatus, type DayLog, type PlanState } from "@/lib/store";
import { PaceText } from "./PaceText";

export type Filter = "all" | "p1" | "p2" | "p3" | "taper" | "events";

export const FILTERS: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "p1", label: "Phase 1" },
  { id: "p2", label: "Phase 2" },
  { id: "p3", label: "Phase 3" },
  { id: "taper", label: "Taper" },
  { id: "events", label: "🏆 Races/Tests" },
];

const FILTER_PHASE: Record<Exclude<Filter, "all" | "events">, number> = { p1: 1, p2: 2, p3: 3, taper: 4 };

export function matchesFilter(filter: Filter, week: Week): boolean {
  if (filter === "all") return true;
  if (filter === "events") return Boolean(week.eventId);
  return week.phase === FILTER_PHASE[filter];
}

const TYPE_LABEL: Record<SessionType, string> = {
  strength: "Strength",
  quality: "Quality run",
  functional: "Functional class",
  easy: "Easy run",
  long: "Long run",
  social: "Social run",
  rest: "Rest",
  medical: "Medical rest",
  test: "5k test",
  race: "Race",
};

const RUN_TYPES: SessionType[] = ["quality", "easy", "long", "social", "test", "race"];

interface Props {
  weeks: AdaptedWeek[];
  filter: Filter;
  now: PlanPosition;
  state: PlanState;
  openWeeks: Record<number, boolean>;
  openDays: Record<string, boolean>;
  onToggleWeek: (week: number, open: boolean) => void;
  onToggleDay: (id: string, open: boolean) => void;
  onOpenStrength: (id: StrengthId) => void;
}

export default function ScheduleTab({ weeks, filter, now, state, openWeeks, openDays, onToggleWeek, onToggleDay, onOpenStrength }: Props) {
  const shown = weeks.filter((aw) => matchesFilter(filter, aw.week));
  const known = now.phase !== "unknown";

  return (
    <div>
      <h2 className="sr-only">Schedule</h2>
      <p className="px-1 text-sm text-muted">
        {shown.length === weeks.length ? "All 23 weeks" : `${shown.length} of 23 weeks`} · tap a week, then a day, and check in
        when it is done. The plan adapts to what you actually did.
      </p>

      <div className="mt-3 space-y-3">
        {shown.map((aw) => {
          const current = known && aw.week.n === now.week;
          const open = openWeeks[aw.week.n] ?? current;
          return (
            <WeekCard
              key={aw.week.n}
              aw={aw}
              open={open}
              current={current}
              todayIndex={current && now.phase === "live" ? now.day : -1}
              logs={state.logs}
              openDays={openDays}
              onToggle={(next) => onToggleWeek(aw.week.n, next)}
              onToggleDay={onToggleDay}
              onOpenStrength={onOpenStrength}
            />
          );
        })}
      </div>
    </div>
  );
}

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 20 20"
      className={`h-5 w-5 shrink-0 text-muted transition-transform ${open ? "rotate-180" : ""}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 8l5 5 5-5" />
    </svg>
  );
}

interface WeekCardProps {
  aw: AdaptedWeek;
  open: boolean;
  current: boolean;
  todayIndex: number;
  logs: Record<string, DayLog>;
  openDays: Record<string, boolean>;
  onToggle: (open: boolean) => void;
  onToggleDay: (id: string, open: boolean) => void;
  onOpenStrength: (id: StrengthId) => void;
}

function WeekCard({ aw, open, current, todayIndex, logs, openDays, onToggle, onToggleDay, onOpenStrength }: WeekCardProps) {
  const { week, stats, alerts, days } = aw;
  const season = SEASONS[seasonOf(week.n)];
  const event = week.eventId ? EVENTS.find((e) => e.id === week.eventId) : undefined;
  const changed = Math.abs(stats.targetKm - stats.plannedKm) > 0.05;

  return (
    <section
      id={`week-${week.n}`}
      className={`overflow-hidden rounded-2xl border bg-card ${current ? "border-ink shadow-[0_0_0_1px_var(--color-ink)]" : "border-line"}`}
    >
      <h3>
        <button type="button" aria-expanded={open} onClick={() => onToggle(!open)} className="block w-full p-4 text-left">
          <span className="flex items-baseline justify-between gap-3">
            <span className="eyebrow">
              Week {week.n} · {weekRange(week.n)}
            </span>
            <span className="shrink-0 font-display text-[26px] font-bold leading-none tabular-nums">
              {fmtKm(stats.targetKm)}
              <span className="ml-1 text-sm font-semibold text-muted">km</span>
            </span>
          </span>
          <span className="mt-1 block text-lg font-semibold leading-tight">{week.title}</span>

          <span className="mt-2.5 flex flex-wrap gap-1.5">
            {current && <span className="chip bg-ink text-white">This week</span>}
            <span className="chip bg-paper text-ink-soft">
              {PHASES[week.phase].short} · {PHASES[week.phase].name}
            </span>
            <span className="chip bg-paper text-ink-soft">{season.tag}</span>
            {week.cutback && <span className="chip bg-accent-soft text-accent">Cutback</span>}
            {event && <span className="chip bg-flag text-white">🏆 {event.name}</span>}
          </span>

          <span className="mt-3 flex items-center justify-between gap-3">
            <span className="flex items-center gap-1.5" aria-hidden>
              {days.map((d) => (
                <DayDot key={d.id} d={d} />
              ))}
            </span>
            <span className="flex items-center gap-2 text-sm text-muted tabular-nums">
              {stats.completed} of {stats.sessions} sessions
              <Chevron open={open} />
            </span>
          </span>
        </button>
      </h3>

      {open && (
        <div className="space-y-3 border-t border-line bg-paper/70 p-3">
          <p className="px-1 text-[15px] leading-relaxed">{week.focus}</p>

          <dl className="grid grid-cols-3 gap-2 text-center">
            <Stat label={changed ? `Target (plan ${fmtKm(stats.plannedKm)})` : "Planned km"} value={fmtKm(stats.targetKm)} />
            <Stat label="At HMP or faster" value={fmtKm(stats.hardKm)} />
            <Stat label="Logged km" value={fmtKm(stats.loggedKm)} />
          </dl>

          <details className="rounded-xl border border-line bg-card">
            <summary className="flex min-h-12 cursor-pointer items-center justify-between gap-3 px-3 py-2">
              <span className="min-w-0">
                <span className="block text-sm font-semibold">{season.tag} weather guidance</span>
                <span className="block text-xs text-muted">{season.temp}</span>
              </span>
              <span className="details-chevron">
                <Chevron open={false} />
              </span>
            </summary>
            <ul className="space-y-2 border-t border-line px-3 py-3 text-sm leading-snug">
              {season.guidance.map((g) => (
                <li key={g} className="flex gap-2.5">
                  <span aria-hidden className="mt-[0.45em] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  <span>{g}</span>
                </li>
              ))}
            </ul>
          </details>

          {alerts.map((a) => (
            <div
              key={a.title}
              role="status"
              className={`rounded-xl border p-3 text-sm leading-snug ${
                a.tone === "warn" ? "border-amber/30 bg-amber-soft text-amber" : "border-accent/25 bg-accent-soft text-ink"
              }`}
            >
              <p className="font-semibold">
                {a.tone === "warn" ? "⚠️ " : "↻ "}
                {a.title}
              </p>
              <p className="mt-1">{a.body}</p>
            </div>
          ))}

          <div className="space-y-2">
            {days.map((d) => (
              <DayCard
                key={d.id}
                d={d}
                week={week.n}
                today={d.day === todayIndex}
                open={openDays[d.id] ?? d.day === todayIndex}
                log={logs[d.id] ?? {}}
                onToggle={(next) => onToggleDay(d.id, next)}
                onOpenStrength={onOpenStrength}
              />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-line bg-card px-1 py-2">
      <dd className="font-display text-2xl font-bold leading-none tabular-nums">{value}</dd>
      <dt className="mt-1 text-[11px] font-medium leading-tight text-muted">{label}</dt>
    </div>
  );
}

function DayDot({ d }: { d: AdaptedSession }) {
  if (!isTrainable(d)) return <span className="h-[3px] w-3 rounded-full bg-line" />;
  const base = `t-${d.type} h-3 w-3 rounded-full`;
  if (d.status === "done") return <span className={`${base} bg-accent`} />;
  if (d.status === "easy") return <span className={`${base} bg-[#7fc49b]`} />;
  if (d.status === "rest") return <span className={`${base} border-2 border-dashed border-muted`} />;
  return <span className={base} style={{ border: "2px solid var(--td)" }} />;
}

interface DayCardProps {
  d: AdaptedSession;
  week: number;
  today: boolean;
  open: boolean;
  log: DayLog;
  onToggle: (open: boolean) => void;
  onOpenStrength: (id: StrengthId) => void;
}

function DayCard({ d, week, today, open, log, onToggle, onOpenStrength }: DayCardProps) {
  const date = dateOf(week, d.day);
  const skipped = d.status === "rest";

  return (
    <article className={`t-${d.type} overflow-hidden rounded-xl border bg-card ${today ? "border-ink" : "border-line"}`}>
      <h4>
        <button type="button" aria-expanded={open} onClick={() => onToggle(!open)} className="flex w-full items-center gap-3 p-3 text-left">
          <span className="flex w-10 shrink-0 flex-col items-center">
            <span className={`text-[11px] font-semibold uppercase tracking-wide ${today ? "text-flag" : "text-muted"}`}>
              {today ? "Today" : dayName(d.day)}
            </span>
            <span className="font-display text-[26px] font-bold leading-none tabular-nums">{date.getDate()}</span>
          </span>

          <span className="min-w-0 flex-1">
            <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <span className="chip type-chip">{TYPE_LABEL[d.type]}</span>
              {d.subtitle && <span className="text-xs font-medium text-muted">{d.subtitle}</span>}
            </span>
            <span className={`mt-1 block text-[15px] font-semibold leading-snug ${skipped ? "text-muted line-through" : ""}`}>
              {d.title}
            </span>
            {(d.adapted || d.status) && (
              <span className="mt-1.5 flex flex-wrap gap-1.5">
                {d.status === "done" && <span className="chip bg-accent text-white">✅ Done</span>}
                {d.status === "easy" && <span className="chip bg-[#ddf0e3] text-[#174f2f]">🟢 Made easy</span>}
                {skipped && <span className="chip bg-ink-soft text-white">🛋️ Unscheduled rest</span>}
                {d.adapted && d.adapted.kind !== "easy" && <span className="chip bg-amber-soft text-amber">↻ {d.adapted.label}</span>}
              </span>
            )}
          </span>

          <span className="flex shrink-0 items-center gap-1.5">
            {d.km > 0 && (
              <span className={`font-display text-xl font-bold leading-none tabular-nums ${skipped ? "text-muted line-through" : ""}`}>
                {fmtKm(d.km)}
                <span className="ml-0.5 text-xs font-semibold text-muted">km</span>
              </span>
            )}
            <Chevron open={open} />
          </span>
        </button>
      </h4>

      {open && <DayDetails d={d} log={log} onOpenStrength={onOpenStrength} />}
    </article>
  );
}

function PartHeading({ n, children }: { n?: number; children: ReactNode }) {
  return (
    <h5 className="flex items-center gap-2 font-display text-[15px] font-semibold uppercase tracking-[0.08em]">
      {n && (
        <span aria-hidden className="type-chip inline-flex h-6 w-6 items-center justify-center rounded-full text-sm tracking-normal">
          {n}
        </span>
      )}
      {children}
    </h5>
  );
}

function Lines({ lines }: { lines: string[] }) {
  return (
    <ul className="mt-2 space-y-1.5">
      {lines.map((line, i) => (
        <li key={i} className="flex gap-2.5 text-[15px] leading-snug">
          <span aria-hidden className="mt-[0.5em] h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: "var(--td)" }} />
          <span className="min-w-0">
            <PaceText text={line} />
          </span>
        </li>
      ))}
    </ul>
  );
}

function DayDetails({ d, log, onOpenStrength }: { d: AdaptedSession; log: DayLog; onOpenStrength: (id: StrengthId) => void }) {
  const isRun = RUN_TYPES.includes(d.type);
  const trainable = isTrainable(d);

  return (
    <div className="space-y-4 border-t border-line px-3 pb-3 pt-3">
      {RUN_TYPES.includes(d.type) && (d.wuKm !== undefined || d.cdKm !== undefined) && <DistanceCheck d={d} />}
      {d.load && (
        <div>
          <PartHeading>This week’s loads</PartHeading>
          <Lines lines={d.load} />
        </div>
      )}

      {d.strengthId && (
        <div>
          <PartHeading>Session structure · {STRENGTH[d.strengthId].minutes} min</PartHeading>
          <ol className="mt-2 space-y-1.5">
            {STRENGTH[d.strengthId].blocks.map((b) => (
              <li key={b.title} className="rounded-lg bg-paper px-3 py-2">
                <p className="flex justify-between gap-3 text-sm font-semibold">
                  <span>{b.title}</span>
                  <span className="shrink-0 text-muted tabular-nums">{b.minutes} min</span>
                </p>
                <p className="mt-0.5 text-sm leading-snug text-muted">{b.items.map((it) => it.name).join(" · ")}</p>
              </li>
            ))}
          </ol>
          <button type="button" className="btn mt-2 w-full" onClick={() => d.strengthId && onOpenStrength(d.strengthId)}>
            Open full guide &amp; checklist →
          </button>
        </div>
      )}

      {isRun && d.warmup && (
        <div>
          <PartHeading n={1}>Warm-up</PartHeading>
          <Lines lines={d.warmup} />
        </div>
      )}
      {d.main && (
        <div>
          <PartHeading n={isRun ? 2 : undefined}>{isRun ? "Main workout" : "Session"}</PartHeading>
          <Lines lines={d.main} />
        </div>
      )}
      {isRun && d.cooldown && (
        <div>
          <PartHeading n={3}>Cool-down</PartHeading>
          <Lines lines={d.cooldown} />
        </div>
      )}

      {d.fuel && (
        <div className="rounded-xl border border-amber/30 bg-amber-soft p-3 text-amber">
          <h5 className="font-display text-[15px] font-semibold uppercase tracking-[0.08em]">⛽ Mandatory fuel &amp; hydration</h5>
          <ul className="mt-2 space-y-1.5 text-sm leading-snug">
            {d.fuel.map((f) => (
              <li key={f} className="flex gap-2.5">
                <span aria-hidden className="mt-[0.45em] h-1.5 w-1.5 shrink-0 rounded-full bg-amber" />
                <span>{f}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {d.notes && d.notes.length > 0 && (
        <div>
          <PartHeading>Coach notes</PartHeading>
          <Lines lines={d.notes} />
        </div>
      )}

      {trainable && (
        <div className="grid grid-cols-2 gap-2">
          <button type="button" className="btn btn-done" aria-pressed={d.status === "done"} onClick={() => setStatus(d.id, "done")}>
            ✅ Done
          </button>
          {canMakeEasy(d) && (
            <button type="button" className="btn btn-easy" aria-pressed={d.status === "easy"} onClick={() => setStatus(d.id, "easy")}>
              🟢 Made Easy
            </button>
          )}
          <button type="button" className="btn btn-rest" aria-pressed={d.status === "rest"} onClick={() => setStatus(d.id, "rest")}>
            🛋️ Unscheduled Rest
          </button>
          <button type="button" className="btn" disabled={!d.status} onClick={() => setStatus(d.id, null)}>
            Reset
          </button>
        </div>
      )}

      <Logger d={d} log={log} showRunFields={isRun} />
    </div>
  );
}

const f2 = (n: number) => String(Math.round(n * 100) / 100);

/** Makes the arithmetic visible: ① warm-up + ② main + ③ cool-down = the card's total km. */
function DistanceCheck({ d }: { d: AdaptedSession }) {
  const wu = d.wuKm ?? 0;
  const cd = d.cdKm ?? 0;
  const main = Math.round((d.km - wu - cd) * 100) / 100;
  const parts = [
    wu > 0 ? `① Warm-up ${f2(wu)} km` : null,
    `② Main ${f2(main)} km`,
    cd > 0 ? `③ Cool-down ${f2(cd)} km` : null,
  ].filter(Boolean);
  return (
    <div className="rounded-xl bg-paper px-3 py-2.5">
      <p className="eyebrow">Distance check</p>
      <p className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-sm font-medium tabular-nums">
        {parts.map((p) => (
          <span key={p}>{p}</span>
        ))}
        <span className="font-semibold">= {f2(d.km)} km</span>
      </p>
    </div>
  );
}

function Logger({ d, log, showRunFields }: { d: AdaptedSession; log: DayLog; showRunFields: boolean }) {
  const km = parseFloat((log.km ?? "").replace(",", "."));
  const sec = parseTime(log.time ?? "");
  const pace = showRunFields && km > 0 && sec ? formatPace(sec / km) : null;

  return (
    <div className="rounded-xl bg-paper p-3">
      <p className="eyebrow">Notes &amp; split logger</p>
      {showRunFields && (
        <div className="mt-2 grid grid-cols-2 gap-2">
          <label className="block text-sm font-medium">
            Actual km
            <input
              className="field mt-1"
              inputMode="decimal"
              autoComplete="off"
              placeholder={fmtKm(d.km)}
              value={log.km ?? ""}
              onChange={(e) => setLog(d.id, { km: e.target.value.replace(/[^\d.,]/g, "").slice(0, 6) })}
            />
          </label>
          <label className="block text-sm font-medium">
            Total time
            <input
              className="field mt-1"
              inputMode="numeric"
              autoComplete="off"
              placeholder="mm:ss"
              value={log.time ?? ""}
              onChange={(e) => setLog(d.id, { time: autoColon(e.target.value) })}
            />
          </label>
        </div>
      )}
      {pace && (
        <p className="mt-2 text-sm text-muted">
          Average pace <strong className="font-semibold text-ink tabular-nums">{pace}/km</strong>
        </p>
      )}
      <label className="mt-2 block text-sm font-medium">
        {showRunFields ? "Splits & notes" : "Notes"}
        <textarea
          className="field mt-1 leading-snug"
          rows={3}
          maxLength={2000}
          placeholder={
            showRunFields
              ? "Rep splits, RPE, wind, how the knee and shins felt…"
              : d.type === "strength"
                ? "Loads lifted, reps in reserve, anything that felt off…"
                : "How you feel today…"
          }
          value={log.notes ?? ""}
          onChange={(e) => setLog(d.id, { notes: e.target.value })}
        />
      </label>
    </div>
  );
}
