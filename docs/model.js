// The overall rating, using the same weights and limits as the private app.
// Nine areas are worth 39 points between them. 60 + 39 = 99, so 99 needs every area full.
const WEIGHTS = { "Grad job": 10, Grades: 5, Skin: 5, Body: 8, "VO2 max": 3, Internship: 3, Money: 3, Skills: 1, Teeth: 1 };
const BASE = 60;
const MAX_UP_PER_DAY = 0.3; // progress has to be earned over time, so one good day can't fake it

const MAX_DOWN_PER_DAY = 0.1; // it falls more slowly, so one bad day doesn't undo a good month

const clamp = (x, lo, hi) => Math.max(lo, Math.min(hi, x));

// Where the score is heading if today's inputs hold
const target = areas => BASE + Object.entries(WEIGHTS).reduce((sum, [k, w]) => sum + w * clamp(areas[k], 0, 1), 0);

// Days to get there at the fastest allowed climb or fall
const daysTo = (from, to) => Math.ceil((to > from ? (to - from) / MAX_UP_PER_DAY : (from - to) / MAX_DOWN_PER_DAY) - 1e-9);

// 7-day average that ignores missed days and needs at least 3 readings to say anything
function average7(values, i) {
  const v = values.slice(Math.max(0, i - 6), i + 1).filter(x => x != null);
  return v.length >= 3 ? v.reduce((a, b) => a + b, 0) / v.length : null;
}

if (typeof module !== "undefined") module.exports = { WEIGHTS, BASE, target, daysTo, average7 };
