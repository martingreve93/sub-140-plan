/**
 * PHASE 3 — PEAK (Weeks 14–20 · 1 Mar – 18 Apr 2027)
 * Includes the B-Race Half Marathon (Sun 7 Mar), its recovery week, Parkrun Test #3 (Sat 3 Apr)
 * and the two peak weeks. Volume: 34.6 (race) → 22 (recovery) → 41 → 43.5 → 25 (test) → 44 → 46 (peak).
 */
import { kit, springFuel } from "./helpers";
import type { Week } from "./types";

const w14 = kit(14);
const w15 = kit(15);
const w16 = kit(16);
const w17 = kit(17);
const w18 = kit(18);
const w19 = kit(19);
const w20 = kit(20);

export const PHASE3_PEAK: Week[] = [
  {
    n: 14,
    phase: 3,
    cutback: true,
    eventId: "brace",
    title: "B-Race: The Discipline Test",
    focus:
      "Mini-taper into the B-race half marathon on Sunday 7 March. The goal is not a maximal time — it is a perfectly paced 4:50–4:54/km from the first kilometre to the last. You are fixing September's mistake in public.",
    days: [
      w14.strength(
        "P",
        [
          "Power Clean 3×2 @ 42.5 kg · Back Squat 2×3 @ 70 kg · Bench Press 2×5 @ 50 kg",
          "Prehab at half volume: Soleus 2×12 · Tibialis 2×15 · Side-Plank Abduction 2×10/side · Suitcase March 2×30 s/side",
          "Out of the gym in 35 minutes feeling better than when you walked in",
        ],
        { noShift: true },
      ),
      w14.quality({
        title: "B-Race Pace Tune-Up",
        arch: "Race-Pace Reps",
        km: 8,
        hardKm: 4.5,
        wuKm: 2,
        cdKm: 0.9,
        rpe: "RPE 6–7",
        main: [
          "3 × 1.5 km @ 4:50–4:54/km (fixed B-race pace), each followed by a jog of about 300 m",
          "Check every 500 m split. The session is passed if no split is faster than 4:50 — not if you felt fast.",
          "If your zones say {hmp} is quicker than this, ignore them this week. Sunday is a pacing rehearsal.",
        ],
      }),
      w14.functional("Race week: attend at about 70%. Tell the coach you race Sunday — no jumping, no heavy legs, nothing to failure."),
      w14.rest("Mini-taper: Thursday reverts to rest. Optional 15 min mobility. Start drinking to thirst with electrolytes."),
      w14.rest("Rest. Carbohydrate focus today and tomorrow: rice, pasta, bread with every meal. Lay out race kit and pin the number."),
      w14.easy(4, {
        title: "Pre-Race Shakeout",
        subtitle: "4 km incl. strides",
        strides: true,
        notes: ["Twenty-five minutes of movement to keep the legs awake. Then feet up for the rest of the day."],
      }),
      {
        type: "race",
        eventId: "brace",
        title: "B-Race Half Marathon",
        subtitle: "21.1 km · 4:50–4:54/km",
        km: 22.6,
        hardKm: 21.1,
        wuKm: 1.5,
        warmup: [
          "Indoors or sheltered: ankle rocks, leg swings, 12 calf + 12 soleus raises. Keep a throwaway layer on until the start.",
          "1.5 km very easy jog @ {easy}, finishing 15 min before the start",
          "3 × 15 s strides at race pace — no faster",
        ],
        main: [
          "Km 0–5 @ 4:54/km → pass 5 km in about 24:30. It will feel absurdly easy. That is the point.",
          "Km 5–16 @ 4:50–4:54/km → 10 km in 48:20–49:00. Check every kilometre; tuck behind a group on the windy stretches.",
          "Km 16–21.1: only now, if you feel strong, squeeze to 4:45–4:50/km.",
          "Target finish 1:42:00–1:43:30. Anything faster than 4:50 before km 16 is a failed execution, even if the time is good.",
          "Windy day: hold the effort (RPE 6–7), share the work in a pack and accept slower headwind splits.",
        ],
        cooldown: [
          "Walk 10 minutes, dry layers on immediately",
          "Carbs + protein within 30 minutes, then a proper meal",
          "Legs up the wall 5 min in the evening. No stretching of sore muscles today.",
        ],
        fuel: [
          "Breakfast 3 h before: about 150 g of carbohydrate (oats or white bread, honey, banana, juice) + 500 ml water with electrolytes",
          "Gel 10 min before the start, then at km 7 and km 14",
          "Water at every aid station — two mouthfuls, even though it is cold",
        ],
        notes: [
          "Why hold back in a race? Because on 9 May you need to trust even pacing completely. A controlled 1:42–1:43 here is worth more than a ragged 1:40.",
          "Log the result in ⚡ Paces & Races.",
        ],
      },
    ],
  },
  {
    n: 15,
    phase: 3,
    cutback: true,
    title: "Absorb the Race",
    focus:
      "Mandatory recovery week. A half marathon at 99 kg leaves muscle damage you cannot feel after day three — the adaptation happens now, if you let it. Light impact, no intensity, Thursday off.",
    days: [
      w15.strength(
        "R",
        [
          "Recovery version: skip anything that is sore to load",
          "Circuit, 2–3 rounds: Goblet Squat 10 @ 16 kg · DB RDL 10 @ 2 × 14–16 kg · Row 10 · Push-Ups 8–10",
          "Upper body may go at normal loads; legs are movement only",
          "Prehab: Tibialis 2×20 · Side-Plank Abduction 2×10/side · calf raises bodyweight only",
        ],
        {
          noShift: true,
          notes: ["The day after a half marathon is not a power day. Peak Power Maintenance (Strength D) starts next Monday."],
        },
      ),
      w15.easy(6, {
        title: "Recovery Run",
        subtitle: "Post-race",
        notes: ["Slowest end of the range, walk breaks welcome. If the quads still hurt on stairs, swap this for 30 min easy on the Rower or bike."],
      }),
      w15.functional("Recovery week: 60–70% effort. No jumping, no heavy or eccentric leg work. Upper body and core can go hard."),
      w15.rest("Recovery week: Thursday reverts to rest."),
      w15.rest(),
      w15.long({
        title: "Easy Long Run",
        arch: "Easy Aerobic",
        km: 11,
        hardKm: 0,
        main: ["11 km continuous @ {long} — slower half of the range", "No pick-ups. You should finish wanting more: that appetite is spent next week."],
      }),
      w15.social("bike", "post B-race recovery week — bike commute."),
    ],
  },
  {
    n: 16,
    phase: 3,
    title: "Re-light the Top End",
    focus:
      "Recovered and race-proven, you now raise the ceiling: VO₂ kilometres on Tuesday pull threshold and HMP up behind them. Monday's strength switches to low-volume, fast bar speed.",
    days: [
      w16.strength("D", [
        "Power Clean 3×3 @ 45 kg — maximum bar speed",
        "Back Squat 3×3 @ 77.5 kg · 3 RIR",
        "Bench Press 2×5 @ 52.5 kg",
        "Prehab: Bulgarian Split Squat 2×6/leg · Single-Leg RDL 2×8/leg · Soleus 3×12 · Tibialis 2×20 · Side-Plank Abduction 2×12/side · Suitcase March 2×45 s/side",
      ]),
      w16.quality({
        title: "VO₂ Max Kilometre Reps",
        arch: "VO₂ Max",
        km: 10,
        hardKm: 5,
        wuKm: 2.1,
        cdKm: 1.5,
        rpe: "RPE 9",
        main: [
          "5 × 1 km @ {vo2} with 2:30 jog (about 350 m)",
          "Reps 1–2 at the slow end of the range. If rep 5 is your fastest, you paced it perfectly.",
          "Track or a measured flat kilometre — pacing by feel does not work at this intensity.",
        ],
      }),
      w16.functional(),
      w16.easy(7),
      w16.rest(),
      w16.long({
        title: "Progression Long Run",
        arch: "Progression Long Run",
        km: 15,
        hardKm: 1,
        main: ["5 km @ {easy}", "5 km @ {long}", "3 km @ {steady}", "1 km @ {hmp}", "1 km cool-down jog @ {easy}"],
        notes: ["One gel at km 8 — keep training the gut."],
      }),
      w16.social("run", "Saturday stayed at 15 km, so the run commute adds safe aerobic volume (41 km week)."),
    ],
  },
  {
    n: 17,
    phase: 3,
    title: "Specific Strength",
    focus:
      "43.5 km. Broken threshold with strides on Tuesday, and 12 km at half-marathon pace inside a 19 km long run on Saturday. This is the hardest pair of sessions before the peak block.",
    days: [
      w17.strength("D", [
        "Power Clean 3×3 @ 47.5 kg",
        "Back Squat 3×3 @ 80 kg · 3 RIR",
        "Strict Press 2×5 @ 35 kg",
        "Prehab: Bulgarian Split Squat 2×6/leg · Single-Leg RDL 2×8/leg · Soleus 3×12 · Tibialis 2×20 · Side-Plank Abduction 2×12/side · Suitcase March 2×45 s/side",
      ]),
      w17.quality({
        title: "Broken Threshold + Strides",
        arch: "Broken Threshold",
        km: 11.5,
        hardKm: 7.8,
        wuKm: 1.5,
        cdKm: 1,
        rpe: "RPE 7–8, strides RPE 9",
        main: [
          "2 sets of: 3 km @ {thr} → 2 min jog → 3 × 300 m @ {fiveKm5} with 100 m walk-jog",
          "The walk-jog after the last 300 doubles as the recovery between sets",
          "The 300s should feel smooth and quick, not desperate. Speed on tired legs is what closes a half marathon.",
        ],
      }),
      w17.functional(),
      w17.easy(8),
      w17.rest(),
      w17.long({
        title: "Broken HMP Block Long Run",
        arch: "Broken HMP Blocks",
        km: 19,
        hardKm: 12,
        main: [
          "4 km @ {easy}",
          "3 × 4 km @ {hmp} with two 1 km float jogs @ {long} between the blocks",
          "1 km cool-down jog @ {easy}",
          "That is 12 km at race pace in total. Run each block as evenly as a metronome — check the watch every kilometre, not every 200 m.",
        ],
        notes: ["Gels at km 6, 12 and 17 with water. From Week 19 this becomes mandatory with electrolytes."],
      }),
      w17.social("bike", "19 km Saturday — bike commute."),
    ],
  },
  {
    n: 18,
    phase: 3,
    cutback: true,
    eventId: "parkrun3",
    title: "Parkrun Test #3 — Sub-1:40 Check",
    focus:
      "Cutback and final benchmark. Saturday's 5k decides the race-day pace: 21:45 or faster puts sub-1:40 on the table. Thursday reverts to rest so you arrive fresh — and absorb the last two big weeks.",
    days: [
      w18.strength("D", [
        "Test-week dose — 2 sets",
        "Power Clean 2×3 @ 45 kg · Back Squat 2×3 @ 77.5 kg",
        "Bench Press 2×5 @ 52.5 kg",
        "Prehab at 2 sets: Single-Leg RDL · Soleus · Tibialis · Side-Plank Abduction · Suitcase March",
      ]),
      w18.quality({
        title: "Descending Ladder Sharpener",
        arch: "Pace Ladder",
        km: 9,
        hardKm: 3.2,
        wuKm: 2.4,
        cdKm: 2,
        rpe: "RPE 8–9",
        main: [
          "1200 m @ {tenK} → 800 m @ {fiveK} → 400 m @ {fiveKm5}, each followed by 200 m easy jog",
          "Then 4 × 200 m @ {threeK} with 200 m jog",
          "Faster as it gets shorter. Leave the track feeling quick, not tired.",
        ],
      }),
      w18.functional("Test week: 80% effort, no heavy leg work, no jumping."),
      w18.rest("Cutback week: Thursday reverts to rest."),
      w18.rest("Rest. Early night — warm-up starts 08:20."),
      w18.parkrun(
        3,
        3,
        "Purpose: validate sub-1:40 readiness. ≤ 21:45 → race the A-goal at 4:44/km. 21:46–22:10 → target 1:41–1:42 (4:48–4:50/km). Slower → commit to the B-goal at 4:54/km and run it perfectly.",
      ),
      w18.social("bike", "the day after a 100% 5k effort — bike commute."),
    ],
  },
  {
    n: 19,
    phase: 3,
    title: "Peak I",
    focus:
      "First peak week (44 km) and the start of spring. From now on every Saturday long run carries mandatory gels and electrolytes — at 99 kg, rising temperatures change the fuelling equation.",
    days: [
      w19.strength("D", [
        "Power Clean 3×3 @ 47.5 kg",
        "Back Squat 3×3 @ 80 kg · 3 RIR",
        "Bench Press 2×5 @ 52.5–55 kg",
        "Prehab: Bulgarian Split Squat 2×6/leg · Single-Leg RDL 2×8/leg · Soleus 3×12 · Tibialis 2×20 · Side-Plank Abduction 2×12/side · Suitcase March 2×45 s/side",
      ]),
      w19.quality({
        title: "Aussie Pace Alternators",
        arch: "Alternators",
        km: 11,
        hardKm: 5,
        wuKm: 1,
        cdKm: 1,
        rpe: "RPE 6–7 on, RPE 5 off",
        main: [
          "9 km continuous, alternating every kilometre:",
          "Odd km (1, 3, 5, 7, 9) @ {hmp}",
          "Even km (2, 4, 6, 8) @ {long} — a fast float, never a jog",
          "One kilometre longer than Week 13 and it starts and ends at race pace. Zones are fresh from Parkrun #3.",
        ],
      }),
      w19.functional(),
      w19.easy(8),
      w19.rest(),
      w19.long({
        title: "Fast-Finish Long Run",
        arch: "Fast-Finish",
        km: 20,
        hardKm: 5,
        main: [
          "14 km @ {long}",
          "5 km @ {hmp} — race pace on 14 km of fatigue",
          "1 km cool-down jog @ {easy}",
          "The last 5 km are the race's final 5 km. Practise the thought: 'this is where I am stronger than everyone around me.'",
        ],
        fuel: springFuel(20),
      }),
      w19.social("bike", "20 km Saturday — bike commute."),
    ],
  },
  {
    n: 20,
    phase: 3,
    title: "Peak II — The Biggest Week",
    focus:
      "46 km and the race simulation: 21 km with 13.5 km at goal pace, three weeks before May 9. Full dress rehearsal — shoes, kit, breakfast, gels. After Saturday, the hay is in the barn.",
    days: [
      w20.strength("D", [
        "Last heavy session of the plan",
        "Power Clean 3×3 @ 47.5 kg · Back Squat 3×3 @ 80 kg · 3 RIR",
        "Strict Press 2×5 @ 35 kg",
        "Prehab: Bulgarian Split Squat 2×6/leg · Single-Leg RDL 2×8/leg · Soleus 3×12 · Tibialis 2×20 · Side-Plank Abduction 2×12/side · Suitcase March 2×45 s/side",
      ]),
      w20.quality({
        title: "Progressive Cut-Down Tempo",
        arch: "Cut-Down",
        km: 11,
        hardKm: 5,
        wuKm: 1,
        cdKm: 1,
        rpe: "RPE 4 building to RPE 9",
        main: [
          "9 km continuous — one gear every 2 km:",
          "Km 1–2 @ {long}",
          "Km 3–4 @ {steady}",
          "Km 5–6 @ {hmp}",
          "Km 7–8 @ {thr}",
          "Km 9 @ {fiveK}",
          "The Week 3 session grown up. Every gear change is a decision; the last kilometre is a statement.",
        ],
      }),
      w20.functional(),
      w20.easy(9),
      w20.rest(),
      w20.long({
        title: "Race-Simulation Long Run",
        arch: "Broken HMP Blocks",
        km: 21,
        hardKm: 13.5,
        main: [
          "5 km @ {easy}",
          "3 × 4.5 km @ {hmp} with two 1 km float jogs @ {long} between the blocks",
          "0.5 km cool-down jog, then walk",
          "If Parkrun #3 validated the A-goal, run the blocks at 4:44/km. Start at the race's start time, in race kit.",
        ],
        fuel: springFuel(21),
        notes: ["Peak long run. Eat the exact race breakfast three hours before. Whatever works today is the race plan — change nothing after this."],
      }),
      w20.social("bike", "21 km Saturday — bike commute. The hardest week of the plan is done."),
    ],
  },
];
