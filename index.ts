import { PHASE1_BASE } from "./phase1_base";
import { PHASE2_BUILD } from "./phase2_build";
import { PHASE3_PEAK } from "./phase3_peak";
import { PHASE4_TAPER } from "./phase4_taper";
import type { EventId, Phase, Week } from "./types";

export const WEEKS: Week[] = [...PHASE1_BASE, ...PHASE2_BUILD, ...PHASE3_PEAK, ...PHASE4_TAPER];

export const PHASES: Record<Phase, { name: string; short: string; weeks: string }> = {
  1: { name: "Base & Strength", short: "Phase 1", weeks: "Weeks 1–6" },
  2: { name: "Build", short: "Phase 2", weeks: "Weeks 7–13" },
  3: { name: "Peak", short: "Phase 3", weeks: "Weeks 14–20" },
  4: { name: "Taper & A-Race", short: "Taper", weeks: "Weeks 21–23" },
};

export interface PlanEvent {
  id: EventId;
  name: string;
  kind: "parkrun" | "half";
  week: number;
  /** 0 = Monday … 6 = Sunday */
  day: number;
  purpose: string;
}

export const EVENTS: PlanEvent[] = [
  { id: "parkrun1", name: "Parkrun 5k Test #1", kind: "parkrun", week: 6, day: 5, purpose: "Benchmark after the base phase" },
  { id: "parkrun2", name: "Parkrun 5k Test #2", kind: "parkrun", week: 10, day: 5, purpose: "Calibrates B-race pace" },
  { id: "brace", name: "B-Race Half Marathon", kind: "half", week: 14, day: 6, purpose: "Disciplined 4:50–4:54/km execution" },
  { id: "parkrun3", name: "Parkrun 5k Test #3", kind: "parkrun", week: 18, day: 5, purpose: "Validates sub-1:40 readiness" },
  { id: "arace", name: "A-Race Half Marathon", kind: "half", week: 23, day: 6, purpose: "Peak race — sub-1:40:00" },
];
