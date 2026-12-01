/**
 * PHASE 2 — BUILD (Weeks 7–13 · 11 Jan – 28 Feb 2027)
 * 4 runs · 1 strength · 1 functional class · Friday rest.
 * Includes the 7-day mandatory dental rest block: Thu 14 Jan → Wed 20 Jan 2027.
 * Volume: 10 (dental) → 23 (ramp-back) → 37.5 → 31 (test) → 38.5 → 41 → 38.5.
 */
import { kit } from "./helpers";
import type { Week } from "./types";

const w7 = kit(7);
const w8 = kit(8);
const w9 = kit(9);
const w10 = kit(10);
const w11 = kit(11);
const w12 = kit(12);
const w13 = kit(13);

export const PHASE2_BUILD: Week[] = [
  {
    n: 7,
    phase: 2,
    title: "Three Sessions, Then the Chair",
    focus:
      "Phase 2 opens with the new Monday power session and a 10 km threshold run — then seven days of strict medical rest from Thursday. Train the first three days properly; the forced break becomes a free deload.",
    days: [
      w7.strength("C", [
        "Power Clean 4×3 @ 42.5 kg — technique first, this is the introduction",
        "Back Squat 3×5 @ 77.5 kg · 2–3 RIR (squat week)",
        "Bench Press 3×6 @ 50 kg",
        "Armor: Single-Leg RDL 3×8/leg · Leg Curl 3×10 · Soleus 3×15 · Tibialis 3×20 · Suitcase March 3×45 s/side",
      ]),
      w7.quality({
        title: "Threshold Blocks",
        arch: "Threshold Blocks",
        km: 10,
        hardKm: 6,
        wuKm: 2,
        cdKm: 1.4,
        rpe: "RPE 7–8",
        main: [
          "3 × 2 km @ {thr}, each followed by a float jog of about 300 m @ {easy}",
          "Use your updated zones from Saturday's Parkrun. Even splits across all three blocks.",
          "Last hard run for nine days — run it well, not heroically.",
        ],
      }),
      w7.functional("Last session before the dental block: enjoy it at full effort, same impact rules as always."),
      w7.medical(1),
      w7.medical(2),
      w7.medical(3),
      w7.medical(4),
    ],
  },
  {
    n: 8,
    phase: 2,
    title: "Ramp Back",
    focus:
      "Medical rest runs through Wednesday 20 January. Then a careful three-step return: 6 km easy on Thursday, light re-activation strength on Friday, 12 km aerobic on Saturday. No intensity this week.",
    days: [
      w8.medical(5),
      w8.medical(6),
      w8.medical(7),
      w8.easy(6, {
        title: "Easy Return Run",
        subtitle: "Post-dental",
        notes: [
          "First run back: RPE 3, walk breaks allowed. Any throbbing or pressure at the surgery site → stop and walk home.",
          "It will feel flat and heavy for the first 3 km. That is plasma volume, not lost fitness — it is back within a week.",
        ],
      }),
      w8.strength(
        "R",
        [
          "Light full-body circuit, 3 rounds: Goblet Squat 10 @ 16–20 kg · DB RDL 10 @ 2 × 16 kg · Row 10 · Push-Ups 8–10",
          "Prehab reset: Soleus 2×15 · Tibialis 2×20 · Side-Plank Abduction 2×10/side · Suitcase March 2×30 s/side",
          "Exhale through every rep — no breath-holding or straining this week",
        ],
        {
          noShift: true,
          notes: [
            "Friday is normally rest. This week only it carries a 40-minute re-activation session so Monday's power work does not hit a cold system.",
          ],
        },
      ),
      w8.long({
        title: "Aerobic Long Run",
        arch: "Easy Aerobic",
        km: 12,
        hardKm: 0,
        main: [
          "12 km continuous @ {long} — slower half of the range",
          "No fast finish. Today only proves the engine is still there. It is.",
        ],
      }),
      w8.social("bike", "post-dental ramp-back — 5 km of running is enough on day four of the return."),
    ],
  },
  {
    n: 9,
    phase: 2,
    title: "Four-Run Rhythm",
    focus:
      "The real Phase 2 week: four runs for the first time, with Thursday's easy Zone 2 run replacing the second gym day. Intensity returns through a fartlek — effort-based, forgiving after a week off.",
    days: [
      w9.strength("C", [
        "Power Clean 4×3 @ 42.5 kg",
        "Deadlift 3×5 @ 82.5 kg · 3 RIR (deadlift week — one notch under the range after the break)",
        "Bench Press 3×6 @ 50 kg",
        "Armor: Single-Leg RDL 3×8/leg · Leg Curl 3×10 · Soleus 3×15 · Tibialis 3×20 · Suitcase March 3×45 s/side",
      ]),
      w9.quality({
        title: "Mona-Style Fartlek",
        arch: "Mona Fartlek",
        km: 9.5,
        hardKm: 3.4,
        wuKm: 2,
        cdKm: 1.5,
        rpe: "RPE 8 on the long reps, RPE 9 on the short ones",
        main: [
          "2 × 3 min @ {tenK} (3 min float)",
          "2 × 2 min @ {fiveK} (2 min float)",
          "3 × 1 min @ {fiveKm5} (1 min float)",
          "4 × 30 s @ {threeK} (30 s float)",
          "Floats equal the rep just run and are a real jog @ {easy}. 30 minutes continuous, about 6 km.",
        ],
      }),
      w9.functional(),
      w9.easy(6, { notes: ["New in Phase 2: this run is pure aerobic volume. If it ever stops feeling easy, slow down — never push it."] }),
      w9.rest(),
      w9.long({
        title: "Fast-Finish Long Run",
        arch: "Fast-Finish",
        km: 13,
        hardKm: 2,
        main: ["10 km @ {long}", "2 km @ {hmp}", "1 km cool-down jog @ {easy}"],
      }),
      w9.social("run", "moderate build week with a 13 km Saturday — run commute for safe aerobic volume."),
    ],
  },
  {
    n: 10,
    phase: 2,
    eventId: "parkrun2",
    title: "Parkrun Test #2",
    focus:
      "Second benchmark, four weeks before the B-race. Saturday's time sets your B-race pace window. Tuesday touches VO₂ pace so 5k effort is familiar; everything else stays easy.",
    days: [
      w10.strength("C", [
        "Test-week dose",
        "Power Clean 3×3 @ 42.5 kg · Back Squat 2×5 @ 77.5 kg (squat week)",
        "Bench Press 3×6 @ 50–52.5 kg",
        "Armor at 2 sets each: Single-Leg RDL · Leg Curl · Soleus · Tibialis · Suitcase March",
      ]),
      w10.quality({
        title: "VO₂ Max Track Reps",
        arch: "VO₂ Max",
        km: 9,
        hardKm: 4,
        wuKm: 2.3,
        cdKm: 1.2,
        rpe: "RPE 9",
        main: [
          "5 × 800 m @ {vo2} with 2 min jog (about 300 m)",
          "Run reps 1–2 at the slow end of the range, 3–5 at the fast end. Never all-out — Saturday is the test.",
          "A running track or a measured, traffic-free flat stretch — 800s need exact distance.",
        ],
      }),
      w10.functional("Test week: 80% effort, no heavy leg work, no jumping."),
      w10.easy(6, { notes: ["Kept in on purpose: you have only just returned from seven days off, so this is not a cutback week."] }),
      w10.rest("Rest. Early night — warm-up starts 08:20."),
      w10.parkrun(
        2,
        3,
        "Purpose: calibrate B-race pace. About 22:00 confirms the 4:50–4:54/km plan for 7 March; faster than 21:45 means you are ahead of schedule — and you will still run the B-race disciplined.",
      ),
      w10.social("bike", "the day after a 100% 5k effort — bike commute and flush."),
    ],
  },
  {
    n: 11,
    phase: 2,
    title: "Threshold Engine",
    focus:
      "The classic Runna cruise session — 7.5 km at threshold — plus your first 16 km. This is where a strong aerobic engine starts to become a half-marathon engine.",
    days: [
      w11.strength("C", [
        "Power Clean 4×3 @ 45 kg",
        "Deadlift 3×5 @ 85 kg · 2–3 RIR (deadlift week)",
        "Bench Press 3×6 @ 52.5 kg",
        "Armor: Single-Leg RDL 3×8/leg · Leg Curl 3×10 · Soleus 3×15 · Tibialis 3×20 · Suitcase March 3×45 s/side",
      ]),
      w11.quality({
        title: "Lactate Cruise Intervals",
        arch: "Lactate Cruise",
        km: 10.5,
        hardKm: 7.5,
        wuKm: 1.5,
        cdKm: 0.9,
        rpe: "RPE 7–8",
        main: [
          "3 × 2.5 km @ {thr}, each followed by a float jog of about 300 m @ {easy}",
          "Zones updated from Parkrun #2. The float is a jog, not a walk — it keeps lactate elevated and teaches clearance.",
          "Rep 3 should be your most even, not your fastest.",
        ],
      }),
      w11.functional(),
      w11.easy(7),
      w11.rest(),
      w11.long({
        title: "Progression Long Run",
        arch: "Progression Long Run",
        km: 16,
        hardKm: 0,
        main: ["6 km @ {easy}", "5 km @ {long}", "4 km @ {steady}", "1 km cool-down jog @ {easy}"],
        notes: ["First 16 km. Gut training starts here: take one gel at km 8 with water, even though it is cold."],
      }),
      w11.social("bike", "Saturday reached 16 km — heavy impact week, so the commute goes on the bike."),
    ],
  },
  {
    n: 12,
    phase: 2,
    title: "Race-Specific Load",
    focus:
      "Biggest week of Phase 2 (41 km): the full pace pyramid on Tuesday and 10.5 km at half-marathon pace inside an 18 km Saturday. Two weeks before the B-race, this is the session that builds belief.",
    days: [
      w12.strength("C", [
        "Power Clean 4×3 @ 47.5 kg",
        "Back Squat 3×5 @ 80 kg · 2–3 RIR (squat week)",
        "Bench Press 3×6 @ 52.5 kg",
        "Armor: Single-Leg RDL 3×8/leg · Leg Curl 3×10 · Soleus 3×15 · Tibialis 3×20 · Suitcase March 3×45 s/side",
      ]),
      w12.quality({
        title: "Full Pace Pyramid",
        arch: "Pace Pyramid",
        km: 11,
        hardKm: 6.4,
        wuKm: 2,
        cdKm: 1.4,
        rpe: "RPE 9 on 400/800, RPE 8 on 1200, RPE 7–8 on 1600",
        main: [
          "400 m @ {fiveKm5} → 800 m @ {fiveK} → 1200 m @ {tenK} → 1600 m @ {thr}",
          "→ 1200 m @ {tenK} → 800 m @ {fiveK} → 400 m @ {fiveKm5}",
          "Recovery: 200 m easy jog after every rep. 6.4 km of work.",
          "Going up is easy. The way down — hitting 10k and 5k pace again after the 1600 — is the workout.",
        ],
      }),
      w12.functional(),
      w12.easy(7),
      w12.rest(),
      w12.long({
        title: "Broken HMP Block Long Run",
        arch: "Broken HMP Blocks",
        km: 18,
        hardKm: 10.5,
        main: [
          "4 km @ {easy}",
          "3 × 3.5 km @ {hmp} with two 1 km float jogs @ {long} between the blocks",
          "1.5 km cool-down jog @ {easy}",
          "Block 1 should feel too easy, block 3 honest. If block 3 falls apart, you ran block 1 too fast.",
        ],
        notes: ["Fuel rehearsal for 7 March: gel at km 7 and km 13, a few mouthfuls of water with each."],
      }),
      w12.social("bike", "18 km Saturday — bike commute, non-negotiable."),
    ],
  },
  {
    n: 13,
    phase: 2,
    title: "Sharpen, Don't Add",
    focus:
      "Last full week before the B-race. Volume eases slightly, specificity stays high: alternators teach you to recover at pace, and Saturday closes with 4 km at HMP.",
    days: [
      w13.strength("C", [
        "Volume trimmed ahead of race week",
        "Power Clean 3×3 @ 45 kg · Deadlift 2×5 @ 85 kg (deadlift week)",
        "Bench Press 3×6 @ 52.5 kg",
        "Armor at full dose: Single-Leg RDL · Leg Curl · Soleus · Tibialis · Suitcase March",
      ]),
      w13.quality({
        title: "Aussie Pace Alternators",
        arch: "Alternators",
        km: 10.5,
        hardKm: 4,
        wuKm: 1.5,
        cdKm: 1,
        rpe: "RPE 6–7 on, RPE 5 off",
        main: [
          "8 km continuous, alternating every kilometre:",
          "Odd km (1, 3, 5, 7) @ {hmp}",
          "Even km (2, 4, 6, 8) @ {long} — a fast float, never a jog",
          "No stopping between kilometres. The float is the workout: recovering while still moving is half-marathon fitness.",
        ],
      }),
      w13.functional(),
      w13.easy(7),
      w13.rest(),
      w13.long({
        title: "Fast-Finish Long Run",
        arch: "Fast-Finish",
        km: 16,
        hardKm: 4,
        main: ["11 km @ {long}", "4 km @ {hmp} — B-race rhythm, relaxed shoulders", "1 km cool-down jog @ {easy}"],
        notes: ["Wear next Sunday's race shoes and kit. Gel at km 7 and km 13."],
      }),
      w13.social("bike", "16 km Saturday and race week ahead — bike commute."),
    ],
  },
];
