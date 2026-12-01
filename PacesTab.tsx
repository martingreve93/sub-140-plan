"use client";

import { useState } from "react";
import { EVENTS, type PlanEvent } from "@/data";
import { dateOf, fmtLong } from "@/lib/dates";
import {
  autoColon,
  DEFAULT_5K,
  evenSplits,
  formatClock,
  formatPace,
  GOALS,
  HM_KM,
  isValidFiveK,
  negativeSplits,
  parseTime,
  predict,
  requiredFiveK,
  zoneText,
  zonesFor,
} from "@/lib/paceEngine";
import { setFiveK, setResult, type PlanState } from "@/lib/store";

const CARD = "rounded-2xl border border-line bg-card p-4";
const CHECK_LABELS = ["5 km", "10 km", "15 km", "20 km", "Finish"];
const BASELINE = parseTime(DEFAULT_5K) ?? 1343;

export default function PacesTab({ state }: { state: PlanState }) {
  // While the field is focused we show the draft; zones only move when the draft is a valid 5k time.
  const [draft, setDraft] = useState<string | null>(null);
  const shown = draft ?? state.fiveK;
  const invalid = draft !== null && !isValidFiveK(parseTime(draft));

  const sec = parseTime(state.fiveK) ?? BASELINE;
  const zones = zonesFor(state.fiveK);
  const list = Object.values(zones);
  const pred = predict(sec);

  const onChange = (raw: string) => {
    const next = autoColon(raw);
    setDraft(next);
    if (isValidFiveK(parseTime(next))) setFiveK(next);
  };

  return (
    <div className="space-y-3">
      <h2 className="sr-only">Paces and races</h2>

      <section className={CARD}>
        <h3 className="eyebrow">Live 5k pace recalculator</h3>
        <label className="mt-2 block">
          <span className="text-sm font-medium">Current Parkrun 5k time</span>
          <span className="mt-1 flex items-center gap-3">
            <input
              className="field w-40 text-center font-display font-bold"
              style={{ fontSize: 40, height: 68, lineHeight: 1 }}
              inputMode="numeric"
              autoComplete="off"
              value={shown}
              aria-invalid={invalid}
              aria-describedby="fivek-help"
              onChange={(e) => onChange(e.target.value)}
              onBlur={() => setDraft(null)}
            />
            <span className="text-sm leading-snug text-muted">
              <strong className="block font-display text-2xl font-bold leading-none text-ink tabular-nums">
                {formatPace(Math.floor(sec / 5))}/km
              </strong>
              5k race pace
            </span>
          </span>
        </label>
        <p id="fivek-help" className={`mt-2 text-sm leading-snug ${invalid ? "font-medium text-flag" : "text-muted"}`} role={invalid ? "alert" : undefined}>
          {invalid
            ? `Enter a 5k between 14:00 and 45:00 (digits only, e.g. 2140 → 21:40). Zones stay on ${state.fiveK} until then.`
            : "Type digits only — 2140 becomes 21:40. Every pace badge across all 23 weeks recalculates instantly."}
        </p>
        {state.fiveK !== DEFAULT_5K && (
          <button
            type="button"
            className="btn mt-3"
            onClick={() => {
              setDraft(null);
              setFiveK(DEFAULT_5K);
            }}
          >
            Reset to {DEFAULT_5K} baseline
          </button>
        )}

        <dl className="mt-4 grid grid-cols-3 gap-2 text-center">
          {[
            ["10k equivalent", formatClock(pred.tenK)],
            ["Half equivalent", formatClock(pred.half)],
            ["Half pace", `${formatPace(pred.halfPace)}/km`],
          ].map(([label, value]) => (
            <div key={label} className="rounded-xl bg-paper px-1 py-2.5">
              <dd className="font-display text-[22px] font-bold leading-none tabular-nums">{value}</dd>
              <dt className="mt-1 text-[11px] font-medium text-muted">{label}</dt>
            </div>
          ))}
        </dl>

        <h4 className="eyebrow mt-4">Goal readiness from this 5k</h4>
        <ul className="mt-1 divide-y divide-line">
          {GOALS.map((g) => {
            const need = requiredFiveK(g.sec);
            const gap = Math.ceil(sec - need);
            return (
              <li key={g.id} className="flex items-center justify-between gap-3 py-2.5">
                <div className="min-w-0">
                  <p className="font-semibold">
                    {g.label} · {g.name}
                  </p>
                  <p className="text-sm text-muted tabular-nums">
                    {formatPace(g.sec / HM_KM)}/km · needs a 5k of about {formatClock(need)}
                  </p>
                </div>
                <span className={`chip shrink-0 ${gap <= 0 ? "bg-accent text-white" : "bg-paper text-ink-soft"}`}>
                  {gap <= 0 ? "In range ✓" : `${gap} s to find`}
                </span>
              </li>
            );
          })}
        </ul>
        <p className="mt-2 text-sm leading-snug text-muted">
          Equivalents use the Riegel formula. Your September half (1:50:30, closing at 5:00/km and strong) was a pacing problem, not a
          fitness ceiling — the 5k says so.
        </p>
      </section>

      <section className={CARD}>
        <h3 className="eyebrow">Five training zones</h3>
        <ul className="mt-1 divide-y divide-line">
          {list
            .filter((z) => z.core)
            .map((z) => (
              <li key={z.key} className="flex items-start justify-between gap-3 py-3">
                <div className="min-w-0">
                  <p className="font-semibold leading-snug">
                    {z.name} <span className="ml-1 whitespace-nowrap text-xs font-medium text-muted">{z.rpe}</span>
                  </p>
                  <p className="mt-0.5 text-sm leading-snug text-muted">{z.cue}</p>
                </div>
                <p className="shrink-0 text-right">
                  <span className={`pace pace-${z.tone} font-display`} style={{ fontSize: 20 }}>
                    {zoneText(z)}
                  </span>
                  <span className="mt-0.5 block text-xs text-muted">per km</span>
                </p>
              </li>
            ))}
        </ul>

        <h4 className="eyebrow mt-3">Supporting paces</h4>
        <dl className="mt-2 grid grid-cols-2 gap-2">
          {list
            .filter((z) => !z.core)
            .map((z) => (
              <div key={z.key} className="flex items-center justify-between gap-2 rounded-xl bg-paper px-3 py-2.5">
                <dt className="text-sm font-medium leading-tight">{z.name}</dt>
                <dd className={`pace pace-${z.tone} shrink-0`}>{zoneText(z)}</dd>
              </div>
            ))}
        </dl>
        <p className="mt-3 text-sm leading-snug text-muted">
          Winter rule: in strong headwind, sleet or on ice, run the effort (RPE) in the left column and let the pace be whatever it is.
        </p>
      </section>

      <section className={CARD}>
        <h3 className="eyebrow">Parkrun tests &amp; race log</h3>
        <ul className="mt-1 divide-y divide-line">
          {EVENTS.map((ev) => (
            <EventRow key={ev.id} ev={ev} value={state.results[ev.id] ?? ""} currentFiveK={state.fiveK} />
          ))}
        </ul>
      </section>

      <section className={CARD}>
        <h3 className="eyebrow">B-Race target splits · Sun 7 Mar 2027</h3>
        <p className="mt-1 text-sm leading-snug text-muted">
          Even pace inside the 4:50–4:54/km window. Never ahead of the “fastest allowed” column before 16 km.
        </p>
        <SplitTable
          head={["Ceiling 4:54/km", "Fastest allowed 4:50/km"]}
          columns={[evenSplits(294), evenSplits(290)]}
        />
      </section>

      <section className={CARD}>
        <h3 className="eyebrow">A-Race target splits · Sun 9 May 2027</h3>
        <p className="mt-1 text-sm leading-snug text-muted">
          Controlled negative split: first 5 km 3 s/km slower than goal pace, 5–15 km on pace, then repay the 15 s over the last 6.1 km.
        </p>
        <SplitTable head={GOALS.map((g) => `${g.label} ${g.name.replace("PB ", "")}`)} columns={GOALS.map((g) => negativeSplits(g.sec).splits)} />
        <h4 className="eyebrow mt-4">Pace by segment</h4>
        <div className="mt-2 overflow-x-auto">
          <table className="w-full text-left text-[15px] tabular-nums">
            <thead>
              <tr className="text-xs text-muted">
                <th scope="col" className="py-1.5 pr-2 font-medium">
                  Segment
                </th>
                {GOALS.map((g) => (
                  <th key={g.id} scope="col" className="px-1 py-1.5 text-right font-medium">
                    {g.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {["Km 0–5", "Km 5–15", "Km 15–21.1"].map((label, i) => (
                <tr key={label} className="border-t border-line">
                  <th scope="row" className="py-2 pr-2 font-medium">
                    {label}
                  </th>
                  {GOALS.map((g) => (
                    <td key={g.id} className="px-1 py-2 text-right font-semibold">
                      {formatPace(negativeSplits(g.sec).paces[i] ?? 0)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

function SplitTable({ head, columns }: { head: string[]; columns: number[][] }) {
  return (
    <div className="mt-3 overflow-x-auto">
      <table className="w-full text-left text-[15px] tabular-nums">
        <thead>
          <tr className="text-xs text-muted">
            <th scope="col" className="py-1.5 pr-2 font-medium">
              Checkpoint
            </th>
            {head.map((h) => (
              <th key={h} scope="col" className="px-1 py-1.5 text-right font-medium leading-tight">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {CHECK_LABELS.map((label, row) => (
            <tr key={label} className={`border-t border-line ${row === CHECK_LABELS.length - 1 ? "font-display text-lg font-bold" : ""}`}>
              <th scope="row" className="py-2 pr-2 font-medium">
                {label}
              </th>
              {columns.map((col, c) => (
                <td key={c} className="px-1 py-2 text-right font-semibold">
                  {formatClock(col[row] ?? 0)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function EventRow({ ev, value, currentFiveK }: { ev: PlanEvent; value: string; currentFiveK: string }) {
  const sec = parseTime(value);
  const parkrun = ev.kind === "parkrun";
  const valid = parkrun ? isValidFiveK(sec) : sec !== null && sec >= 3600 && sec <= 3 * 3600;
  const inUse = parkrun && value === currentFiveK;

  let verdict: string | null = null;
  if (valid && sec !== null) {
    if (parkrun) {
      const delta = sec - BASELINE;
      const vs = delta === 0 ? "level with" : `${Math.abs(delta)} s ${delta < 0 ? "faster than" : "slower than"}`;
      verdict = `${formatPace(sec / 5)}/km · ${vs} the 22:23 baseline · predicts a ${formatClock(predict(sec).half)} half.`;
      if (ev.id === "parkrun3") {
        verdict +=
          sec <= 1305
            ? " Sub-1:40 validated — race the A-goal at 4:44/km."
            : sec <= 1330
              ? " Close: target 1:41–1:42 (4:48–4:50/km) and let the last 5 km decide."
              : " Commit to the B-goal at 4:54/km and execute it perfectly.";
      }
    } else {
      verdict = `${formatPace(sec / HM_KM)}/km average.`;
      if (ev.id === "brace") {
        verdict +=
          sec < 6118
            ? " Faster than the plan — check that no kilometre before 16 km was under 4:50."
            : sec <= 6210
              ? " Inside the 4:50–4:54 window. Executed."
              : " Outside the window — note wind and pacing in the Week 14 log.";
      } else {
        const hit = GOALS.find((g) => (g.id === "C" ? sec < g.sec : sec <= g.sec));
        verdict += hit ? ` ${hit.label} achieved: ${hit.name}.` : " Outside the goal ladder today — the fitness is still yours.";
      }
    }
  }

  return (
    <li className="py-3">
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="font-semibold leading-snug">{ev.name}</p>
          <p className="text-sm text-muted">
            {fmtLong(dateOf(ev.week, ev.day))} · Week {ev.week}
          </p>
        </div>
        <label className="shrink-0">
          <span className="sr-only">{ev.name} result</span>
          <input
            className="field w-[104px] text-center font-semibold"
            inputMode="numeric"
            autoComplete="off"
            placeholder={parkrun ? "mm:ss" : "h:mm:ss"}
            value={value}
            aria-invalid={value !== "" && !valid}
            onChange={(e) => setResult(ev.id, autoColon(e.target.value))}
          />
        </label>
      </div>
      <p className="mt-1 text-sm leading-snug text-muted">{verdict ?? ev.purpose}</p>
      {value !== "" && !valid && (
        <p className="mt-1 text-sm font-medium text-flag">
          {parkrun ? "Enter a 5k time as digits, e.g. 2140 for 21:40." : "Enter the finish time as digits, e.g. 14230 for 1:42:30."}
        </p>
      )}
      {parkrun && valid && (
        <button type="button" className={`btn mt-2 ${inUse ? "" : "btn-primary"}`} disabled={inUse} onClick={() => setFiveK(value)}>
          {inUse ? "Zones use this time ✓" : "Use for zones"}
        </button>
      )}
    </li>
  );
}
