export type SessionType =
  | "strength"
  | "quality"
  | "functional"
  | "easy"
  | "long"
  | "social"
  | "rest"
  | "medical"
  | "test"
  | "race";

/** A = Phase 1 Mon, B = Phase 1 Thu, C = Phase 2 Mon, D = Phase 3 Mon,
 *  P = race-week primer, R = re-activation/recovery, T = taper mobility, X = condensed make-up */
export type StrengthId = "A" | "B" | "C" | "D" | "P" | "R" | "T" | "X";
export type Season = "winter" | "thaw" | "spring";
export type Phase = 1 | 2 | 3 | 4;
export type EventId = "parkrun1" | "parkrun2" | "brace" | "parkrun3" | "arace";
export type Commute = "bike" | "run";

export interface Session {
  type: SessionType;
  title: string;
  /** Workout architecture or short qualifier, e.g. "Pace Ladder" */
  subtitle?: string;
  /** Planned running distance in km (0 for non-running days) */
  km: number;
  /** Km at half-marathon pace or faster */
  hardKm: number;
  /** Distance components — rendered as an explicit distance check on the day card.
   *  Warm-up + Main + Cool-down always adds up to exactly `km`. */
  wuKm?: number;
  cdKm?: number;
  minutes?: number;
  /** Text lines may contain pace tokens such as {thr} or {hmp} — rendered as live pace badges */
  warmup?: string[];
  main?: string[];
  cooldown?: string[];
  notes?: string[];
  fuel?: string[];
  commute?: Commute;
  strengthId?: StrengthId;
  /** This week's specific loads for a strength session */
  load?: string[];
  /** Strength sessions that must never be shifted to Thursday when skipped */
  noShift?: boolean;
  eventId?: EventId;
}

export interface Week {
  n: number;
  phase: Phase;
  title: string;
  focus: string;
  cutback?: boolean;
  eventId?: EventId;
  /** Always 7 sessions, Monday → Sunday */
  days: Session[];
}
