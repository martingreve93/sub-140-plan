/**
 * adaptiveEngine — turns the static plan + the athlete's check-ins into the week that should
 * actually be trained. Pure functions: (week, statuses, logs) → adapted week, alerts and stats.
 *
 * Rules
 *  1. Tuesday quality marked Unscheduled Rest → the quality workout moves to Thursday.
 *  2. Monday strength marked Unscheduled Rest → a condensed strength session moves to Thursday.
 *     (Both missed → strength wins Thursday, quality is dropped: two rests in a row is a signal.)
 *  3. Saturday long run / test marked Unscheduled Rest → Sunday becomes 9 km run commute + 3 km (12 km).
 *  4. Any session marked Made Easy → converted to Zone 2 / technique effort; weekly stats recalculate.
 */
import { LEG_FLUSH } from "@/data/helpers";
import type { Session, Week } from "@/data/types";

export type Status = "done" | "easy" | "rest";
export type StatusMap = Record<string, Status | undefined>;
export type LogMap = Record<string, { km?: string } | undefined>;
export type AdaptKind = "moved" | "condensed" | "upgraded" | "easy";

export interface AdaptedSession extends Session {
  id: string;
  day: number;
  status?: Status;
  plannedKm: number;
  adapted?: { kind: AdaptKind; label: string };
}

export interface Alert {
  tone: "info" | "warn";
  title: string;
  body: string;
}

export interface WeekStats {
  plannedKm: number;
  targetKm: number;
  loggedKm: number;
  hardKm: number;
  sessions: number;
  completed: number;
  done: number;
  easy: number;
  skipped: number;
}

export interface AdaptedWeek {
  week: Week;
  days: AdaptedSession[];
  alerts: Alert[];
  stats: WeekStats;
}

export const sessionId = (week: number, day: number) => `w${week}d${day}`;
export const isTrainable = (s: Session) => s.type !== "rest" && s.type !== "medical";
export const canMakeEasy = (s: Session) => isTrainable(s) && s.type !== "race";

const half = (n: number) => Math.round(n * 2) / 2;

function condensedStrength(week: Week, thursday: Session): Session {
  const hybrid = thursday.type === "strength";
  const load =
    week.phase === 1
      ? [
          "Back Squat 2×6 @ 67.5–70 kg, then Deadlift 2×5 @ 80 kg — 3 reps in reserve on every set",
          "Bench Press 2×6 @ 47.5–50 kg",
          "Full prehab dose stays: Bulgarian split squats, single-leg RDLs, soleus + tibialis raises, side-plank abductions, suitcase march",
        ]
      : [
          "Power Clean 3×3 @ 42.5–45 kg — crisp, stop if bar speed drops",
          "This week's main lift (squat or deadlift) 2×5 at Monday's prescribed load minus 2.5 kg",
          "Prehab stays at full dose: single-leg RDLs, soleus + tibialis raises, side-plank abductions, suitcase march",
        ];
  return {
    type: "strength",
    strengthId: "X",
    title: hybrid ? "Condensed Hybrid Strength A+B" : "Condensed Strength & Prehab",
    subtitle: "45 min",
    km: 0,
    hardKm: 0,
    minutes: 45,
    load,
    notes: [
      hybrid
        ? "Monday's session was missed, so today merges the key lifts of A and B into one 45-minute session."
        : "Replaces today's Easy Zone 2 run (zero double days). Strength is your ITBS and shin insurance — it outranks 6–9 easy km.",
      "Saturday's long run is two days away: legs must feel normal by then. No grinding reps, no sets to failure.",
    ],
  };
}

function upgradedSunday(): Session {
  return {
    type: "social",
    title: "Run Commute + 3 km Extension",
    subtitle: "12 km total",
    km: 12,
    hardKm: 0,
    commute: "run",
    warmup: ["2 km jog to the meet-up @ {easy} — this is the warm-up, keep it slow"],
    main: [
      "5 km social run at conversational pace ({easy})",
      "3 km solo extension @ {long} — flat, relaxed, no pick-ups and no fast finish",
    ],
    cooldown: ["2 km jog home @ {easy}", LEG_FLUSH],
    notes: [
      "This 12 km is the entire make-up for Saturday. Do not add the missed kilometres to next week.",
    ],
  };
}

function makeEasy(s: AdaptedSession): AdaptedSession {
  // A session that was already moved/condensed/upgraded keeps that marker; the status chip shows "Made easy".
  const adapted: { kind: AdaptKind; label: string } = s.adapted ?? { kind: "easy", label: "Made Easy" };

  switch (s.type) {
    case "quality":
    case "long":
    case "test": {
      const factor = s.type === "quality" ? 0.8 : s.type === "long" ? 0.85 : 0.75;
      const km = half(s.km * factor);
      return {
        ...s,
        km,
        hardKm: 0,
        wuKm: undefined,
        cdKm: undefined,
        title: "Zone 2 Easy Run",
        subtitle: `Was: ${s.title}`,
        warmup: [
          "Indoor tendon prep still applies: 3 min easy Rower, ankle rocks, calf + soleus raises",
          "First kilometre very gentle @ {easy}",
        ],
        main: [
          `${km} km continuous @ {easy} — RPE 3–4, full-sentence conversation the whole way`,
          "No reps, no surges, no strides, no fast finish. If breathing climbs, walk 60 s and restart.",
          s.type === "test"
            ? "Test skipped: your pace zones stay on the previous 5k time. Do not re-run the test midweek."
            : "The hard work is not rescheduled. One softened session costs nothing; forcing it on tired legs costs weeks.",
        ],
        cooldown: ["Walk 2–3 min", LEG_FLUSH],
        adapted,
      };
    }
    case "easy":
    case "social":
      return {
        ...s,
        hardKm: 0,
        notes: ["Made Easy: stay at the slow end of {easy}, walk breaks are fine.", ...(s.notes ?? [])],
        adapted,
      };
    case "strength":
      return {
        ...s,
        notes: [
          "Made Easy → technique day: 60% of the prescribed bar loads, 2 sets each, every set ends with 5+ reps in reserve. Skip power cleans and any conditioning finisher.",
          "Keep the prehab at full dose — soleus, tibialis, side-plank abductions and suitcase marches are low-fatigue and non-negotiable.",
          ...(s.notes ?? []),
        ],
        adapted,
      };
    case "functional":
      return {
        ...s,
        notes: [
          "Made Easy → Zone 2 effort: tell the coach you are scaling today. Nasal breathing, 60% loads, zero jumping, never to failure.",
          ...(s.notes ?? []),
        ],
        adapted,
      };
    default:
      return s;
  }
}

export function adaptWeek(week: Week, status: StatusMap, logs: LogMap = {}): AdaptedWeek {
  const alerts: Alert[] = [];
  const days: AdaptedSession[] = week.days.map((s, day) => {
    const id = sessionId(week.n, day);
    return { ...s, id, day, status: status[id], plannedKm: s.km };
  });

  const mon = days[0];
  const tue = days[1];
  const thu = days[3];
  const sat = days[5];
  const sun = days[6];

  if (mon && tue && thu && sat && sun) {
    const monRest = mon.status === "rest" && mon.type === "strength" && !mon.noShift;
    const tueRest = tue.status === "rest" && tue.type === "quality";
    const thuBlocked = thu.type === "medical";
    const keepThu = { id: thu.id, day: 3, status: thu.status, plannedKm: thu.plannedKm };
    const satIsKey = sat.type === "test" || sat.hardKm > 0;

    if (monRest && tueRest) {
      if (!thuBlocked) {
        days[3] = {
          ...condensedStrength(week, thu),
          ...keepThu,
          adapted: { kind: "condensed", label: "Shifted from Monday" },
        };
      }
      alerts.push({
        tone: "warn",
        title: "Two unscheduled rests in a row",
        body: thuBlocked
          ? "Nothing is rescheduled — the medical rest block starts Thursday. Let both sessions go."
          : "That is a signal, not a scheduling problem. Tuesday's quality run is dropped, not moved. Thursday becomes a condensed strength session, and Saturday runs as planned.",
      });
    } else if (tueRest) {
      if (thuBlocked) {
        alerts.push({
          tone: "info",
          title: "Quality run not rescheduled",
          body: "The medical rest block starts Thursday, so there is no slot to move it to. Let it go — one missed workout does not change May 9.",
        });
      } else {
        const replaced =
          thu.type === "strength"
            ? "It replaces Strength B this week (zero double days). Monday already covered your lower-leg armor — do not squeeze Strength B into Friday."
            : thu.type === "easy"
              ? "It replaces Thursday's Easy Zone 2 run."
              : "It uses Thursday's cutback rest slot — Friday stays complete rest.";
        days[3] = {
          ...tue,
          ...keepThu,
          adapted: { kind: "moved", label: "Moved from Tuesday" },
        };
        alerts.push({
          tone: "info",
          title: "Quality run moved to Thursday",
          body: `${replaced}${
            satIsKey
              ? " Only Friday now separates it from Saturday's key run — if your legs are heavy on Saturday, tap Made Easy."
              : ""
          }`,
        });
      }
    } else if (monRest) {
      if (thuBlocked) {
        alerts.push({
          tone: "info",
          title: "Strength not rescheduled",
          body: "The medical rest block starts Thursday. Skip it — you return to strength with the re-activation session next week.",
        });
      } else {
        days[3] = {
          ...condensedStrength(week, thu),
          ...keepThu,
          adapted: { kind: "condensed", label: "Shifted from Monday" },
        };
        alerts.push({
          tone: "info",
          title: "Condensed strength moved to Thursday",
          body:
            thu.type === "strength"
              ? "Thursday becomes a 45-minute hybrid of Strength A and B: the main lifts at reduced volume, prehab at full dose."
              : thu.type === "easy"
                ? "It replaces Thursday's easy run (zero double days). Weekly kilometres drop slightly — that is the correct trade for a 99 kg runner with ITBS history."
                : "It uses Thursday's rest slot at reduced volume. Friday stays complete rest.",
        });
      }
    }

    if (sat.status === "rest" && (sat.type === "long" || sat.type === "test") && sun.type === "social") {
      days[6] = {
        ...upgradedSunday(),
        id: sun.id,
        day: 6,
        status: sun.status,
        plannedKm: sun.plannedKm,
        adapted: { kind: "upgraded", label: "Upgraded: Saturday missed" },
      };
      const lost = Math.max(0, Math.round((sat.plannedKm - (12 - sun.plannedKm)) * 10) / 10);
      alerts.push({
        tone: "warn",
        title: "Do not cram the missed mileage",
        body: `Sunday is upgraded to a 9 km run commute + 3 km extension (12 km, all easy). That is the whole make-up. The other ~${lost} km are gone on purpose — at 99 kg, stacking a missed long run onto next week is exactly how ITBS and shin splints come back.${
          sat.type === "test" ? " Your pace zones stay on the previous 5k time until the next test." : ""
        }`,
      });
    }
  }

  const out = days.map((d) => (d.status === "easy" ? makeEasy(d) : d));

  const stats: WeekStats = {
    plannedKm: week.days.reduce((sum, s) => sum + s.km, 0),
    targetKm: 0,
    loggedKm: 0,
    hardKm: 0,
    sessions: 0,
    completed: 0,
    done: 0,
    easy: 0,
    skipped: 0,
  };

  for (const d of out) {
    const skipped = d.status === "rest";
    if (!skipped) {
      stats.targetKm += d.km;
      stats.hardKm += d.hardKm;
    }
    if (isTrainable(d)) {
      stats.sessions += 1;
      if (d.status === "done") stats.done += 1;
      if (d.status === "easy") stats.easy += 1;
      if (skipped) stats.skipped += 1;
    }
    if (!skipped) {
      const actual = parseFloat((logs[d.id]?.km ?? "").replace(",", "."));
      if (Number.isFinite(actual) && actual > 0) stats.loggedKm += actual;
      else if (d.status === "done" || d.status === "easy") stats.loggedKm += d.km;
    }
  }
  stats.completed = stats.done + stats.easy;

  return { week, days: out, alerts, stats };
}
