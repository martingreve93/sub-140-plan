/**
 * PHASE 4 — TAPER & A-RACE (Weeks 21–23 · 19 Apr – 9 May 2027)
 * Progressive mileage drop (37 → 31 → 15 + race), sharp HMP work, mobility-only Mondays.
 * A-Race Half Marathon: Sunday 9 May 2027.
 */
import { kit, springFuel } from "./helpers";
import type { Week } from "./types";

const w21 = kit(21);
const w22 = kit(22);
const w23 = kit(23);

const TAPER_LOAD = [
  "No barbell. Mobility flow 8 min → foam roll quads, glutes, TFL, calves 7 min",
  "Activation + core: Glute Bridge 2×12 · Side-Plank Abduction 2×8/side · Tibialis 1×15 · Deadbug 2×8/side · bodyweight calf raises 2×12",
];

export const PHASE4_TAPER: Week[] = [
  {
    n: 21,
    phase: 4,
    title: "Taper I — Drop Volume, Keep Speed",
    focus:
      "Volume falls about 20% but intensity stays: the fitness is built, now you shed fatigue. Strength becomes mobility and activation only. Expect to feel flat mid-week — that is the taper working.",
    days: [
      w21.strength("T", TAPER_LOAD, { noShift: true }),
      w21.quality({
        title: "Sharp HMP Intervals",
        arch: "HMP Intervals",
        km: 10,
        hardKm: 6,
        wuKm: 1.6,
        cdKm: 1,
        rpe: "RPE 6–7",
        main: [
          "3 × 2 km @ {hmp} with 90 s jog",
          "Then 4 × 100 m strides @ {fiveK} with 100 m walk",
          "A-goal validated at Parkrun #3? Run the blocks at exactly 4:44/km. Lock the rhythm into your legs.",
        ],
      }),
      w21.functional("Taper: 80% effort. No max lifts, no jumping, nothing to failure."),
      w21.easy(6),
      w21.rest(),
      w21.long({
        title: "Progression Long Run",
        arch: "Progression Long Run",
        km: 16,
        hardKm: 2,
        main: ["10 km @ {long}", "3 km @ {steady}", "2 km @ {hmp}", "1 km cool-down jog @ {easy}"],
        fuel: springFuel(16),
      }),
      w21.social("bike", "taper week with a 16 km Saturday — bike commute."),
    ],
  },
  {
    n: 22,
    phase: 4,
    title: "Taper II — Sharpen",
    focus:
      "31 km. Short, sharp touches of race pace and 5k speed; everything else easy. Sleep is now your most important training session.",
    days: [
      w22.strength("T", TAPER_LOAD, { noShift: true }),
      w22.quality({
        title: "Race-Pace Sandwich",
        arch: "Taper Fartlek",
        km: 9,
        hardKm: 5,
        wuKm: 2,
        cdKm: 1,
        rpe: "RPE 6–7, minutes at RPE 8–9",
        main: [
          "2 km @ {hmp} → 2 min jog",
          "4 × 1 min @ {fiveK} / 1 min float @ {easy} → 2 min jog",
          "2 km @ {hmp}",
          "The second 2 km should feel easier than the first. That is sharpness arriving.",
        ],
      }),
      w22.functional("Taper: 70% effort. Tell the coach you race in ten days — no heavy legs, no jumping, no eccentric-heavy work."),
      w22.easy(5),
      w22.rest(),
      w22.long({
        title: "Fast-Finish Long Run",
        arch: "Fast-Finish",
        km: 12,
        hardKm: 2,
        main: ["9 km @ {long}", "2 km @ {hmp} — exactly race pace, not a second faster", "1 km cool-down jog @ {easy}"],
        fuel: springFuel(12),
        notes: ["Last dress rehearsal: race breakfast, race kit, race gel."],
      }),
      w22.social("bike", "taper week — bike commute."),
    ],
  },
  {
    n: 23,
    phase: 4,
    eventId: "arace",
    title: "Race Week — A-Race Half Marathon",
    focus:
      "Sunday 9 May 2027. Twenty-two weeks of work are done; this week only keeps the legs awake. Nothing new: no new shoes, food, or heroics. Arrive at the start line slightly bored and very rested.",
    days: [
      w23.strength(
        "T",
        ["20 minutes only: mobility flow + foam roll", "Activation: Glute Bridge 2×10 · Side-Plank Abduction 1×8/side · Deadbug 1×8/side"],
        { noShift: true },
      ),
      w23.quality({
        title: "Race Primer",
        arch: "Race-Pace Reps",
        km: 7,
        hardKm: 3,
        wuKm: 2,
        cdKm: 0.6,
        rpe: "RPE 6–7",
        main: [
          "3 × 1 km @ {hmp} with 90 s jog — use your exact goal pace for Sunday",
          "Then 4 × 100 m strides @ {fiveK} with 100 m walk",
          "Done in under 45 minutes. It should feel like you are holding a horse back.",
        ],
      }),
      w23.functional(
        "Race week: attend at 50% — technique, mobility and upper body only. Zero jumping, zero leg loading, nothing to failure. If you feel tired or the class is leg-heavy, do the mobility flow at the back of the room instead.",
      ),
      w23.easy(5, { strides: true, notes: ["Last proper run. Begin carbohydrate loading tomorrow."] }),
      w23.rest(
        "Rest. Carb-load today and tomorrow: about 7–8 g per kg per day (roughly 700–800 g) from rice, pasta, bread, juice — low fibre, familiar food. Sip electrolytes through the day.",
      ),
      w23.easy(3, {
        title: "Pre-Race Shakeout",
        subtitle: "3 km incl. strides",
        strides: true,
        notes: ["Twenty minutes, then off your feet. Pin the number, charge the watch, lay out kit and three gels."],
      }),
      {
        type: "race",
        eventId: "arace",
        title: "A-Race Half Marathon",
        subtitle: "21.1 km · Sub-1:40 at 4:44/km",
        km: 22.6,
        hardKm: 21.1,
        wuKm: 1.5,
        warmup: [
          "Wake 3.5 h before the start. Ankle rocks, leg swings, calf + soleus raises at home or in the start area.",
          "1.5 km very easy jog @ {easy}, finishing 15 min before the start",
          "3 × 15 s strides at 4:44/km — no faster. Into the pen calm.",
        ],
        main: [
          "Km 0–5 @ 4:47/km → 5 km in about 23:57. Bank patience, not time.",
          "Km 5–15 @ 4:44/km → 10 km in about 47:39, 15 km in about 1:11:21. Metronome. Drink at every station.",
          "Km 15–20 @ 4:41–4:42/km. This is where the runner who closed in 5:00/km 'feeling very strong' last September cashes in properly.",
          "Last 1.1 km: empty the tank. Count down the 400 m markers.",
          "Goal ladder — A: sub-1:40:00 (4:44/km) · B: sub-1:43:30 (4:54/km) · C: PB under 1:50:30. Which one you start at was decided by Parkrun #3, not by adrenaline.",
          "Warm day (15°C+): start 3 s/km slower, pour water over head and neck at every station, and judge by effort until km 10.",
        ],
        cooldown: [
          "Walk 10–15 minutes. Drink 500 ml with electrolytes straight away.",
          "Carbs + protein within 30 minutes",
          "No running for 3 days, then easy only for 10. You have earned it.",
        ],
        fuel: [
          "Breakfast 3 h before: about 150 g of carbohydrate + 500 ml water with 700 mg sodium",
          "Gel 10 min before the start, then at km 6, km 12 and km 17 — each with water",
          "150–200 ml at every aid station. Above 15°C: one cup to drink, one over the head.",
        ],
        notes: [
          "Full split tables for all three goals are in ⚡ Paces & Races.",
          "Log the result there afterwards.",
        ],
      },
    ],
  },
];
