import { STRENGTH } from "./strength";
import type { Commute, Season, Session, StrengthId } from "./types";

/** Copenhagen weather periodisation: Weeks 1–12 deep winter, 13–18 thaw, 19–23 spring warm-up. */
export function seasonOf(week: number): Season {
  return week <= 12 ? "winter" : week <= 18 ? "thaw" : "spring";
}

export const SEASONS: Record<Season, { tag: string; temp: string; guidance: string[] }> = {
  winter: {
    tag: "❄️ Winter",
    temp: "0–4°C · dark · coastal wind",
    guidance: [
      "Indoor tendon warm-up on the Rower before every run. A cold Achilles and soleus under 99 kg is the classic winter strain.",
      "Strong headwind, rain or sleet: run by RPE/effort, not GPS pace. 10–20 s/km slower into the wind is correct — do not win it back downwind.",
      "Dark and wet: headlamp plus reflective layer, shorter stride on slick cobbles and painted lines, choose lit flat loops (Søerne, Fælledparken, Amager Strandpark).",
      "Dress for 10 minutes in: thin merino base, wind shell, gloves, buff. You should feel slightly cold when you start.",
    ],
  },
  thaw: {
    tag: "🌬️ Late winter",
    temp: "2–9°C · gusty · brighter",
    guidance: [
      "Still cold enough to matter: keep the Rower warm-up before quality and long runs.",
      "March winds off Øresund are the strongest of the plan. Out-and-back routes, effort over pace on the headwind leg.",
      "Daylight returns — move key sessions into the light when you can, and start practising gels on runs over 15 km.",
    ],
  },
  spring: {
    tag: "☀️ Spring heat prep",
    temp: "8–17°C · rising into race day",
    guidance: [
      "Mid-run fueling and electrolytes are mandatory on every Saturday long run from here to May 9.",
      "At 99 kg your sweat rate climbs fast above 12°C. Start hydrated, carry a soft flask, and weigh in before/after to learn your losses.",
      "First warm days feel harder than the pace suggests. Hold the effort and allow 3–5 s/km drift — heat adaptation takes about 10 days.",
      "Rehearse race kit now: singlet, cap, the exact gels and breakfast you will use on May 9.",
    ],
  },
};

const INDOOR: Record<Season, string> = {
  winter:
    "Indoors (8 min): 4 min easy Rower @ 18–20 spm to heat the Achilles and soleus → 10/side ankle dorsiflexion rocks, 10/side leg swings, 12 slow straight-knee + 12 bent-knee calf raises, 8/side lunge-in-place",
  thaw: "Indoors (6 min): 3 min easy Rower → 10/side ankle rocks, 10/side leg swings, 12 bent-knee soleus raises, 8/side lunge-in-place with rotation",
  spring:
    "Pre-run (5 min): 250 ml water with electrolytes, then 10/side leg swings, 10/side ankle rocks, 12 calf raises, 8/side lunge with rotation — add 3 min on the Rower if it is below 8°C",
};

export const LEG_FLUSH =
  "Leg flush (5 min): legs up the wall 2 min → calf and hip-flexor stretch 45 s/side → foam roll quads, glutes and TFL (never grind directly on the IT band)";

/** Mandatory spring long-run fueling for a 99 kg runner. */
export function springFuel(km: number): string[] {
  const gels =
    km >= 19
      ? "Gels: one 25–30 g carb gel at km 6, km 12 and km 17 — each with a few mouthfuls of water"
      : km >= 14
        ? "Gels: one 25–30 g carb gel at km 6 and km 12 — each with a few mouthfuls of water"
        : "Gel: one 25–30 g carb gel at km 6 with water — race-day rehearsal, even though the run is short";
  return [
    "Before: 500 ml water with 500–700 mg sodium, finished 60–90 min pre-run. Normal breakfast 2–3 h out.",
    gels,
    "Fluid: carry a 500 ml soft flask with electrolytes and sip every 2 km (aim for 400–600 ml per hour); loop past a tap or kiosk to refill on 18 km+ runs.",
    "After: weigh in dry. Every 1 kg lost = 1 L deficit → drink 1.5× that over the next 3 hours, with sodium.",
  ];
}

interface QualityArgs {
  title: string;
  arch: string;
  km: number;
  hardKm: number;
  wuKm: number;
  cdKm: number;
  main: string[];
  rpe: string;
  notes?: string[];
}

interface LongArgs {
  title: string;
  arch: string;
  km: number;
  hardKm: number;
  main: string[];
  notes?: string[];
  fuel?: string[];
}

/** Session builders bound to a week number so warm-ups, cool-downs and weather notes match the season. */
export function kit(week: number) {
  const season = seasonOf(week);
  const after =
    season === "winter"
      ? "Get indoors and into dry layers within 10 minutes. "
      : season === "thaw"
        ? "Wind shell back on straight away. "
        : "Drink 500 ml with electrolytes straight away. ";

  const wu = (km: number): string[] => [
    INDOOR[season],
    `Outdoors: ${km} km jog @ {easy} — start slower than feels necessary; the drills and strides below all sit inside this distance`,
    "Drills + strides: 2 × 20 m A-skips, 2 × 20 m high knees, then 4 × 15 s strides building to {fiveK} with walk-back recovery",
  ];

  const cd = (km: number): string[] => [`${km} km jog @ {easy} — genuinely slow, shake the arms out`, `${after}${LEG_FLUSH}`];

  const effortRule = (rpe: string): string =>
    season === "winter"
      ? `Wind & sleet rule: in a headwind above ~8 m/s or on slick ground, run this by effort (${rpe}) and ignore GPS pace — 10–20 s/km slower into the wind is correct. Run the reps out-and-back so the wind evens out.`
      : season === "thaw"
        ? `Wind rule: on gusty coastal days run by effort (${rpe}), not GPS. Out-and-back reps, relax into the headwind leg.`
        : `Heat rule: above ~15°C hold the effort (${rpe}) and allow 3–5 s/km drift. Sip electrolytes during recoveries.`;

  const easyWeather =
    season === "winter"
      ? "Ice, sleet or a gale: pace is irrelevant today. Effort only, shorten the stride, stay upright."
      : season === "thaw"
        ? "Windy day: let the pace float 10–15 s/km either side — effort stays the same."
        : "Warm day: carry water on anything over 45 minutes and keep the effort honest, not the pace.";

  return {
    season,
    wu,
    cd,

    strength(id: StrengthId, load: string[], opts: { notes?: string[]; noShift?: boolean; title?: string } = {}): Session {
      const s = STRENGTH[id];
      return {
        type: "strength",
        strengthId: id,
        title: opts.title ?? s.name,
        subtitle: `${s.minutes} min`,
        km: 0,
        hardKm: 0,
        minutes: s.minutes,
        load,
        notes: opts.notes,
        noShift: opts.noShift,
      };
    },

    quality(a: QualityArgs): Session {
      return {
        type: "quality",
        title: a.title,
        subtitle: a.arch,
        km: a.km,
        hardKm: a.hardKm,
        wuKm: a.wuKm,
        cdKm: a.cdKm,
        warmup: wu(a.wuKm),
        main: [...a.main, effortRule(a.rpe)],
        cooldown: cd(a.cdKm),
        notes: a.notes,
      };
    },

    long(a: LongArgs): Session {
      return {
        type: "long",
        title: a.title,
        subtitle: a.arch,
        km: a.km,
        hardKm: a.hardKm,
        warmup: [
          INDOOR[season],
          "Outdoors: start today's first 10 minutes at the easy end of {easy} — no drills, just let the stride open up on its own",
        ],
        main: [...a.main, effortRule("RPE 4–5 on the easy kilometres")],
        cooldown: [
          "Walk 3–5 min before you stop completely",
          `${after}${LEG_FLUSH}`,
          "Refuel within 45 min: ~30 g protein plus a proper carbohydrate meal — a 99 kg body needs it to rebuild",
        ],
        notes: a.notes,
        fuel: a.fuel,
      };
    },

    easy(km: number, opts: { title?: string; subtitle?: string; notes?: string[]; strides?: boolean } = {}): Session {
      const main = [
        `${km} km continuous @ {easy} — RPE 3–4, full-sentence conversation`,
        "Flat route, quick light cadence (170+ steps/min) to keep per-stride impact down",
        easyWeather,
      ];
      if (opts.strides) main.splice(1, 0, "Last ~400 m of today's distance: 4 × 20 s relaxed strides @ {fiveK} with walk-back recovery — sharper legs, not tired legs");
      return {
        type: "easy",
        title: opts.title ?? "Easy Zone 2 Aerobic Run",
        subtitle: opts.subtitle,
        km,
        hardKm: 0,
        warmup: [INDOOR[season], "First kilometre very gentle @ {easy} — it is part of the warm-up"],
        main,
        cooldown: ["Walk 2–3 min", `${after}${LEG_FLUSH}`],
        notes: opts.notes,
      };
    },

    social(mode: Commute, why: string): Session {
      const run = mode === "run";
      return {
        type: "social",
        title: run ? "Social Run + Run Commute" : "Social Run + Bike Commute",
        subtitle: run ? "2 + 5 + 2 km" : "5 km run · 2 km bike each way",
        km: run ? 9 : 5,
        hardKm: 0,
        commute: mode,
        warmup: [
          run
            ? "2 km jog to the meet-up @ {easy} — this is your warm-up, keep it genuinely slow"
            : "2 km easy bike to the meet-up — spin the legs loose with zero impact",
        ],
        main: [
          "5 km social run at conversational pace ({easy}) — the group is for company, not for training",
          "If the group runs faster than your Zone 2, drift to the back or run your own pace. No ego kilometres on Sunday.",
        ],
        cooldown: [run ? "2 km jog home @ {easy}" : "2 km easy bike home — light gear, high cadence", LEG_FLUSH],
        notes: [`Coach-prescribed ${run ? "RUN" : "BIKE"} commute: ${why}`],
      };
    },

    functional(scale?: string): Session {
      return {
        type: "functional",
        title: "Coached High-Intensity Functional Class",
        subtitle: "Fixed anchor",
        km: 0,
        hardKm: 0,
        minutes: 60,
        main: [
          "60 min coached class — follow the coach's programming. This is the fixed mid-week intensity anchor the whole plan is built around.",
          "Go hard on engine, upper-body and core pieces. Treat heavy lower-body barbell work as technique (≤ 80%) so it does not duplicate Monday.",
        ],
        notes: [
          ...(scale ? [scale] : []),
          "Impact budget (99 kg): step down from box jumps, cap skipping and double-unders, and swap any running piece longer than 400 m for the Rower or bike. Your running impact is spent on Tuesday and Saturday.",
        ],
      };
    },

    rest(note?: string): Session {
      return {
        type: "rest",
        title: "Complete Rest Day",
        km: 0,
        hardKm: 0,
        notes: [
          note ??
            "No training. Walk, sleep 8 hours, eat normally. Friday rest is what makes Saturday's long run productive instead of destructive.",
          "Optional: 10 min gentle mobility — ankle rocks, 90/90 hips, calf stretch. Nothing that raises your heart rate.",
        ],
      };
    },

    medical(day: number): Session {
      return {
        type: "medical",
        title: `Strict Medical Rest — Day ${day} of 7`,
        subtitle: "Dental block",
        km: 0,
        hardKm: 0,
        notes: [
          "Dental recovery: no running, lifting, rowing or class. Raised blood pressure, impact and straining all work against healing.",
          day <= 2
            ? "Days 1–2: rest properly. Head elevated, soft food, fluids. Short flat walks only if your dentist allows."
            : day <= 5
              ? "Easy walking (20–30 min, flat) and gentle ankle/hip mobility are fine once your dentist has cleared light activity."
              : "Nearly there. Easy walks, normal eating if comfortable. Lay out kit for Thursday's 6 km return run.",
          "Fitness reality check: 7 days off costs about 1–2% aerobic fitness and it returns within 10 days. Your tendons get a bonus deload after six weeks of new load.",
          "Always follow your dentist's instructions over this plan. If anything bleeds, throbs or swells, the return run waits.",
        ],
      };
    },

    parkrun(n: 1 | 2 | 3, cdKm: number, purpose: string): Session {
      return {
        type: "test",
        eventId: `parkrun${n}`,
        title: `Parkrun 5k Test #${n}`,
        subtitle: "100% effort",
        km: 3 + 5 + cdKm,
        hardKm: 5,
        wuKm: 3,
        cdKm: cdKm,
        warmup: [
          INDOOR[season],
          "3 km jog @ {easy}, timed to finish about 10 min before the 09:00 start",
          "Drills + strides: 2 × 20 m A-skips, 2 × 20 m high knees, then 4 × 15 s strides building to {fiveK} — last stride 3 min before the gun, all inside the 3 km",
        ],
        main: [
          "5 km Copenhagen Parkrun @ 100% effort",
          "Km 1: {fiveK} plus 3–4 s. The only mistake available today is going out too fast.",
          "Km 2–4: lock onto {fiveK} or a touch quicker. Pick off one runner at a time, tuck in behind someone on the windy side.",
          "Km 5: everything that is left — wind up the kick from 400 m out.",
          season === "spring"
            ? "Warm or still day: perfect conditions, no excuses needed."
            : "Windy or icy morning: race it by effort anyway and note the conditions in the log — a 22:30 in a gale can be worth 22:00.",
        ],
        cooldown: [`${cdKm} km very easy jog @ {easy} — walk the first 3 minutes`, `${after}${LEG_FLUSH}`],
        notes: [
          purpose,
          "Enter the time in ⚡ Paces & Races and tap 'Use for zones' — every pace badge in all 23 weeks recalculates.",
        ],
      };
    },
  };
}
