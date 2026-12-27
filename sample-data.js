// Placeholder data for step 1. The lineup, milestone, question and sessions are
// made up; only the hoursBefore values come from the design doc.
// Step 2 replaces this file with the database, keeping the same four lists.
const DATA = {
  items: [
    { id: "sts2", name: "Slay the Spire 2", kind: "game", platform: "Steam", hoursBefore: 110, easy: false },
    { id: "factorio", name: "Factorio", kind: "game", platform: "Steam", hoursBefore: 4, easy: false },
    { id: "outer-wilds", name: "Outer Wilds", kind: "game", platform: "Steam", hoursBefore: 0, easy: false },
    { id: "firewatch", name: "Firewatch", kind: "game", platform: "Steam", hoursBefore: 0, easy: false },
    { id: "balatro", name: "Balatro", kind: "game", platform: "Steam", hoursBefore: 0, easy: true },
    { id: "stacklands", name: "Stacklands", kind: "game", platform: "Steam", hoursBefore: 0, easy: true },
    { id: "mini-motorways", name: "Mini Motorways", kind: "game", platform: "Steam", hoursBefore: 0, easy: true },
    { id: "modded-mc", name: "Modded Minecraft", kind: "game", platform: "PC", hoursBefore: 0, easy: true },
  ],

  // goal: the milestone (Grind) or question (Experiment).
  // goalMetOn: the date it was reached or answered.
  // endDate: null while the item is still in the slot.
  stints: [
    { id: "s1", itemId: "sts2", slot: "grind", startDate: "2026-12-20", goal: "Win a run with every character", goalMetOn: null, endDate: null },
    { id: "s2", itemId: "factorio", slot: "playtime", startDate: "2026-12-20", minimum: 10, endDate: null },
    { id: "s3", itemId: "outer-wilds", slot: "experiment", startDate: "2026-12-21", minimum: 2, goal: "Does a mystery land like Inscryption if it gets two full evenings?", goalMetOn: null, endDate: null },
    { id: "s4", itemId: "firewatch", slot: "new", startDate: "2026-12-22", minimum: 2, endDate: null },
  ],

  sessions: [
    { id: "p1", itemId: "sts2", stintId: "s1", date: "2026-12-21", minutes: 80 },
    { id: "p2", itemId: "factorio", stintId: "s2", date: "2026-12-22", minutes: 90 },
    { id: "p3", itemId: "factorio", stintId: "s2", date: "2026-12-26", minutes: 60 },
    { id: "p4", itemId: "outer-wilds", stintId: "s3", date: "2026-12-23", minutes: 75 },
    { id: "p5", itemId: "firewatch", stintId: "s4", date: "2026-12-24", minutes: 50 },
  ],

  verdicts: [],
};
