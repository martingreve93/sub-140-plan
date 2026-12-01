"use client";

import { ONE_RM, PREHAB, ROOM_RULES, STRENGTH, STRENGTH_ORDER } from "@/data/strength";
import type { StrengthId } from "@/data/types";
import { clearChecks, toggleCheck, type PlanState } from "@/lib/store";

const CARD = "rounded-2xl border border-line bg-card p-4";
const PCTS = [0.7, 0.8, 0.85];
const plate = (kg: number) => Math.round(kg / 2.5) * 2.5;

const TAG_STYLE: Record<string, string> = {
  ITBS: "bg-[#efe3f8] text-[#6b2fa0]",
  Shin: "bg-[#dde9f7] text-[#164a85]",
  Power: "bg-[#fbe6d6] text-[#94380a]",
  Core: "bg-[#e4e8ec] text-[#33424f]",
};

const PREHAB_BORDER: Record<string, string> = {
  info: "border-l-ink",
  itbs: "border-l-[#6b2fa0]",
  shin: "border-l-[#1d5fa8]",
  rule: "border-l-flag",
};

interface Props {
  state: PlanState;
  selected: StrengthId;
  onSelect: (id: StrengthId) => void;
}

export default function StrengthTab({ state, selected, onSelect }: Props) {
  const session = STRENGTH[selected];
  const keys = session.blocks.flatMap((b, bi) => b.items.map((_, ii) => `${selected}:${bi}:${ii}`));
  const ticked = keys.filter((k) => state.checks[k]).length;

  return (
    <div className="space-y-3">
      <h2 className="sr-only">Strength and prehab</h2>

      <section className={CARD}>
        <h3 className="eyebrow">1RM reference</h3>
        <div className="mt-2 overflow-x-auto">
          <table className="w-full text-left text-[15px] tabular-nums">
            <thead>
              <tr className="text-xs text-muted">
                <th scope="col" className="py-1.5 pr-2 font-medium">
                  Lift
                </th>
                <th scope="col" className="px-1 py-1.5 text-right font-medium">
                  1RM
                </th>
                {PCTS.map((p) => (
                  <th key={p} scope="col" className="px-1 py-1.5 text-right font-medium">
                    {Math.round(p * 100)}%
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ONE_RM.map((r) => (
                <tr key={r.lift} className="border-t border-line">
                  <th scope="row" className="py-2 pr-2 font-medium">
                    {r.lift}
                  </th>
                  <td className="px-1 py-2 text-right font-display text-lg font-bold">{r.kg}</td>
                  {PCTS.map((p) => (
                    <td key={p} className="px-1 py-2 text-right text-muted">
                      {plate(r.kg * p)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-sm leading-snug text-muted">
          All loads in kg, rounded to 2.5 kg plates. Working sets sit at 65–85% with 2–3 reps in reserve (RIR): strong enough to adapt,
          never so heavy that Tuesday’s run pays for it.
        </p>
      </section>

      <section className={CARD}>
        <h3 className="eyebrow">Your gym · 7 × 4 m</h3>
        <ul className="mt-2 space-y-1.5 text-sm leading-snug">
          {ROOM_RULES.map((r) => (
            <li key={r} className="flex gap-2.5">
              <span aria-hidden className="mt-[0.45em] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
              <span>{r}</span>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h3 className="eyebrow px-1">Sessions &amp; checklists</h3>
        <div className="no-scrollbar -mx-3 mt-2 flex gap-2 overflow-x-auto px-3 pb-1" role="group" aria-label="Choose a strength session">
          {STRENGTH_ORDER.map((id) => {
            const active = id === selected;
            return (
              <button
                key={id}
                type="button"
                aria-pressed={active}
                onClick={() => onSelect(id)}
                className={`h-10 shrink-0 rounded-full border px-4 text-sm font-semibold ${
                  active ? "border-ink bg-ink text-white" : "border-line bg-card text-ink-soft"
                }`}
              >
                {STRENGTH[id].short}
              </button>
            );
          })}
        </div>

        <div className={`${CARD} mt-2`}>
          <p className="text-sm font-medium text-accent">{session.when}</p>
          <h4 className="mt-1 text-lg font-semibold leading-tight">{session.name}</h4>
          <p className="mt-1.5 text-[15px] leading-snug text-muted">{session.goal}</p>
          <div className="mt-3 flex items-center justify-between gap-3">
            <p className="text-sm font-medium tabular-nums">
              {session.minutes} min · {ticked} of {keys.length} ticked
            </p>
            <button type="button" className="btn" disabled={ticked === 0} onClick={() => clearChecks(`${selected}:`)}>
              Clear ticks
            </button>
          </div>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-paper" aria-hidden>
            <div className="h-full rounded-full bg-accent transition-[width]" style={{ width: `${keys.length ? (ticked / keys.length) * 100 : 0}%` }} />
          </div>
        </div>

        {session.blocks.map((block, bi) => (
          <div key={block.title} className={`${CARD} mt-2 !pb-1`}>
            <h4 className="flex items-baseline justify-between gap-3 font-display text-[17px] font-semibold uppercase tracking-[0.06em]">
              <span>{block.title}</span>
              <span className="shrink-0 text-sm text-muted tabular-nums">{block.minutes} min</span>
            </h4>
            <ul className="mt-1 divide-y divide-line">
              {block.items.map((item, ii) => {
                const key = `${selected}:${bi}:${ii}`;
                const checked = Boolean(state.checks[key]);
                return (
                  <li key={key}>
                    <label className="flex cursor-pointer gap-3 py-3">
                      <input
                        type="checkbox"
                        className="mt-0.5 h-6 w-6 shrink-0 accent-[#1c6b5f]"
                        checked={checked}
                        onChange={() => toggleCheck(key)}
                      />
                      <span className="min-w-0">
                        <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                          <span className={`font-semibold leading-snug ${checked ? "text-muted line-through" : ""}`}>{item.name}</span>
                          {item.tag && <span className={`chip ${TAG_STYLE[item.tag] ?? ""}`}>{item.tag}</span>}
                        </span>
                        <span className="mt-0.5 block font-semibold text-accent tabular-nums">{item.dose}</span>
                        <span className="mt-0.5 block text-sm leading-snug text-muted">{item.cue}</span>
                      </span>
                    </label>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </section>

      <section>
        <h3 className="eyebrow px-1 pt-2">ITBS &amp; shin prehab protocol</h3>
        <div className="mt-2 space-y-2">
          {PREHAB.map((p) => (
            <div key={p.title} className={`${CARD} border-l-4 ${PREHAB_BORDER[p.tone] ?? ""}`}>
              <h4 className="font-semibold leading-snug">{p.title}</h4>
              <ul className="mt-2 space-y-1.5 text-[15px] leading-snug">
                {p.items.map((it) => (
                  <li key={it} className="flex gap-2.5">
                    <span aria-hidden className="mt-[0.5em] h-1.5 w-1.5 shrink-0 rounded-full bg-ink-soft" />
                    <span>{it}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-3 px-1 text-sm leading-snug text-muted">
          This protocol is training guidance, not a diagnosis. Pain that persists, sharpens or is tender in one small spot on the bone
          needs a physiotherapist or doctor.
        </p>
      </section>
    </div>
  );
}
