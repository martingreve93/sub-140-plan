/**
 * paceEngine — everything pace-related derives from one number: the current 5k (Parkrun) time.
 * Changing it recalculates every zone and therefore every pace badge in the 23-week plan.
 */

export const DEFAULT_5K = "22:23";
export const HM_KM = 21.0975;
const RIEGEL = 1.06;
const HM_FACTOR = Math.pow(HM_KM / 5, RIEGEL);

export type ZoneKey =
  | "threeK"
  | "fiveKm5"
  | "fiveK"
  | "vo2"
  | "tenK"
  | "thr"
  | "hmp"
  | "steady"
  | "long"
  | "easy";

export type Tone = "hot" | "warm" | "race" | "cool" | "calm";

export interface Zone {
  key: ZoneKey;
  name: string;
  short: string;
  /** Fast end of the range, seconds per km */
  lo: number;
  /** Slow end of the range, seconds per km */
  hi: number;
  rpe: string;
  cue: string;
  tone: Tone;
  /** One of the five headline training zones */
  core: boolean;
}

export type Zones = Record<ZoneKey, Zone>;

/** Parses "mm:ss" or "h:mm:ss" into seconds. Returns null when malformed. */
export function parseTime(input: string): number | null {
  const t = input.trim();
  if (!/^\d{1,3}(:\d{2}){1,2}$/.test(t)) return null;
  const parts = t.split(":").map(Number);
  if (parts.slice(1).some((p) => p > 59)) return null;
  return parts.reduce((acc, p) => acc * 60 + p, 0);
}

/** Turns digits typed on a numeric keypad into a clock string: 2223 → 22:23, 14230 → 1:42:30. */
export function autoColon(raw: string): string {
  const d = raw.replace(/\D/g, "").slice(0, 6);
  if (d.length <= 2) return d;
  if (d.length <= 4) return `${d.slice(0, -2)}:${d.slice(-2)}`;
  return `${d.slice(0, -4)}:${d.slice(-4, -2)}:${d.slice(-2)}`;
}

export function formatClock(totalSec: number): string {
  const s = Math.round(totalSec);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = String(s % 60).padStart(2, "0");
  return h > 0 ? `${h}:${String(m).padStart(2, "0")}:${sec}` : `${m}:${sec}`;
}

export function formatPace(secPerKm: number): string {
  const s = Math.round(secPerKm);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

export function isValidFiveK(sec: number | null): sec is number {
  return sec !== null && sec >= 14 * 60 && sec <= 45 * 60;
}

export function zoneText(z: Zone): string {
  return z.lo === z.hi ? formatPace(z.lo) : `${formatPace(z.lo)}–${formatPace(z.hi)}`;
}

export function computeZones(fiveKSec: number): Zones {
  // Runner's convention: whole-second 5k pace, truncated (22:23 → 4:28/km).
  const p = Math.floor(fiveKSec / 5);
  const z = (
    key: ZoneKey,
    name: string,
    short: string,
    lo: number,
    hi: number,
    rpe: string,
    cue: string,
    tone: Tone,
    core = false,
  ): Zone => ({ key, name, short, lo: Math.round(lo), hi: Math.round(hi), rpe, cue, tone, core });

  return {
    threeK: z("threeK", "3k / stride pace", "3K", p * 0.96, p * 0.96, "RPE 9", "Fast, tall and relaxed — strides, never a sprint.", "hot"),
    fiveKm5: z("fiveKm5", "5k pace − 5 s", "5K−5", p - 5, p - 5, "RPE 9", "Short reps only (≤ 400 m).", "hot"),
    fiveK: z("fiveK", "5k race pace", "5K", p, p, "RPE 9", "Your current Parkrun pace.", "hot"),
    vo2: z("vo2", "5k / VO₂ max", "VO₂", p - 3, p + 2, "RPE 9", "Hard, controlled breathing. One or two words at a time. 2–5 min reps.", "hot", true),
    tenK: z("tenK", "10k pace", "10K", p * 1.042, p * 1.042, "RPE 8", "Between threshold and VO₂ — ladders and fartlek 'on' sections.", "warm"),
    thr: z("thr", "Threshold", "THR", p * 1.065, p * 1.085, "RPE 7–8", "Comfortably hard — the pace you could hold for about an hour. 4–5 word sentences.", "warm", true),
    hmp: z("hmp", "Half-marathon pace", "HMP", p * 1.09 - 3, p * 1.09 + 3, "RPE 6–7", "Current-fitness race pace. Controlled, rhythmic, patient.", "race", true),
    steady: z("steady", "Steady", "STEADY", p * 1.15, p * 1.19, "RPE 5", "The gear between long-run pace and HMP. Used in progressions.", "cool"),
    long: z("long", "Long-run aerobic", "LONG", p * 1.25, p * 1.33, "RPE 4–5", "Relaxed and economical. Short sentences are easy.", "cool", true),
    easy: z("easy", "Easy Zone 2", "Z2", p * 1.3, p * 1.4, "RPE 3–4", "Full conversation. If in doubt, slower — impact stays low at 99 kg.", "calm", true),
  };
}

let cacheKey = "";
let cacheZones: Zones = computeZones(parseTime(DEFAULT_5K) ?? 1343);

/** Memoised zone lookup keyed by the 5k string so hundreds of badges share one calculation. */
export function zonesFor(fiveK: string): Zones {
  if (fiveK === cacheKey) return cacheZones;
  const sec = parseTime(fiveK);
  cacheKey = fiveK;
  cacheZones = computeZones(isValidFiveK(sec) ? sec : (parseTime(DEFAULT_5K) ?? 1343));
  return cacheZones;
}

/** Riegel race equivalents from a 5k time. */
export function predict(fiveKSec: number) {
  const tenK = fiveKSec * Math.pow(2, RIEGEL);
  const half = fiveKSec * HM_FACTOR;
  return { tenK, half, halfPace: half / HM_KM };
}

/** The 5k time that predicts a given half-marathon time. */
export function requiredFiveK(halfSec: number): number {
  return halfSec / HM_FACTOR;
}

export const GOALS = [
  { id: "A", label: "A-Goal", name: "Sub-1:40:00", sec: 6000 },
  { id: "B", label: "B-Goal", name: "Sub-1:43:30", sec: 6210 },
  { id: "C", label: "C-Goal", name: "PB < 1:50:30", sec: 6630 },
] as const;

export const CHECKPOINTS = [5, 10, 15, 20, HM_KM] as const;

/** Even-pace cumulative splits at the checkpoints. */
export function evenSplits(paceSec: number): number[] {
  return CHECKPOINTS.map((km) => km * paceSec);
}

/**
 * Controlled negative split for the A-race: first 5 km 3 s/km slower than goal pace,
 * 5–15 km on goal pace, and the saved 15 s is repaid over the final 6.1 km.
 */
export function negativeSplits(goalSec: number) {
  const avg = goalSec / HM_KM;
  const first = avg + 3;
  const last = avg - 15 / (HM_KM - 15);
  const at = (km: number) =>
    km <= 5 ? km * first : km <= 15 ? 5 * first + (km - 5) * avg : 5 * first + 10 * avg + (km - 15) * last;
  return { paces: [first, avg, last] as const, splits: CHECKPOINTS.map(at) };
}
