import type { StrengthId } from "./types";

export interface Exercise {
  name: string;
  dose: string;
  cue: string;
  /** Injury-prevention target, shown as a tag */
  tag?: "ITBS" | "Shin" | "Power" | "Core";
}

export interface Block {
  title: string;
  minutes: number;
  items: Exercise[];
}

export interface StrengthSession {
  id: StrengthId;
  name: string;
  short: string;
  when: string;
  minutes: number;
  goal: string;
  blocks: Block[];
}

export const ONE_RM = [
  { lift: "Back Squat", kg: 100 },
  { lift: "Deadlift", kg: 110 },
  { lift: "Bench Press", kg: 67.5 },
  { lift: "Power Clean", kg: 60 },
  { lift: "Strict Press", kg: 47.5 },
] as const;

export const ROOM_RULES = [
  "Room is 7 × 4 m: every movement is done in place. No walking farmer's carries, no Nordic curls.",
  "Carry replacement → Single-Arm Heavy DB Suitcase March in Place (pelvic anti-drop stability).",
  "Nordic replacement → DB Lying Leg Curl on the flat bench (hamstring knee-flexion strength).",
  "Equipment used: barbell + plates, squat rack, flat/adjustable bench, dumbbells, Rower, jump rope.",
];

const SUITCASE: Exercise = {
  name: "Single-Arm Heavy DB Suitcase March in Place",
  dose: "3 × 45 s/side @ 24–30 kg",
  cue: "Heavy DB in one hand, march on the spot and pause 2 s with the knee at hip height. Hips stay level and ribs stacked — do not lean away from the DB. Trains the same pelvic anti-drop strength that keeps the IT band quiet.",
  tag: "ITBS",
};
const SOLEUS: Exercise = {
  name: "Bent-Knee Soleus Calf Raise",
  dose: "3 × 15 heavy",
  cue: "Knees stay bent ~30° for the whole set (seated with heavy DBs on the thighs, or standing in the rack). 2 s up, 1 s pause, 3 s down. The soleus takes the biggest load of any muscle when you run — at 99 kg this is your shin-splint insurance.",
  tag: "Shin",
};
const TIBIALIS: Exercise = {
  name: "Tibialis Wall Raise",
  dose: "3 × 20",
  cue: "Back against the wall, heels 30 cm out, legs straight. Pull the toes up hard, lower slowly. Burning shins by rep 15 means it is working.",
  tag: "Shin",
};
const SL_RDL: Exercise = {
  name: "Single-Leg DB RDL",
  dose: "3 × 8/leg @ 14–18 kg",
  cue: "DB in the opposite hand, hips square to the floor, soft knee, 3 s down. Feel the standing-leg glute and hamstring, not the lower back.",
  tag: "ITBS",
};
const SIDE_PLANK: Exercise = {
  name: "Side-Plank Hip Abduction",
  dose: "3 × 12/side",
  cue: "Side plank on the forearm, lift the top leg slightly behind the hip line with toes pointing forward or down. That angle hits glute medius instead of the TFL — the TFL is what tightens the IT band.",
  tag: "ITBS",
};
const LEG_CURL: Exercise = {
  name: "DB Lying Leg Curl on Bench",
  dose: "3 × 10–12 @ 8–12 kg",
  cue: "Lie face down on the flat bench, squeeze a DB between the feet, curl to 90° and lower for 3 s. Hips stay pressed into the bench.",
};
const BSS: Exercise = {
  name: "DB Bulgarian Split Squat",
  dose: "3 × 8/leg @ 16–20 kg DBs",
  cue: "Rear foot on the bench, slight forward lean, front knee tracks over the 2nd–3rd toe and never caves inward. Your number-one ITBS exercise: single-leg strength with the pelvis held level.",
  tag: "ITBS",
};

export const STRENGTH: Record<StrengthId, StrengthSession> = {
  A: {
    id: "A",
    name: "Strength A — Lower Body, Knee Tracking, Shin/Soleus & Core Armor",
    short: "A · Lower",
    when: "Phase 1 · Mondays (Weeks 1–6)",
    minutes: 60,
    goal: "Build the squat pattern and single-leg control, then armor the calf–shin complex and the lateral hip.",
    blocks: [
      {
        title: "Warm-Up",
        minutes: 10,
        items: [
          { name: "Easy Row", dose: "3 min @ 18–20 spm", cue: "Raise tissue temperature in the Achilles and soleus before any loaded ankle work." },
          { name: "Ankle Dorsiflexion Rocks", dose: "10/side", cue: "Half-kneeling, heel glued down, knee travels over the 2nd–3rd toe." },
          { name: "World's Greatest Stretch", dose: "6/side", cue: "Lunge, elbow to instep, rotate and reach to the ceiling." },
          { name: "Glute Bridges", dose: "12 reps", cue: "2 s squeeze at the top, ribs down." },
          { name: "Lateral Hip Abductions", dose: "10/side", cue: "Side-lying, top leg slightly behind the hip, toes down — glute medius, not TFL." },
          { name: "Squat Ramp-Up", dose: "20 kg × 8 → 45 kg × 5 → 60 kg × 3", cue: "Same depth and tempo as the working sets. Knees out." },
        ],
      },
      {
        title: "Primary Strength",
        minutes: 20,
        items: [
          { name: "Back Squat", dose: "3 × 6–8 @ 67.5–72.5 kg · 2–3 RIR", cue: "3 s down, drive up fast, knees track over the toes. Rest 2–3 min. Never grind — the goal is strength without soreness that ruins Tuesday." },
          BSS,
        ],
      },
      {
        title: "Posterior & Lower-Leg Armor",
        minutes: 15,
        items: [
          LEG_CURL,
          { name: "Heavy Standing Calf Raise", dose: "3 × 12", cue: "Barbell on the back or heavy DB in hand, forefoot on a plate, full range, 2 s pause at the top.", tag: "Shin" },
          SOLEUS,
          TIBIALIS,
        ],
      },
      {
        title: "Core & Anti-Drop Stability",
        minutes: 15,
        items: [
          SUITCASE,
          { name: "Hardstyle Plank", dose: "3 × 20 s", cue: "Maximum tension: squeeze glutes, pull elbows toward toes. 20 hard seconds beats 2 lazy minutes.", tag: "Core" },
          { name: "Deadbug", dose: "3 × 8/side", cue: "Lower back pressed into the floor, exhale fully as the opposite arm and leg reach away.", tag: "Core" },
        ],
      },
    ],
  },
  B: {
    id: "B",
    name: "Strength B — Deadlift, Glute Medius/ITB Prehab, Upper Body & Posture",
    short: "B · Hinge + Upper",
    when: "Phase 1 · Thursdays (Weeks 1–6)",
    minutes: 60,
    goal: "Posterior-chain strength, lateral-hip control for the IT band, and an upper body that holds posture late in a half marathon.",
    blocks: [
      {
        title: "Warm-Up",
        minutes: 10,
        items: [
          { name: "Easy Row", dose: "3 min", cue: "Long strokes, push with the legs first." },
          { name: "Hamstring Sweeps", dose: "10/side", cue: "Heel down, toes up, hinge and sweep the hands past the foot." },
          { name: "Thoracic Extensions", dose: "8/side", cue: "Over the bench edge or in a quadruped position with hand behind head — move the upper back, not the lower." },
          { name: "Scapular Push-Ups", dose: "10 reps", cue: "Arms locked, only the shoulder blades move." },
          { name: "Bird-Dogs", dose: "8/side", cue: "3 s hold, hips level — imagine a glass of water on the lower back." },
          { name: "Hinge Ramp-Up", dose: "20 kg RDL × 8 → 50 kg DL × 5 → 70 kg DL × 3", cue: "Lats tight, bar stays against the legs." },
        ],
      },
      {
        title: "Primary Strength",
        minutes: 20,
        items: [
          { name: "Barbell Deadlift", dose: "3 × 5 @ 80–85 kg · 2–3 RIR", cue: "Reset every rep from a dead stop. Brace, push the floor away, stand tall. Rest 2–3 min." },
          { name: "Flat Bench Press", dose: "3 × 6–8 @ 47.5–52.5 kg", cue: "Shoulder blades pinned, feet planted, 2 s down, press fast." },
        ],
      },
      {
        title: "Upper Body & Glute Medius",
        minutes: 15,
        items: [
          { name: "Strict Overhead Press", dose: "3 × 6–8 @ 32.5–35 kg", cue: "Glutes and abs tight, bar travels in a straight line, head through at the top." },
          { name: "DB Chest-Supported Row on Incline Bench", dose: "3 × 8–10 @ 16–20 kg DBs", cue: "Chest on the pad, pull elbows to the hips, 1 s squeeze. Counteracts the forward hunch of tired running." },
          SL_RDL,
          SIDE_PLANK,
        ],
      },
      {
        title: "Conditioning Finisher — 3 Rounds",
        minutes: 15,
        items: [
          { name: "Fast Row", dose: "250 m", cue: "Hard but smooth — about 2k race effort, not a sprint start." },
          { name: "Bench Knee Tucks", dose: "12 reps", cue: "Seated on the bench edge, lean back, tuck and extend under control.", tag: "Core" },
          { name: "Pallof Press or Side Plank", dose: "30 s/side", cue: "No band anchor available? Side plank. Resist rotation, breathe behind the brace.", tag: "Core" },
        ],
      },
    ],
  },
  C: {
    id: "C",
    name: "Strength C — Max Strength, Power & Runner Armor",
    short: "C · Power",
    when: "Phase 2 · Mondays (Weeks 7–13)",
    minutes: 60,
    goal: "One session now carries the whole strength load: explosive triple extension, one heavy compound lift, then the prehab that keeps 40 km weeks safe.",
    blocks: [
      {
        title: "Warm-Up",
        minutes: 10,
        items: [
          { name: "Easy Row", dose: "3 min", cue: "Build from 18 to 22 spm over the last minute." },
          { name: "Front-Rack & Wrist Mobility", dose: "60 s", cue: "Elbows high with an empty bar, gentle wrist circles and rocks." },
          { name: "90/90 Hip Switches", dose: "8/side", cue: "Tall chest, rotate from the hips, hands off the floor if you can." },
          { name: "20 kg Clean Primer", dose: "2 × (3 high pulls + 3 hang cleans + 3 front squats)", cue: "Fast elbows, land with the weight on the whole foot.", tag: "Power" },
        ],
      },
      {
        title: "Explosive & Primary Lift",
        minutes: 25,
        items: [
          { name: "Power Clean", dose: "4 × 3 @ 42.5–47.5 kg", cue: "Every rep fast and crisp. Jump, shrug, punch the elbows through. Rest 90 s. If bar speed drops, the set is over.", tag: "Power" },
          { name: "Back Squat / Deadlift (alternate weekly)", dose: "3 × 5 @ 77.5–85 kg · 2–3 RIR", cue: "Squat weeks 77.5–80 kg, deadlift weeks 82.5–85 kg. Heavy, never slow: leave 2–3 reps in the tank on every set." },
          { name: "Bench Press", dose: "3 × 6 @ 50–52.5 kg", cue: "Superset with the rest periods of the main lift if time is tight." },
        ],
      },
      {
        title: "Runner Armor & Prehab",
        minutes: 25,
        items: [
          SL_RDL,
          { ...LEG_CURL, dose: "3 × 10 @ 10–12 kg" },
          SOLEUS,
          TIBIALIS,
          SUITCASE,
          { ...SIDE_PLANK, dose: "2 × 12/side" },
        ],
      },
    ],
  },
  D: {
    id: "D",
    name: "Strength D — Peak Power Maintenance",
    short: "D · Peak",
    when: "Phase 3 · Mondays (Weeks 16–20)",
    minutes: 50,
    goal: "Keep the strength you built with the minimum effective dose. Fast bar speed, low volume, zero soreness carried into the biggest running weeks.",
    blocks: [
      {
        title: "Warm-Up",
        minutes: 8,
        items: [
          { name: "Easy Row", dose: "3 min", cue: "Easy and long." },
          { name: "90/90 Hip Switches + Ankle Rocks", dose: "8/side each", cue: "Open the hips and ankles before the bar." },
          { name: "20 kg Clean Primer", dose: "2 × (3 hang cleans + 3 front squats)", cue: "Snap, do not muscle it.", tag: "Power" },
        ],
      },
      {
        title: "Power & Strength",
        minutes: 20,
        items: [
          { name: "Power Clean", dose: "3 × 3 @ 45–47.5 kg", cue: "Maximum bar speed. Full 2 min rest. Quality over fatigue.", tag: "Power" },
          { name: "Back Squat", dose: "3 × 3 @ 77.5–80 kg · 3 RIR", cue: "Explode out of the hole. Every rep should look identical." },
          { name: "Bench Press or Strict Press", dose: "2 × 5 @ 52.5 kg / 35 kg", cue: "Alternate weekly. Posture maintenance, not a PR attempt." },
        ],
      },
      {
        title: "ITB / Soleus Prehab & Marches",
        minutes: 20,
        items: [
          { ...BSS, dose: "2 × 6/leg @ 16–18 kg DBs" },
          { ...SL_RDL, dose: "2 × 8/leg" },
          { ...SOLEUS, dose: "3 × 12 heavy" },
          { ...TIBIALIS, dose: "2 × 20" },
          { ...SIDE_PLANK, dose: "2 × 12/side" },
          { ...SUITCASE, dose: "2 × 45 s/side @ 26–30 kg" },
        ],
      },
    ],
  },
  P: {
    id: "P",
    name: "Race-Week Primer — Fast, Light, Fresh",
    short: "Primer",
    when: "Week 14 · Monday (B-Race week)",
    minutes: 35,
    goal: "Wake the nervous system up without creating any fatigue six days before a half marathon.",
    blocks: [
      {
        title: "Warm-Up",
        minutes: 8,
        items: [
          { name: "Easy Row", dose: "3 min", cue: "Easy." },
          { name: "90/90 Hip Switches + Ankle Rocks", dose: "8/side each", cue: "Smooth and unhurried." },
          { name: "20 kg Clean Primer", dose: "2 × 5", cue: "Fast elbows.", tag: "Power" },
        ],
      },
      {
        title: "Primer Lifts",
        minutes: 15,
        items: [
          { name: "Power Clean", dose: "3 × 2 @ 42.5 kg", cue: "Snappy. Stop while every rep still feels easy.", tag: "Power" },
          { name: "Back Squat", dose: "2 × 3 @ 70 kg", cue: "Fast up, 5+ reps in reserve." },
          { name: "Bench Press", dose: "2 × 5 @ 50 kg", cue: "Smooth." },
        ],
      },
      {
        title: "Prehab at Half Volume",
        minutes: 12,
        items: [
          { ...SOLEUS, dose: "2 × 12 moderate" },
          { ...TIBIALIS, dose: "2 × 15" },
          { ...SIDE_PLANK, dose: "2 × 10/side" },
          { ...SUITCASE, dose: "2 × 30 s/side" },
        ],
      },
    ],
  },
  R: {
    id: "R",
    name: "Re-activation Strength & Prehab",
    short: "Re-activate",
    when: "Week 8 · Friday (post-dental) and Week 15 · Monday (post B-Race)",
    minutes: 40,
    goal: "Switch the system back on after a forced break or a race. Blood flow, range of motion and tendon loading — no heavy barbell, no straining.",
    blocks: [
      {
        title: "Warm-Up",
        minutes: 8,
        items: [
          { name: "Easy Row", dose: "5 min, nasal breathing", cue: "Conversation pace. Post-dental: no breath-holding, keep it gentle." },
          { name: "Ankle Rocks + World's Greatest Stretch", dose: "8/side each", cue: "Slow, exploring range." },
        ],
      },
      {
        title: "Light Full-Body Circuit — 3 Rounds",
        minutes: 20,
        items: [
          { name: "Goblet Squat", dose: "10 @ 16–20 kg", cue: "3 s down, tall chest. Exhale on the way up — no Valsalva." },
          { name: "DB Romanian Deadlift", dose: "10 @ 2 × 16 kg", cue: "Hips back, soft knees, flat back." },
          { name: "DB Chest-Supported Row", dose: "10 @ 14–16 kg", cue: "Easy squeeze." },
          { name: "Push-Ups", dose: "8–10", cue: "Body in one line. Skip in Week 8 if head-down positions feel uncomfortable." },
        ],
      },
      {
        title: "Prehab Reset",
        minutes: 12,
        items: [
          { ...SOLEUS, dose: "2 × 15 moderate" },
          { ...TIBIALIS, dose: "2 × 20" },
          { ...SIDE_PLANK, dose: "2 × 10/side" },
          { ...SUITCASE, dose: "2 × 30 s/side @ 20–24 kg" },
        ],
      },
    ],
  },
  T: {
    id: "T",
    name: "Taper Mobility, Activation & Core",
    short: "Taper",
    when: "Phase 4 · Mondays (Weeks 21–23)",
    minutes: 25,
    goal: "No barbell. Keep the hips and ankles moving, keep glute medius awake, and arrive on May 9 with springy legs.",
    blocks: [
      {
        title: "Mobility Flow",
        minutes: 8,
        items: [
          { name: "Cat-Cow + Thoracic Rotations", dose: "8 each", cue: "Slow breathing." },
          { name: "90/90 Hip Switches", dose: "8/side", cue: "Tall chest." },
          { name: "World's Greatest Stretch", dose: "5/side", cue: "Pause 3 s in each position." },
          { name: "Ankle Dorsiflexion Rocks", dose: "10/side", cue: "Heel down." },
        ],
      },
      {
        title: "Foam Roll",
        minutes: 7,
        items: [
          { name: "Quads, Glutes, TFL, Calves", dose: "60 s each side", cue: "Moderate pressure, slow passes. Roll the muscles around the IT band, never the band itself.", tag: "ITBS" },
        ],
      },
      {
        title: "Light Glute Activation & Core",
        minutes: 10,
        items: [
          { name: "Glute Bridges", dose: "2 × 12", cue: "2 s squeeze." },
          { ...SIDE_PLANK, dose: "2 × 8/side" },
          { name: "Tibialis Wall Raise", dose: "1 × 15", cue: "Light, just blood flow.", tag: "Shin" },
          { name: "Deadbug", dose: "2 × 8/side", cue: "Slow exhale.", tag: "Core" },
          { name: "Bodyweight Calf Raises", dose: "2 × 12", cue: "Full range, no load.", tag: "Shin" },
        ],
      },
    ],
  },
  X: {
    id: "X",
    name: "Condensed Make-Up Strength",
    short: "Condensed",
    when: "Adaptive · appears on Thursday when Monday's strength is marked Unscheduled Rest",
    minutes: 45,
    goal: "Keep the essential stimulus — one or two main lifts and the full prehab dose — in a session short enough not to compromise Saturday.",
    blocks: [
      {
        title: "Warm-Up",
        minutes: 8,
        items: [
          { name: "Easy Row", dose: "3 min", cue: "Easy." },
          { name: "Ankle Rocks + Glute Bridges", dose: "10/side + 12", cue: "Quick and deliberate." },
          { name: "Ramp-Up Sets", dose: "2–3 light sets of the first lift", cue: "Same tempo as the working sets." },
        ],
      },
      {
        title: "Main Lifts at Reduced Volume",
        minutes: 17,
        items: [
          { name: "Primary Lift(s)", dose: "2 sets — see this week's loads on the day card", cue: "3 reps in reserve on every set. No grinding: Saturday's long run is two days away." },
          { name: "Bench Press", dose: "2 × 6", cue: "Smooth." },
        ],
      },
      {
        title: "Prehab at Full Dose",
        minutes: 20,
        items: [
          { ...BSS, dose: "2 × 8/leg" },
          { ...SL_RDL, dose: "2 × 8/leg" },
          { ...SOLEUS, dose: "2 × 15 heavy" },
          { ...TIBIALIS, dose: "2 × 20" },
          { ...SIDE_PLANK, dose: "2 × 12/side" },
          { ...SUITCASE, dose: "2 × 45 s/side" },
        ],
      },
    ],
  },
};

export const STRENGTH_ORDER: StrengthId[] = ["A", "B", "C", "D", "P", "R", "T", "X"];

export const PREHAB = [
  {
    title: "Why this matters at 99 kg",
    tone: "info" as const,
    items: [
      "Each running stride loads the leg with roughly 2.7–3× bodyweight — about 270–300 kg, around 800 times per kilometre.",
      "Your aerobic engine adapts in weeks; tendons, fascia and bone take months. The plan is paced for the slow tissues, not the lungs.",
      "Cadence is free armor: 170+ steps/min shortens the stride, lowers peak impact and reduces the hip drop that strains the IT band.",
    ],
  },
  {
    title: "ITBS protocol (last flare-up: 6 months ago)",
    tone: "itbs" as const,
    items: [
      "Root cause to train out: hip drop and knee drifting inward on the stance leg. Glute medius and single-leg control fix it.",
      "Every week, non-negotiable: Bulgarian split squats, single-leg DB RDLs, side-plank hip abductions, suitcase marches in place.",
      "Foam roll the TFL, glutes and quads — never grind on the IT band itself; it is not a muscle and does not release.",
      "Early warning: a sharp or burning pain on the outside of the knee that appears at a predictable distance. Stop the run there and walk home.",
      "If it appears: 3 days of no running (Rower or bike at easy effort instead), keep the hip prehab daily, then return with Zone 2 runs only until 3 consecutive runs are pain-free.",
    ],
  },
  {
    title: "Shin-splint protocol (last flare-up: 2 years ago)",
    tone: "shin" as const,
    items: [
      "Root cause to train out: the soleus and tibialis tiring before the bone-loading stops. Strong lower legs absorb what the tibia otherwise takes.",
      "Every week, non-negotiable: heavy bent-knee soleus raises, standing calf raises, tibialis wall raises.",
      "Winter rule: Rower warm-up before every run. A cold Achilles and soleus under 99 kg is the classic December strain.",
      "Early warning: a diffuse ache along the inner shin that warms up during the run. Tenderness you can press on in one spot the size of a coin is different — stop running and get it assessed.",
      "Rotate two pairs of cushioned shoes and retire them at ~600 km; a heavier runner compresses midsoles faster.",
    ],
  },
  {
    title: "Pain traffic light — decide in the first 10 minutes",
    tone: "rule" as const,
    items: [
      "Green (0–2/10, fades as you warm up): run as planned.",
      "Amber (3–4/10, stays level): tap Made Easy, finish in Zone 2, extra prehab that evening.",
      "Red (5+/10, builds, or changes your stride): stop, walk home, tap Unscheduled Rest. The adaptive engine handles the rest.",
      "Two amber days in the same spot within one week count as a red.",
    ],
  },
];
