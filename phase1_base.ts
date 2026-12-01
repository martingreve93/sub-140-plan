/**
 * PHASE 1 — BASE & STRENGTH (Weeks 1–6 · 30 Nov 2026 – 10 Jan 2027)
 * 3 runs · 2 strength · 1 functional class · Friday rest. Volume: 27.5 → 29 → 31 → 23 (cutback) → 33 → 23.5 (test).
 */
import { kit } from "./helpers";
import type { Week } from "./types";

const w1 = kit(1);
const w2 = kit(2);
const w3 = kit(3);
const w4 = kit(4);
const w5 = kit(5);
const w6 = kit(6);

export const PHASE1_BASE: Week[] = [
  {
    n: 1,
    phase: 1,
    title: "Calibrate & Armor Up",
    focus:
      "You start where your fitness actually is — about 27 km, not beginner volume. This week is about learning the rhythm, finding loads with 3 reps in reserve and introducing your tendons to winter.",
    days: [
      w1.strength("A", [
        "Back Squat 3×8 @ 67.5 kg — 3 reps in reserve, find the groove not the limit",
        "Bulgarian Split Squat 3×8/leg @ 2 × 16 kg",
        "Lying Leg Curl 3×12 @ 8 kg · Calf Raise 3×12 · Soleus 3×15 · Tibialis 3×20",
        "Suitcase March 3×45 s/side @ 24 kg",
      ]),
      w1.quality({
        title: "Lactate Cruise Reps",
        arch: "Cruise Reps",
        km: 8.5,
        hardKm: 4,
        wuKm: 2,
        cdKm: 1.75,
        rpe: "RPE 7",
        main: [
          "4 × 1 km @ {thr} with 90 s float jog @ {easy} between reps (about 250 m)",
          "Feel: comfortably hard, 4–5 word sentences. Rep 4 must match rep 1 — if it does not, you started too fast.",
          "Flat, lit stretch with no road crossings: one lap of Søerne or the Fælledparken perimeter.",
        ],
        notes: ["First quality session of the block: finish feeling you could do one more rep. That is the correct dose."],
      }),
      w1.functional(),
      w1.strength("B", [
        "Deadlift 3×5 @ 80 kg — dead-stop reps, 3 RIR",
        "Bench Press 3×8 @ 47.5 kg · Strict Press 3×8 @ 32.5 kg",
        "Chest-Supported Row 3×10 @ 2 × 16 kg · Single-Leg RDL 3×8/leg @ 14 kg",
        "Side-Plank Abduction 3×12/side · Finisher: 3 rounds (250 m row + 12 knee tucks + 30 s side plank)",
      ]),
      w1.rest(),
      w1.long({
        title: "Aerobic Long Run",
        arch: "Easy Aerobic",
        km: 10,
        hardKm: 0,
        main: [
          "10 km continuous @ {long} on a pancake-flat loop",
          "Last kilometre: ease down to {easy}. Nothing fast today — this run sets the baseline for the next 22 Saturdays.",
        ],
      }),
      w1.social("run", "a moderate base week, so the extra 4 km of jogging is safe aerobic volume."),
    ],
  },
  {
    n: 2,
    phase: 1,
    title: "Find the Gears",
    focus:
      "First pace ladder: you learn what 5k, 10k and threshold feel like side by side. Small volume step (+1.5 km) while the strength loads creep up.",
    days: [
      w2.strength("A", [
        "Back Squat 3×8 @ 70 kg · 2–3 RIR",
        "Bulgarian Split Squat 3×8/leg @ 2 × 16 kg — slower lowering than last week",
        "Lying Leg Curl 3×12 @ 8–10 kg · Calf Raise 3×12 · Soleus 3×15 · Tibialis 3×20",
        "Suitcase March 3×45 s/side @ 24–26 kg",
      ]),
      w2.quality({
        title: "Short Pace Ladder",
        arch: "Pace Ladder",
        km: 9,
        hardKm: 3.6,
        wuKm: 2.5,
        cdKm: 2.1,
        rpe: "RPE 8–9 on the short reps, RPE 8 on the 1200",
        main: [
          "400 m @ {fiveKm5} → 800 m @ {fiveK} → 1200 m @ {tenK} → 800 m @ {fiveK} → 400 m @ {fiveKm5}",
          "Recovery: 200 m very easy jog (about 90 s) after the first four reps",
          "3.6 km of work. The 1200 is the centrepiece — settle, do not sprint the 400s on either side of it.",
        ],
      }),
      w2.functional(),
      w2.strength("B", [
        "Deadlift 3×5 @ 82.5 kg · 2–3 RIR",
        "Bench Press 3×8 @ 50 kg · Strict Press 3×8 @ 32.5 kg",
        "Chest-Supported Row 3×10 @ 2 × 16–18 kg · Single-Leg RDL 3×8/leg @ 14–16 kg",
        "Side-Plank Abduction 3×12/side · Finisher: 3 rounds",
      ]),
      w2.rest(),
      w2.long({
        title: "Long Run with Steady Finish",
        arch: "Progression Long Run",
        km: 11,
        hardKm: 0,
        main: [
          "9 km @ {long}",
          "Final 2 km @ {steady} — a gentle squeeze, breathing still under control. Not a race to the door.",
        ],
      }),
      w2.social("run", "moderate base week — keep building easy aerobic volume."),
    ],
  },
  {
    n: 3,
    phase: 1,
    title: "Build the Floor",
    focus:
      "31 km and the first taste of half-marathon rhythm on tired legs. Strength moves to the top of the Phase 1 range before next week's cutback.",
    days: [
      w3.strength("A", [
        "Back Squat 3×6 @ 72.5 kg · 2 RIR",
        "Bulgarian Split Squat 3×8/leg @ 2 × 18 kg",
        "Lying Leg Curl 3×10 @ 10 kg · Calf Raise 3×12 · Soleus 3×15 (add load) · Tibialis 3×20",
        "Suitcase March 3×45 s/side @ 26–28 kg",
      ]),
      w3.quality({
        title: "Progressive Cut-Down Tempo",
        arch: "Cut-Down",
        km: 9.5,
        hardKm: 4,
        wuKm: 2,
        cdKm: 1.5,
        rpe: "RPE 5 building to RPE 8–9",
        main: [
          "6 km continuous, no stops — each step is a clear gear change:",
          "Km 1–2 @ {steady}",
          "Km 3–4 @ {hmp}",
          "Km 5 @ {thr}",
          "Km 6 @ {tenK}, with the last 400 m at {fiveK}",
          "The skill is restraint: if km 1–2 feel too easy, you are doing it right.",
        ],
      }),
      w3.functional(),
      w3.strength("B", [
        "Deadlift 3×5 @ 85 kg · 2 RIR",
        "Bench Press 3×6 @ 52.5 kg · Strict Press 3×6 @ 35 kg",
        "Chest-Supported Row 3×8 @ 2 × 18 kg · Single-Leg RDL 3×8/leg @ 16 kg",
        "Side-Plank Abduction 3×12/side · Finisher: 3 rounds",
      ]),
      w3.rest(),
      w3.long({
        title: "Fast-Finish Long Run",
        arch: "Fast-Finish",
        km: 12.5,
        hardKm: 2,
        main: [
          "9.5 km @ {long}",
          "2 km @ {hmp} — find race rhythm on legs that already have 10 km in them",
          "1 km cool-down jog @ {easy}",
        ],
        notes: ["This is the exact skill you lacked on 19 September: knowing how strong you are late in a run."],
      }),
      w3.social("run", "moderate base week — last run commute before the cutback."),
    ],
  },
  {
    n: 4,
    phase: 1,
    cutback: true,
    title: "Christmas Cutback",
    focus:
      "Planned deload (−25%). Tendons and bone remodel during the easy weeks, not the hard ones. Two sets instead of three in the gym, fun fartlek instead of structured reps.",
    days: [
      w4.strength(
        "A",
        [
          "Deload — 2 sets of everything",
          "Back Squat 2×6 @ 67.5 kg · Bulgarian Split Squat 2×8/leg @ 2 × 16 kg",
          "Lying Leg Curl 2×10 · Calf Raise 2×12 · Soleus 2×15 · Tibialis 2×20",
          "Suitcase March 2×45 s/side @ 24 kg",
        ],
      ),
      w4.quality({
        title: "Minute-On / Minute-Off Fartlek",
        arch: "Swedish Fartlek",
        km: 8,
        hardKm: 1.8,
        wuKm: 2.5,
        cdKm: 2.3,
        rpe: "RPE 8 on, RPE 3 off",
        main: [
          "8 × 1 min 'on' @ {tenK} / 1 min float @ {easy}",
          "No watch-staring: run the 'on' minutes on feel and let the floats be honest jogging.",
          "About 3.2 km in total — short, playful, done.",
        ],
      }),
      w4.functional("Cutback week: keep the class but cap yourself at about 80% effort and skip any max-effort lower-body lift."),
      w4.strength(
        "B",
        [
          "Deload — 2 sets of everything",
          "Deadlift 2×5 @ 80 kg · Bench Press 2×8 @ 47.5 kg · Strict Press 2×8 @ 32.5 kg",
          "Chest-Supported Row 2×10 · Single-Leg RDL 2×8/leg · Side-Plank Abduction 2×12/side",
          "Finisher: 2 rounds only, rows at 80%",
        ],
        {
          notes: [
            "Thursday 24 December is Juleaften. Train in the morning, or if the gym is closed do the prehab at home: single-leg RDLs, side-plank abductions, soleus and tibialis raises, 3 sets each.",
          ],
        },
      ),
      w4.rest(),
      w4.long({
        title: "Easy Long Run",
        arch: "Easy Aerobic",
        km: 10,
        hardKm: 0,
        main: ["10 km continuous @ {long} — slower end of the range, enjoy the empty streets", "No pick-ups, no fast finish. Cutback means cutback."],
      }),
      w4.social("bike", "cutback week — the bike keeps the social run and removes 4 km of impact."),
    ],
  },
  {
    n: 5,
    phase: 1,
    title: "Biggest Base Week",
    focus:
      "33 km: the peak of Phase 1 and your longest run so far at 14 km. Broken threshold on Tuesday introduces speed under fatigue. After this, you sharpen for the first Parkrun test.",
    days: [
      w5.strength("A", [
        "Back Squat 3×8 @ 72.5 kg · 2 RIR — top of the Phase 1 range",
        "Bulgarian Split Squat 3×8/leg @ 2 × 18–20 kg",
        "Lying Leg Curl 3×12 @ 10 kg · Calf Raise 3×12 · Soleus 3×15 · Tibialis 3×20",
        "Suitcase March 3×45 s/side @ 28 kg",
      ]),
      w5.quality({
        title: "Broken Threshold + Strides",
        arch: "Broken Threshold",
        km: 10,
        hardKm: 5.8,
        wuKm: 1.5,
        cdKm: 1.1,
        rpe: "RPE 7–8, strides RPE 9",
        main: [
          "2 sets of: 2 km @ {thr} → 90 s jog (about 300 m) → 3 × 300 m @ {fiveK} with 100 m walk-jog",
          "400 m easy jog between the two sets",
          "The 300s teach fast, relaxed running on threshold-tired legs — quick feet, tall posture, never strained.",
        ],
      }),
      w5.functional(),
      w5.strength(
        "B",
        [
          "Deadlift 3×5 @ 85 kg · 2 RIR",
          "Bench Press 3×6 @ 52.5 kg · Strict Press 3×6 @ 35 kg",
          "Chest-Supported Row 3×8 @ 2 × 18–20 kg · Single-Leg RDL 3×8/leg @ 16–18 kg",
          "Side-Plank Abduction 3×12/side · Finisher: 3 rounds",
        ],
        { notes: ["Thursday 31 December: train early. Nytårsaften on your feet all evening counts as load — sit when you can."] },
      ),
      w5.rest("New Year's Day. Complete rest, big water intake, normal food. Tomorrow is your longest run of the phase."),
      w5.long({
        title: "Progression Long Run",
        arch: "Progression Long Run",
        km: 14,
        hardKm: 0,
        main: [
          "5 km @ {easy}",
          "5 km @ {long}",
          "3 km @ {steady}",
          "1 km cool-down jog @ {easy}",
          "Three gears, each one a deliberate decision. Never faster than steady today.",
        ],
      }),
      w5.social("run", "Saturday stayed under 16 km, so the run commute rounds the week out at 33 km."),
    ],
  },
  {
    n: 6,
    phase: 1,
    eventId: "parkrun1",
    title: "Parkrun Test #1",
    focus:
      "Test week. Volume drops to ~24 km and the gym goes to two sets so Saturday shows your true fitness. The result recalibrates every pace in Phase 2.",
    days: [
      w6.strength("A", [
        "Test-week dose — 2 sets, nothing near failure",
        "Back Squat 2×5 @ 70 kg · Bulgarian Split Squat 2×6/leg @ 2 × 16 kg",
        "Lying Leg Curl 2×10 · Soleus 2×15 · Tibialis 2×20",
        "Suitcase March 2×45 s/side @ 26 kg",
      ]),
      w6.quality({
        title: "Parkrun Sharpener",
        arch: "VO₂ Sharpener",
        km: 8,
        hardKm: 3.4,
        wuKm: 2.5,
        cdKm: 1.1,
        rpe: "RPE 8–9",
        main: [
          "3 × 1 km @ {fiveK} with 2 min jog (about 300 m)",
          "Then 4 × 100 m strides @ {threeK} with 100 m walk",
          "This is a rehearsal, not a test: memorise the rhythm of Saturday's pace and stop feeling fresh.",
        ],
      }),
      w6.functional("Test week: 80% effort, no heavy or high-rep leg work, no jumping. Saturday is the priority."),
      w6.strength("B", [
        "Test-week dose — 2 sets",
        "Deadlift 2×3 @ 80 kg — fast and easy · Bench Press 3×6 @ 52.5 kg · Strict Press 3×6 @ 35 kg",
        "Chest-Supported Row 3×8 · Single-Leg RDL 2×8/leg · Side-Plank Abduction 2×12/side",
        "Finisher: replace with 5 min easy rowing",
      ]),
      w6.rest("Rest. Early night — Parkrun starts at 09:00 and you need to be warming up by 08:20."),
      w6.parkrun(
        1,
        2.5,
        "Purpose: your first honest benchmark since 22 August (22:23). Anything under 22:10 after six winter base weeks means the plan is working.",
      ),
      w6.social("bike", "the day after a 100% 5k effort — bike commute, flush the legs, no extra impact."),
    ],
  },
];
