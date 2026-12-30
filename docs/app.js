const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const fmt = (d, o) => d.toLocaleDateString("en-AU", o);
const say = t => { $("#live").textContent = t; };

const S = structuredClone(SAMPLE);
const NOW = Math.round((target(SAMPLE.areas) - 6.4) * 10) / 10; // today's score sits below where the inputs point
let outfit = 0, view = 0, stage = null, wSel = S.weight.length - 1, sSel = 6, mSel = S.maths.length - 1;

const ICON = {
  today: "M12 3v2m0 14v2M5 12H3m18 0h-2M6 6l1.4 1.4m9.2 9.2L18 18M6 18l1.4-1.4m9.2-9.2L18 6M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z",
  player: "M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM4 21c1-5 4-7 8-7s7 2 8 7",
  career: "M4 8h16v11H4zM9 8V5h6v3",
  how: "M5 6h5v5H5zM14 13h5v5h-5zM10 8.500h6.500V13"
};
const TABS = [["today", "Today"], ["player", "My Player"], ["career", "Career"], ["how", "How"]];

// ---------- shared pieces ----------
let dials = 0;
function dial(score) {
  const stops = [[60, 0], [70, 28], [78, 48], [86, 64], [99, 125]]; // red at 60, green at 99
  let hue = score <= 60 ? 0 : 125;
  for (let i = 1; i < stops.length; i++) if (score > 60 && score <= stops[i][0]) {
    const [a, x] = stops[i - 1], [b, y] = stops[i]; hue = Math.round(x + (y - x) * (score - a) / (b - a)); break;
  }
  const o = Math.floor(score + 1e-6), arc = (2 * Math.PI * 60 * Math.min(.975, score / 100)).toFixed(1);
  const id = "dg" + (dials++); // one gradient per dial, so a hidden one can't blank the others
  // shades around the score's own colour, so 70 reads as a yellowy red and 99 as green
  return `<div class="ovr"><svg viewBox="0 0 160 160" role="img" aria-label="Overall ${o}" style="overflow:visible"><defs><linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="30" y1="135" x2="130" y2="25" gradientTransform="rotate(116 80 80)"><stop offset="0" stop-color="hsl(${Math.max(0, hue - 12)} 100% 52%)"/><stop offset=".55" stop-color="hsl(${Math.max(0, hue - 3)} 96% 51%)"/><stop offset="1" stop-color="hsl(${hue + 7} 94% 50%)"/></linearGradient></defs>
  <circle cx="80" cy="80" r="76" fill="#353538"/><circle cx="80" cy="80" r="60" fill="none" stroke="#1d1d20" stroke-width="12"/>
  <g transform="rotate(-116 80 80)"><circle cx="80" cy="80" r="60" fill="none" stroke="url(#${id})" stroke-width="12" stroke-linecap="round" stroke-dasharray="${arc} 500" style="filter:drop-shadow(0 0 5px hsl(${hue} 100% 50% / .65))"/></g>
  <circle cx="80" cy="80" r="51" fill="#2c2c2f"/><text x="80" y="59" text-anchor="middle" style="font-size:25px;font-weight:700">OVR</text><text x="80" y="111" text-anchor="middle" style="font-size:58px;font-weight:800">${o}</text></svg></div>`;
}
const locker = () => `<section class="g lock"><div class="lk"><div class="hdr"><h2>Locker room</h2><span class="mu">${OUTFITS.length} outfits. Pick one</span></div>
  <div class="fits" role="group" aria-label="Outfits">${OUTFITS.map((o, i) => `<button data-fit="${i}" aria-pressed="${i === outfit}"><img src="img/fit-${o[0]}-0.webp" alt=""><span>${o[1]}</span></button>`).join("")}</div></div>
  <div class="gear"><h2>${OUTFITS[outfit][1]} pieces</h2><div>${OUTFITS[outfit][3].map(k => `<figure><img src="img/acc-${k}.webp" alt=""><figcaption>${PIECES[k]}</figcaption></figure>`).join("")}</div></div></section>`;
const pic = (o = outfit, v = view) => `img/fit-${OUTFITS[o][0]}-${v}.webp`;
const head = (t, sub) => `<div class="head"><div><h1>${t}</h1>${sub ? `<div class="mu">${sub}</div>` : ""}</div><span class="tag">Demo with sample data</span></div>`;

function radar() {
  const k = Object.keys(WEIGHTS), R = 74, cx = 160, cy = 104, at = (i, f) => { const a = -Math.PI / 2 + i * 2 * Math.PI / k.length; return [cx + Math.cos(a) * R * f, cy + Math.sin(a) * R * f]; };
  const ring = f => k.map((_, i) => at(i, f).map(n => n.toFixed(1)).join()).join(" ");
  return `<svg viewBox="0 0 320 208" role="img" aria-label="${k.map(x => `${x} ${Math.round(S.areas[x] * 100)}%`).join(", ")}" style="width:100%">${[.33, .66, 1].map(f => `<polygon points="${ring(f)}" fill="none" stroke="var(--grid)"/>`).join("")}
  <polygon points="${k.map((x, i) => at(i, Math.max(.06, S.areas[x])).map(n => n.toFixed(1)).join()).join(" ")}" fill="rgba(168,255,90,.2)" stroke="var(--c1)" stroke-width="2.5" stroke-linejoin="round"/>
  ${k.map((x, i) => { const [a, b] = at(i, 1.17); return `<text x="${a}" y="${b + 4}" text-anchor="${Math.abs(a - cx) < 14 ? "middle" : a < cx ? "end" : "start"}">${x}</text>`; }).join("")}</svg>`;
}

// Charts draw to the size of their box, and follow a mouse, a finger or the arrow keys.
const CH = {
  weight: { n: () => S.weight.length, get: () => wSel, set: i => wSel = i,
    draw(w, h) {
      const V = S.weight, lo = 72, hi = 75.2, B = h - 22, X = i => 34 + i * (w - 48) / (V.length - 1), Y = v => 26 + (hi - v) / (hi - lo) * (B - 34);
      const av = V.map((_, i) => average7(V, i)), pts = V.map((v, i) => v == null ? null : [X(i), Y(v)]).filter(Boolean), i = wSel, v = V[i];
      const line = a => a.map((p, j) => (j ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1)).join("");
      return [73, 74, 75].map(t => `<line x1="34" x2="${w}" y1="${Y(t)}" y2="${Y(t)}" stroke="var(--grid)" opacity=".6"/><text x="0" y="${Y(t) + 4}">${t}</text>`).join("")
        + pts.map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="2.6" fill="var(--c2)"/>`).join("")
        + `<path d="M${X(0)} ${Y(S.weightFrom)}L${X(V.length - 1)} ${Y(S.weightTo)}" stroke="#fff" stroke-dasharray="4 5" opacity=".7"/>`
        + `<path d="${line(av.map((a, j) => a == null ? null : [X(j), Y(a)]).filter(Boolean))}" fill="none" stroke="var(--c1)" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>`
        + `<line x1="${X(i)}" x2="${X(i)}" y1="20" y2="${B}" stroke="var(--grid)"/>${v == null ? "" : `<circle cx="${X(i)}" cy="${Y(v)}" r="5" fill="#fff"/>`}`
        + `<text x="34" y="${h - 4}">${fmt(day(1 - V.length), { day: "numeric", month: "short" })}</text><text x="${w - 2}" y="${h - 4}" text-anchor="end">Today</text>`;
    },
    note() {
      const a = average7(S.weight, wSel), v = S.weight[wSel];
      if (!$("#wv")) return;
      $("#wv").textContent = a == null ? "–" : a.toFixed(1);
      $("#wl").innerHTML = `kg, 7-day average<br>${fmt(day(wSel + 1 - S.weight.length), { day: "numeric", month: "short" })}: ${v == null ? "no weigh-in" : v.toFixed(1)}`;
    } },
  sleep: { n: () => 7, get: () => sSel, set: i => sSel = i,
    draw(w, h) {
      const B = h - 18, bw = w / 7, a = S.sleep.reduce((x, y) => x + y) / 7;
      return S.sleep.map((v, i) => { const H = v / 100 * (B - 4), W = Math.min(34, bw * .76), x = (i + .5) * bw, on = i === sSel;
        return `<rect x="${x - W / 2}" y="${B - H}" width="${W}" height="${H}" rx="7" fill="${on ? "var(--c1)" : "var(--c2)"}"/><text x="${x}" y="${B - 8}" text-anchor="middle" style="font-weight:700;fill:${on ? "#17171a" : "#fff"}">${v}</text><text x="${x}" y="${h - 3}" text-anchor="middle">${fmt(day(i - 6), { weekday: "short" })}</text>`; }).join("")
        + `<line x1="0" x2="${w}" y1="${B - a / 100 * (B - 4)}" y2="${B - a / 100 * (B - 4)}" stroke="#fff" stroke-width="1.5" stroke-dasharray="4 5" opacity=".75"/>`;
    },
    note() { $("#sv").textContent = Math.round(S.sleep.reduce((x, y) => x + y) / 7); $("#sl").innerHTML = `7-day average<br>${fmt(day(sSel - 6), { weekday: "short" })}: ${S.hours[sSel]} asleep`; } },
  maths: { n: () => S.maths.length, get: () => mSel, set: i => mSel = i,
    draw(w, h) {
      const V = S.maths, B = h - 22, X = i => 38 + i * (w - 52) / (V.length - 1), Y = v => 14 + (560 - v) / 280 * (B - 20);
      return [300, 400, 500].map(t => `<line x1="38" x2="${w}" y1="${Y(t)}" y2="${Y(t)}" stroke="var(--grid)" opacity=".6"/><text x="0" y="${Y(t) + 4}">${t}</text>`).join("")
        + `<path d="${V.map((v, i) => (i ? "L" : "M") + X(i) + " " + Y(v)).join("")}" fill="none" stroke="var(--c1)" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><circle cx="${X(mSel)}" cy="${Y(V[mSel])}" r="5.5" fill="#fff"/><text x="38" y="${h - 4}">${fmt(day(1 - V.length), { day: "numeric", month: "short" })}</text><text x="${w - 2}" y="${h - 4}" text-anchor="end">Today</text>`;
    },
    note() { $("#mv").textContent = S.maths[mSel]; $("#ml").innerHTML = `points<br>${fmt(day(mSel + 1 - S.maths.length), { day: "numeric", month: "short" })}`; } }
};
const chart = (k, label) => `<svg class="ch" data-ch="${k}" tabindex="0" role="img" aria-label="${label}. Use the left and right arrow keys to move along it."></svg>`;
function paint(el) {
  const c = CH[el.dataset.ch]; c.note(); // write the headline first, because it changes how tall the chart is
  const w = el.clientWidth, h = el.clientHeight; if (!w || !h) return;
  el.setAttribute("viewBox", `0 0 ${w} ${h}`); el.innerHTML = c.draw(w, h);
}
const paintAll = () => document.querySelectorAll("[data-ch]").forEach(paint);

// ---------- pages ----------
const doneCount = g => { const l = S.habits.filter(x => (x.g === "Morning") === g); return [l.filter(x => x.done).length, l.length]; };
const points = () => S.points + 10 * (S.habits.filter(x => x.done).length - SAMPLE.habits.filter(x => x.done).length);
const openTasks = () => S.tasks.filter(t => !t.done).sort((a, b) => a.d - b.d);
const when = d => d === 0 ? "Today" : d === 1 ? "Tomorrow" : fmt(day(d), { weekday: "long" });
const STAGES = ["To apply", "Waiting", "Test", "Interview", "Offer", "Said no"];
const count = s => S.roles.filter(r => r.s === s).length;
const funnel = () => STAGES.map(s => `<div><span>${s}</span><span class="tr"><i style="width:${count(s) / S.roles.length * 100}%${s === "Said no" ? ";background:var(--bad)" : ""}"></i></span><b>${count(s)}</b></div>`).join("");
const habit = h => `<button class="it" data-habit="${h.id}" aria-pressed="${h.done}"><i></i><span>${h.t}<small>${h.g}</small></span><em>+10</em></button>`;

const PAGES = {
  today() {
    const [m, mn] = doneCount(true), [h, hn] = doneCount(false), left = mn + hn - m - h, sent = S.roles.length - count("To apply");
    const seg = (c, l, v, f) => `<div style="flex:${Math.max(f, 1.3)} 1 0"><span>${l}</span><b class="${c}">${v}</b></div>`;
    return head(fmt(today, { weekday: "long", day: "numeric", month: "long" })) +
    `<div class="top"><div class="bar">${seg("b1", "Morning", `${m}/${mn}`, m)}${seg("b2", "Habits", `${h}/${hn}`, h)}${seg("b3", "Still to go", left, left)}</div>
     <div class="nums"><div><b>${points().toLocaleString()}</b><span>Points</span></div><div><b>${S.streak}</b><span>Days consistent</span></div><div><b>${Math.round((m + h) / (mn + hn) * 100)}%</b><span>Today done</span></div></div></div>
    <div class="grid"><div class="left">
      <section class="g dark"><div class="hdr"><h2>To do</h2><b class="sy" style="font-size:28px;font-weight:400">${openTasks().length}</b></div><div class="list scroll" tabindex="0" role="group" aria-label="Open to-dos">${openTasks().map(t => `<button class="it" data-task="${S.tasks.indexOf(t)}" aria-label="Tick off: ${esc(t.t)}"><i></i><span>${esc(t.t)}<small>${when(t.d)} · from ${t.src}</small></span></button>`).join("") || `<p class="mu">All clear.</p>`}</div>
      <form class="add" id="add"><input id="new" maxlength="80" placeholder="Add a to-do" aria-label="Add a to-do" autocomplete="off"><button aria-label="Add">+</button></form></section>
      <section class="g" style="height:206px"><h2>Sleep score</h2><div class="big"><b id="sv" style="font-size:34px"></b><span id="sl"></span></div>${chart("sleep", "Sleep score, last 7 nights")}</section></div>
      <section class="g"><div class="hdr"><h2>Weight</h2><div class="key"><span><i></i>average</span><span><i style="background:#fff;height:2px"></i>plan</span></div></div><div class="big"><b id="wv"></b><span id="wl"></span></div>${chart("weight", "Weight over 21 days")}</section>
      <section class="g"><div class="hdr"><h2>Career</h2><a class="go" href="#career" aria-label="Open Career">↗</a></div><div class="big"><b>${sent}</b><span>applications sent<br>${count("To apply")} ready to apply</span></div><div class="fun">${funnel()}</div></section>
      <a class="g pc" href="#player" aria-label="Open My Player. Overall ${Math.floor(NOW)}"><h2>My Player</h2><img src="${pic(outfit, 0)}" alt="">${dial(NOW)}</a>
      <section class="g wk"><h2>Next 7 days</h2><div class="week" tabindex="0" role="group" aria-label="Next 7 days">${[...Array(7)].map((_, i) => `<div class="${i ? "" : "now"}"><span>${fmt(day(i), { weekday: "short" })}</span><b>${day(i).getDate()}</b>${openTasks().filter(t => t.d === i).slice(0, 3).map(t => `<p>${esc(t.t)}</p>`).join("")}${openTasks().filter(t => t.d === i).length > 3 ? `<span>+${openTasks().filter(t => t.d === i).length - 3} more</span>` : ""}</div>`).join("")}</div></section>
      <section class="g"><div class="hdr"><h2>Habits</h2><span class="mu">${m + h} of ${mn + hn}</span></div><div class="list tight">${S.habits.map(habit).join("")}</div></section></div>`;
  },
  player() {
    const T = target(S.areas), d = daysTo(NOW, T), p = points(), lv = Math.floor(p / 100);
    return head("My Player", "99 is the goal") + `<div class="play">
      <section class="g"><div class="hdr"><h2>Attributes</h2><button class="btn" id="reset">Reset</button></div><div id="radar">${radar()}</div>
        ${Object.entries(WEIGHTS).map(([k, w]) => `<label class="at"><span>${k}</span><input type="range" min="0" max="100" value="${Math.round(S.areas[k] * 100)}" data-area="${k}" style="--v:${S.areas[k] * 100}%"><output>${(S.areas[k] * w).toFixed(1)} <small>/ ${w}</small></output></label>`).join("")}</section>
      <section class="g stage" id="stage" aria-label="Mikey in ${OUTFITS[outfit][1]}"><span class="mu">Drag to turn him</span>
        <img id="me" src="${pic()}" alt="3D render of Mikey wearing the ${OUTFITS[outfit][1]} outfit"><div class="turn"><button data-turn="-1" aria-label="Turn left">‹</button><button data-turn="1" aria-label="Turn right">›</button></div>${dial(NOW)}</section>
      <div class="col"><section class="g"><h2>Where the score is heading</h2><div class="big"><b id="tv">${T.toFixed(1)}</b><span id="tl">${headText(T, d)}</span></div><p class="mu" style="margin-top:8px">Move an attribute to test a decision. A grad job is worth 10 points and teeth are worth 1, so effort goes where it counts.</p></section>
        <section class="g"><div class="hdr"><h2>Level ${lv}</h2><span class="mu">${p.toLocaleString()} points</span></div><div class="tr" style="margin:10px 0 4px"><i style="width:${p % 100}%"></i></div></section>
        <section class="g" style="flex:1"><h2>Earn points today</h2><div class="list">${S.habits.map(habit).join("")}</div></section></div>${locker()}</div>`;
  },
  career() {
    const L = stage ? S.roles.filter(r => r.s === stage) : S.roles;
    return head("Career", "Every role and date in one place") + `<div class="two">
      <section class="g" style="min-height:330px"><h2>Pipeline</h2><div class="fun">${STAGES.map(s => `<button data-stage="${s}" aria-pressed="${stage === s}" style="${stage && stage !== s ? "opacity:.6" : ""}"><span>${s}</span><span class="tr"><i style="width:${count(s) / S.roles.length * 100}%${s === "Said no" ? ";background:var(--bad)" : ""}"></i></span><b>${count(s)}</b></button>`).join("")}</div></section>
      <section class="g"><div class="hdr"><h2>${stage || "All roles"}</h2>${stage ? `<button class="btn" data-stage="">Show all</button>` : `<span class="mu">Tap a stage to filter</span>`}</div><div style="margin-top:6px">${L.map(r => `<div class="row"><span><b>${r.c}</b><small>${r.r}${r.d == null ? "" : ` · ${r.d === 0 ? "due today" : "due " + when(r.d)}`}</small></span><span class="chip ${r.s === "Interview" || r.s === "To apply" ? "a" : ""}">${r.s}</span></div>`).join("") || `<p class="mu" style="padding:14px 0">Nothing at this stage yet.</p>`}</div></section>
      <section class="g tw3" style="height:300px"><div class="hdr"><h2>Maths practice</h2><span class="mu">For numerical assessments</span></div><div class="big"><b id="mv"></b><span id="ml"></span></div>${chart("maths", "Maths practice score over 12 days")}</section></div>`;
  },
  how() {
    const src = [["Garmin", "Sleep score and hours, each morning"], ["Hevy", "Gym sessions, weights and reps"], ["Gmail", "Application emails, read only"], ["Skinseed", "Photos and notes from my own app"], ["Tally", "Daily maths puzzle scores"]];
    return head("How it works", "Five sources in, one next step out") + `<div class="flow">
      <section class="g"><span class="n">1 · Collect</span><h2>Five automatic feeds</h2><ul>${src.map(([a, b]) => `<li><b>${a}</b><small>${b}</small></li>`).join("")}</ul></section>
      <section class="g"><span class="n">2 · Clean</span><h2>Make it comparable</h2><p>Weigh-ins jump around, so the headline is a 7-day average. It ignores missed days and stays blank with fewer than 3 readings.</p><p>Warm-up sets don't count as real lifting.</p>${chart("weight", "Daily weigh-ins as dots, 7-day average as a line")}</section>
      <section class="g"><span class="n">3 · Score</span><h2>One number that means something</h2><p>Nine areas share 39 points, weighted by how much each matters to the goal.</p><p>The score can rise ${MAX_UP_PER_DAY} a day at most, so one good day can't inflate it.</p><div class="mini">${dial(NOW)}</div></section>
      <section class="g"><span class="n">4 · Act</span><h2>What to do next</h2><p>Goals and deadlines become one to-do list, sorted by date. Emails that need a reply are flagged.</p><ul>${openTasks().slice(0, 3).map(t => `<li><b>${esc(t.t)}</b><small>${when(t.d)} · from ${t.src}</small></li>`).join("")}</ul><p style="margin-top:auto"><a class="btn on" href="#today">See it on Today</a></p></section></div>
      <section class="g" style="padding:22px"><h2 style="margin-bottom:14px">The same thinking at work</h2><div class="map">
      ${[["Overall rating", "A weighted scorecard for accounts, suppliers or teams"], ["Pipeline", "A sales funnel that shows where deals stall"], ["Actual against plan", "A budget and forecast variance chart"], ["Earn points today", "A daily checklist tied to a team's targets"]].map(([a, b]) => `<div><h3>${a}</h3><p>${b}</p></div>`).join("")}</div></section>
      <p class="mu" style="padding:4px"><a href="https://github.com/ongmikey05/central">Read the full story on GitHub</a>. This demo is a cut-down version of my private app. All of its data is made up, and Mikey is shown as still renders of the 3D model.</p>`;
  }
};
const headText = (T, d) => d ? `${T > NOW ? "climbing" : "dropping"} from ${NOW.toFixed(1)} today<br>at least ${d} day${d === 1 ? "" : "s"} away` : `the same as today`;

// ---------- drawing and events ----------
const page = () => { const h = location.hash.slice(1); return PAGES[h] ? h : "today"; };
function nav() {
  const cur = page(), i = TABS.findIndex(t => t[0] === cur);
  if (!$("#nav a")) $("#nav").insertAdjacentHTML("beforeend", TABS.map(([k, t]) => `<a href="#${k}" data-tab="${k}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICON[k]}"/></svg>${t}</a>`).join(""));
  document.querySelectorAll("#nav a").forEach(a => a.dataset.tab === cur ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
  const a = document.querySelectorAll("#nav a")[i], P = $("#pill"); P.style.width = a.offsetWidth + "px"; P.style.transform = `translate(${a.offsetLeft}px,${a.offsetTop}px)`;
}
function render(focus) { $("#main").innerHTML = PAGES[page()](); nav(); paintAll(); if (focus) document.querySelector(focus)?.focus({ preventScroll: true }); }
function turn(n) { const v = OUTFITS[outfit][2]; view = (view + n + v) % v; $("#me").src = pic(); }

addEventListener("hashchange", () => { render(); scrollTo(0, 0); $("#main").focus({ preventScroll: true }); });
let rz; addEventListener("resize", () => { cancelAnimationFrame(rz); rz = requestAnimationFrame(() => { nav(); paintAll(); }); });
document.addEventListener("click", e => {
  if (e.target.closest(".skip")) { e.preventDefault(); $("#main").focus(); return; }
  const b = e.target.closest("button"); if (!b) return; const D = b.dataset;
  if (D.habit) { const h = S.habits.find(x => x.id === D.habit); h.done = !h.done; render(`[data-habit="${D.habit}"]`); say(`${h.t} ${h.done ? "done" : "not done"}`); }
  else if (D.task) { S.tasks[D.task].done = true; say(`Ticked off: ${S.tasks[D.task].t}`); render("#new"); }
  else if (D.stage != null) { stage = stage === D.stage ? null : D.stage || null; render(`[data-stage="${stage || D.stage || STAGES[0]}"]`); }
  else if (D.turn) turn(+D.turn);
  else if (D.fit) {
    outfit = +D.fit; view = 0; const n = OUTFITS[outfit][1], box = $(".fits").scrollLeft;
    $("#me").src = pic(); $("#me").alt = `3D render of Mikey wearing the ${n} outfit`; $("#stage").setAttribute("aria-label", `Mikey in ${n}`);
    $(".lock").outerHTML = locker(); $(".fits").scrollLeft = box; $(`[data-fit="${outfit}"]`).focus({ preventScroll: true }); say(`${n} on`);
  }
  else if (b.id === "reset") { S.areas = { ...SAMPLE.areas }; render("#reset"); }
});
document.addEventListener("submit", e => { e.preventDefault(); const t = $("#new").value.trim(); if (!t) return; S.tasks.unshift({ t, d: 0, src: "you" }); render("#new"); say("Added " + t); });
document.addEventListener("input", e => {
  const x = e.target, k = x.dataset.area; if (!k) return; S.areas[k] = x.value / 100; x.style.setProperty("--v", x.value + "%");
  x.nextElementSibling.innerHTML = `${(S.areas[k] * WEIGHTS[k]).toFixed(1)} <small>/ ${WEIGHTS[k]}</small>`; $("#radar").innerHTML = radar();
  const T = target(S.areas); $("#tv").textContent = T.toFixed(1); $("#tl").innerHTML = headText(T, daysTo(NOW, T));
});
const pick = (el, x) => { const c = CH[el.dataset.ch], r = el.getBoundingClientRect(), l = el.dataset.ch === "sleep" ? 0 : 36; c.set(clamp(el.dataset.ch === "sleep" ? Math.floor((x - r.left) / r.width * 7) : Math.round((x - r.left - l) / (r.width - l - 12) * (c.n() - 1)), 0, c.n() - 1)); paint(el); };
let drag = null;
document.addEventListener("pointermove", e => {
  const c = e.target.closest?.("[data-ch]"); if (c) pick(c, e.clientX);
  if (drag != null && Math.abs(e.clientX - drag) > 60) { turn(e.clientX > drag ? -1 : 1); drag = e.clientX; }
});
document.addEventListener("pointerdown", e => { const c = e.target.closest("[data-ch]"); if (c) pick(c, e.clientX); if (e.target.closest("#stage") && !e.target.closest("button")) drag = e.clientX; });
["pointerup", "pointercancel"].forEach(t => addEventListener(t, () => drag = null));
document.addEventListener("keydown", e => {
  const el = e.target.closest?.("[data-ch]"), n = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (!el || !n) return;
  e.preventDefault(); const c = CH[el.dataset.ch]; c.set(clamp(c.get() + n, 0, c.n() - 1)); paint(el);
});
render(); document.fonts?.ready.then(() => { nav(); paintAll(); });
