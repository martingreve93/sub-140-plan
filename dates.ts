/** Plan calendar: Week 1 starts Monday 30 Nov 2026, A-race is Sunday 9 May 2027 (week 23, day 6). */

export const TOTAL_WEEKS = 23;

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** Local-time date of a plan day. `week` is 1-based, `day` is 0 (Mon) – 6 (Sun). */
export function dateOf(week: number, day: number): Date {
  return new Date(2026, 10, 30 + (week - 1) * 7 + day, 12);
}

export const dayName = (day: number) => DAYS[day] ?? "";

export function fmtShort(d: Date): string {
  return `${d.getDate()} ${MONTHS[d.getMonth()]}`;
}

export function fmtLong(d: Date): string {
  return `${DAYS[(d.getDay() + 6) % 7]} ${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
}

export function weekRange(week: number): string {
  return `${fmtShort(dateOf(week, 0))} – ${fmtShort(dateOf(week, 6))}`;
}

export function isoOf(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

export interface PlanPosition {
  phase: "unknown" | "pre" | "live" | "post";
  /** Week to treat as "current" (clamped to 1–23) */
  week: number;
  /** Day index within the current week, or -1 when not live */
  day: number;
  daysToStart: number;
  daysToRace: number;
}

export function planPosition(todayIso: string | null): PlanPosition {
  if (!todayIso) return { phase: "unknown", week: 1, day: -1, daysToStart: 0, daysToRace: 0 };
  const [y, m, d] = todayIso.split("-").map(Number);
  const today = new Date(y ?? 2026, (m ?? 1) - 1, d ?? 1, 12);
  const diff = Math.round((today.getTime() - dateOf(1, 0).getTime()) / 86_400_000);
  const daysToRace = TOTAL_WEEKS * 7 - 1 - diff;
  if (diff < 0) return { phase: "pre", week: 1, day: -1, daysToStart: -diff, daysToRace };
  if (daysToRace < 0) return { phase: "post", week: TOTAL_WEEKS, day: -1, daysToStart: 0, daysToRace };
  return { phase: "live", week: Math.floor(diff / 7) + 1, day: diff % 7, daysToStart: 0, daysToRace };
}
