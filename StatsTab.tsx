"use client";

import { useState, type ChangeEvent } from "react";
import { PHASES } from "@/data";
import type { Phase } from "@/data/types";
import type { AdaptedWeek } from "@/lib/adaptiveEngine";
import { fmtKm } from "@/lib/format";
import { exportPayload, importState, resetAll, restoreFromCode, useSyncInfo, type PlanState } from "@/lib/store";

const CARD = "rounded-2xl border border-line bg-card p-4";
const AXIS_WEEKS = new Set([1, 6, 10, 14, 18, 23]);

interface Message {
  tone: "ok" | "err";
  text: string;
}

interface Totals {
  sessions: number;
  completed: number;
  done: number;
  easy: number;
  skipped: number;
  planned: number;
  logged: number;
  hard: number;
}

function sum(weeks: AdaptedWeek[]): Totals {
  return weeks.reduce<Totals>(
    (t, w) => ({
      sessions: t.sessions + w.stats.sessions,
      completed: t.completed + w.stats.completed,
      done: t.done + w.stats.done,
      easy: t.easy + w.stats.easy,
      skipped: t.skipped + w.stats.skipped,
      planned: t.planned + w.stats.plannedKm,
      logged: t.logged + w.stats.loggedKm,
      hard: t.hard + w.stats.hardKm,
    }),
    { sessions: 0, completed: 0, done: 0, easy: 0, skipped: 0, planned: 0, logged: 0, hard: 0 },
  );
}

export default function StatsTab({ state, weeks, today }: { state: PlanState; weeks: AdaptedWeek[]; today: string | null }) {
  const sync = useSyncInfo();
  const [msg, setMsg] = useState<Message | null>(null);
  const [pasted, setPasted] = useState("");
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [armed, setArmed] = useState(false);

  const total = sum(weeks);
  const pct = total.sessions ? Math.round((total.completed / total.sessions) * 100) : 0;
  const kmPct = total.planned ? Math.min(100, Math.round((total.logged / total.planned) * 100)) : 0;
  const maxKm = Math.max(...weeks.map((w) => Math.max(w.stats.plannedKm, w.stats.loggedKm)), 1);
  const notesCount = Object.values(state.logs).filter((l) => l.notes).length;

  const onExport = async () => {
    const payload = exportPayload();
    const name = `sub140-backup-${today ?? "plan"}.json`;
    const file = new File([payload], name, { type: "application/json" });
    const touch = window.matchMedia("(pointer: coarse)").matches;
    if (touch && typeof navigator.canShare === "function" && navigator.canShare({ files: [file] })) {
      try {
        await navigator.share({ files: [file], title: "Sub 1:40 backup" });
        setMsg({ tone: "ok", text: "Backup shared — save it to Files or iCloud Drive." });
        return;
      } catch (err) {
        if (err instanceof DOMException && err.name === "AbortError") return;
      }
    }
    const url = URL.createObjectURL(file);
    const a = document.createElement("a");
    a.href = url;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 2000);
    setMsg({ tone: "ok", text: `Saved ${name}.` });
  };

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(exportPayload());
      setMsg({ tone: "ok", text: "Backup JSON copied to the clipboard." });
    } catch {
      setMsg({ tone: "err", text: "Clipboard is blocked here — use Export instead." });
    }
  };

  const restore = (text: string): boolean => {
    try {
      const ok = importState(JSON.parse(text));
      setMsg(
        ok
          ? { tone: "ok", text: "Backup restored. Schedule, logs and pace zones are back." }
          : { tone: "err", text: "That is valid JSON but not a Sub 1:40 backup. Nothing was changed." },
      );
      return ok;
    } catch {
      setMsg({ tone: "err", text: "Could not read that as JSON. Nothing was changed." });
      return false;
    }
  };

  const onFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const input = e.target;
    const file = input.files?.[0];
    if (!file) return;
    const text = await file.text();
    input.value = "";
    restore(text);
  };

  const onRestoreCode = async () => {
    setBusy(true);
    const result = await restoreFromCode(code);
    setBusy(false);
    if (result === "ok") {
      setCode("");
      setMsg({ tone: "ok", text: "Progress restored from the cloud backup. This device now shares that sync code." });
    } else if (result === "invalid") {
      setMsg({ tone: "err", text: "A sync code has 16 characters in four groups, like ABCD-EFGH-JKLM-NPQR." });
    } else if (result === "notfound") {
      setMsg({ tone: "err", text: "No backup exists for that code. Check it on the other device." });
    } else {
      setMsg({ tone: "err", text: "Could not reach the backup server. Check your connection and try again." });
    }
  };

  const syncLine =
    sync.status === "saving"
      ? "Backing up…"
      : sync.status === "saved" && sync.at
        ? `Backed up at ${new Date(sync.at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}`
        : sync.status === "offline"
          ? "Offline — changes are saved on this device and will back up on the next change."
          : sync.code
            ? "Backs up automatically after each change."
            : "A private sync code is created with your first check-in.";

  return (
    <div className="space-y-3">
      <h2 className="sr-only">Stats and backup</h2>

      <section className={CARD}>
        <h3 className="eyebrow">Plan completion</h3>
        <p className="mt-1 flex items-baseline gap-2">
          <span className="font-display text-[56px] font-bold leading-none tabular-nums">{pct}%</span>
          <span className="text-sm text-muted tabular-nums">
            {total.completed} of {total.sessions} sessions
          </span>
        </p>
        <div
          className="mt-3 h-3 overflow-hidden rounded-full bg-paper"
          role="progressbar"
          aria-label="Plan completion"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={pct}
        >
          <div className="h-full rounded-full bg-accent transition-[width]" style={{ width: `${pct}%` }} />
        </div>
        <dl className="mt-4 grid grid-cols-3 gap-2 text-center">
          {[
            ["✅ Done", total.done],
            ["🟢 Made easy", total.easy],
            ["🛋️ Unsched. rest", total.skipped],
          ].map(([label, value]) => (
            <div key={label} className="rounded-xl bg-paper px-1 py-2.5">
              <dd className="font-display text-2xl font-bold leading-none tabular-nums">{value}</dd>
              <dt className="mt-1 text-[11px] font-medium text-muted">{label}</dt>
            </div>
          ))}
        </dl>
      </section>

      <section className={CARD}>
        <h3 className="eyebrow">Kilometres logged</h3>
        <p className="mt-1 flex items-baseline gap-2">
          <span className="font-display text-[44px] font-bold leading-none tabular-nums">{fmtKm(total.logged)}</span>
          <span className="text-sm text-muted tabular-nums">of {fmtKm(total.planned)} km planned</span>
        </p>
        <div className="mt-3 h-2 overflow-hidden rounded-full bg-paper" aria-hidden>
          <div className="h-full rounded-full bg-ink transition-[width]" style={{ width: `${kmPct}%` }} />
        </div>

        <div
          className="mt-5 flex h-28 items-end gap-[3px]"
          role="img"
          aria-label={`Weekly kilometres across 23 weeks. Planned volume peaks at ${fmtKm(maxKm)} km in week 20. Logged so far: ${fmtKm(total.logged)} km.`}
        >
          {weeks.map((w) => (
            <div key={w.week.n} className="relative h-full flex-1">
              <div
                className={`absolute inset-x-0 bottom-0 rounded-t-[3px] ${w.week.eventId ? "bg-flag-soft" : "bg-line"}`}
                style={{ height: `${Math.max(3, (w.stats.plannedKm / maxKm) * 100)}%` }}
              />
              <div
                className={`absolute inset-x-0 bottom-0 rounded-t-[3px] ${w.week.eventId ? "bg-flag" : "bg-accent"}`}
                style={{ height: `${Math.min(100, (w.stats.loggedKm / maxKm) * 100)}%` }}
              />
            </div>
          ))}
        </div>
        <div className="mt-1 flex gap-[3px] text-center text-[10px] font-medium text-muted tabular-nums" aria-hidden>
          {weeks.map((w) => (
            <span key={w.week.n} className="flex-1">
              {AXIS_WEEKS.has(w.week.n) ? w.week.n : ""}
            </span>
          ))}
        </div>
        <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted">
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-line" /> Planned
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-accent" /> Logged
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-flag" /> Test / race week
          </span>
        </p>
        <p className="mt-3 text-sm leading-snug text-muted">
          Logged km uses your “Actual km” entries; a session marked done without one counts at its planned distance. {notesCount} day
          {notesCount === 1 ? "" : "s"} with notes so far.
        </p>
      </section>

      <section className={CARD}>
        <h3 className="eyebrow">By phase</h3>
        <ul className="mt-1 divide-y divide-line">
          {([1, 2, 3, 4] as Phase[]).map((p) => {
            const t = sum(weeks.filter((w) => w.week.phase === p));
            const share = t.sessions ? (t.completed / t.sessions) * 100 : 0;
            return (
              <li key={p} className="py-3">
                <div className="flex items-baseline justify-between gap-3">
                  <p className="font-semibold">
                    {PHASES[p].short} · {PHASES[p].name}
                  </p>
                  <p className="shrink-0 text-sm text-muted tabular-nums">
                    {t.completed}/{t.sessions} · {fmtKm(t.logged)}/{fmtKm(t.planned)} km
                  </p>
                </div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-paper" aria-hidden>
                  <div className="h-full rounded-full bg-accent" style={{ width: `${share}%` }} />
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <section className={CARD}>
        <h3 className="eyebrow">Backup &amp; restore</h3>
        <p className="mt-1 text-sm leading-snug text-muted">
          Everything is stored on this device. Export a JSON file before changing phones, or restore one here.
        </p>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <button type="button" className="btn btn-primary" onClick={() => void onExport()}>
            Export JSON
          </button>
          <label className="btn cursor-pointer focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-accent">
            Import JSON
            <input type="file" accept="application/json,.json" className="sr-only" onChange={(e) => void onFile(e)} />
          </label>
        </div>

        <details className="mt-2 rounded-xl border border-line">
          <summary className="flex min-h-11 cursor-pointer items-center justify-between px-3 text-sm font-semibold">
            Copy or paste backup text <span className="text-accent">Open</span>
          </summary>
          <div className="space-y-2 border-t border-line p-3">
            <button type="button" className="btn w-full" onClick={() => void onCopy()}>
              Copy backup JSON
            </button>
            <label className="block text-sm font-medium">
              Paste a backup
              <textarea
                className="field mt-1 font-mono !text-[13px] leading-snug"
                rows={4}
                placeholder='{"app":"sub140", …}'
                value={pasted}
                onChange={(e) => setPasted(e.target.value)}
              />
            </label>
            <button
              type="button"
              className="btn w-full"
              disabled={pasted.trim() === ""}
              onClick={() => {
                if (restore(pasted)) setPasted("");
              }}
            >
              Restore from pasted text
            </button>
          </div>
        </details>

        {msg && (
          <p
            role={msg.tone === "err" ? "alert" : "status"}
            className={`mt-3 rounded-xl px-3 py-2.5 text-sm font-medium leading-snug ${
              msg.tone === "err" ? "bg-flag-soft text-[#960f24]" : "bg-accent-soft text-ink"
            }`}
          >
            {msg.text}
          </p>
        )}
      </section>

      <section className={CARD}>
        <h3 className="eyebrow">Cloud sync code</h3>
        <p className="mt-1 text-sm leading-snug text-muted">
          Safari and the Home Screen app keep separate storage on iPhone. Enter this code in the other one to carry your progress
          across. Anyone with the code can read the backup — keep it private.
        </p>
        <p className="mt-3 rounded-xl bg-paper px-3 py-3 text-center font-display text-2xl font-bold tracking-[0.08em] tabular-nums">
          {sync.code ?? "— — — —"}
        </p>
        <p className="mt-2 text-sm text-muted" role="status">
          {syncLine}
        </p>

        <div className="mt-3 flex gap-2">
          <label className="min-w-0 flex-1">
            <span className="sr-only">Sync code from another device</span>
            <input
              className="field uppercase"
              autoCapitalize="characters"
              autoComplete="off"
              autoCorrect="off"
              spellCheck={false}
              placeholder="Code from other device"
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase().slice(0, 19))}
            />
          </label>
          <button type="button" className="btn btn-primary shrink-0" disabled={busy || code.trim() === ""} onClick={() => void onRestoreCode()}>
            {busy ? "Restoring…" : "Restore"}
          </button>
        </div>
      </section>

      <section className={CARD}>
        <h3 className="eyebrow">Install on iPhone</h3>
        <ol className="mt-2 list-decimal space-y-1.5 pl-5 text-[15px] leading-snug">
          <li>Open this page in Safari.</li>
          <li>
            Tap the Share button, then <strong className="font-semibold">Add to Home Screen</strong>.
          </li>
          <li>Launch “Sub 1:40” from the Home Screen — it opens full screen, without Safari’s bars.</li>
          <li>Already checked in here? Enter your sync code inside the installed app to bring the progress over.</li>
        </ol>
      </section>

      <section className={CARD}>
        <h3 className="eyebrow">Start over</h3>
        <p className="mt-1 text-sm leading-snug text-muted">
          Clears every check-in, log, result and tick on this device and resets the 5k to 22:23. Export a backup first.
        </p>
        {armed ? (
          <div className="mt-3 grid grid-cols-2 gap-2">
            <button
              type="button"
              className="btn border-flag bg-flag text-white"
              onClick={() => {
                resetAll();
                setArmed(false);
                setMsg({ tone: "ok", text: "All progress cleared. The plan is back to day one." });
              }}
            >
              Yes, erase everything
            </button>
            <button type="button" className="btn" onClick={() => setArmed(false)}>
              Keep my data
            </button>
          </div>
        ) : (
          <button type="button" className="btn mt-3 w-full text-[#960f24]" onClick={() => setArmed(true)}>
            Reset all progress…
          </button>
        )}
      </section>
    </div>
  );
}
