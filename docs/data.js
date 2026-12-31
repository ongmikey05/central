// Sample data for the public demo. Every number, task and company here is made up.
// Dates are generated from today, so the demo never looks out of date.
const DAY = 864e5;
const today = new Date(new Date().setHours(12, 0, 0, 0));
const day = n => new Date(+today + n * DAY);

const SAMPLE = {
  // 21 days of weigh-ins, with a few missed days left in on purpose
  weight: [74.6, 74.3, 74.9, null, 74.2, 74.0, 74.4, 73.8, 73.9, null, 73.5, 73.7, 73.2, 73.4, 73.0, 73.3, null, 72.9, 72.6, 72.8, 72.5],
  weightFrom: 74.6, weightTo: 72.7,
  sleep: [71, 84, 79, 88, 76, 69, 82],
  hours: ["6h 40m", "7h 55m", "7h 20m", "8h 10m", "7h 05m", "6h 25m", "7h 45m"],
  streak: 12,
  points: 2340,
  habits: [
    { id: "wash", g: "Morning", t: "Wash face and moisturise", done: true },
    { id: "puzzle", g: "Morning", t: "Daily maths puzzles", done: true },
    { id: "weigh", g: "Morning", t: "Weigh in", done: true },
    { id: "gym", g: "Training", t: "Upper body session", done: true },
    { id: "protein", g: "Food", t: "Hit protein target", done: false },
    { id: "water", g: "Food", t: "Drink enough water", done: true },
    { id: "career", g: "Career", t: "One career task", done: false },
    { id: "night", g: "Tonight", t: "Night routine", done: false }
  ],
  tasks: [
    { t: "Finish Northline form", d: 0, src: "Career plan" },
    { t: "Reply to Harbour & Co", d: 0, src: "Career plan" },
    { t: "Practise interview answers", d: 1, src: "Career plan" },
    { t: "Weekly check-in", d: 3, src: "Routine" },
    { t: "Send Atlas Cloud video", d: 4, src: "Career plan" },
    { t: "Plan next semester", d: 6, src: "Uni" }
  ],
  roles: [
    { c: "Northline", r: "Technology sales intern", s: "To apply", d: 0 },
    { c: "Fernway", r: "Strategy graduate", s: "To apply", d: 5 },
    { c: "Harbour & Co", r: "Commercial analyst intern", s: "Interview", d: 6 },
    { c: "Atlas Cloud", r: "Solutions engineer intern", s: "Test", d: 4 },
    { c: "Brightside", r: "Business development intern", s: "Waiting", d: null },
    { c: "Kestrel Data", r: "Data analyst intern", s: "Waiting", d: null },
    { c: "Lumen Retail", r: "Commercial graduate", s: "Waiting", d: null },
    { c: "Oakridge", r: "Consulting intern", s: "Said no", d: null }
  ],
  maths: [310, 340, 325, 380, 405, 390, 430, 460, 445, 490, 515, 540],
  // How full each area is, 0 to 1
  areas: { "Grad job": 0.2, Grades: 0.55, Skin: 0.45, Body: 0.72, "VO2 max": 0.4, Internship: 0.4, Money: 0.35, Skills: 0.6, Teeth: 0.5 }
};

// Every outfit: picture number, name, how many angles, and the pieces worth a closer look
const OUTFITS = [
  ["11", "Inazuma", 3, ["goggles", "patches", "ten"]],
  ["9", "Shippu", 3, ["shield", "kaze", "gloves"]],
  ["10", "PS2 leather", 3, ["cross", "straps", "glove"]],
  ["1", "Pink", 3, ["rhinestone", "chains", "boots"]],
  ["2", "Navy", 3, ["lettering", "chains", "boots"]],
  ["3", "Camo", 3, ["blackglasses", "script", "buckle"]],
  ["4", "Jersey", 3, ["backcap", "rabbit", "boots"]],
  ["5", "Black", 3, ["stars", "chains", "boots"]],
  ["6", "Grey knit", 3, ["heartcap", "saturn", "boots"]],
  ["7", "Hoops", 4, ["goldstack", "hoopshoes", "ball"]],
  ["8", "Henley", 4, ["clearglasses", "watch", "loafers"]]
];
const PIECES = {
  cross: "Silver cross", straps: "Buckled sleeves", glove: "Studded glove", goggles: "Orange goggles", gloves: "Biker gloves", ten: "Lightning 10 back",
  patches: "Race patches", shield: "Blue shield", kaze: "Wind lettering",
  rhinestone: "Rhinestone sleeves", chains: "Cross and jade chains", boots: "Wheat boots", lettering: "Felt lettering", blackglasses: "Black glasses", script: "Script sleeves", buckle: "Silver buckle",
  backcap: "Backwards cap", rabbit: "Rabbit chain", stars: "Star patches", heartcap: "Heart cap", saturn: "Saturn chain", goldstack: "Gold chain stack", hoopshoes: "Basketball shoes", ball: "Basketball",
  clearglasses: "Clear glasses", watch: "Gold watch", loafers: "Penny loafers"
};
