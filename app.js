const SLOTS = [
  { id: "grind", name: "Grind", empty: "Go deep on one game" },
  { id: "playtime", name: "Playtime", empty: "Give a game enough hours to click" },
  { id: "experiment", name: "Experiment", empty: "Answer one question about taste" },
  { id: "new", name: "Something new", empty: "Try an unfamiliar game twice" },
];

// ---- Working things out from the four lists ----

function formatMinutes(total) {
  const minutes = Math.round(total);
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (!h) return `${m} min`;
  return m ? `${h} h ${m} min` : `${h} h`;
}

// Returns { done, total, met, status }: done/total fill the bar.
function progressFor(stint, item, sessions) {
  const own = sessions.filter((s) => s.stintId === stint.id);
  const minutes = own.reduce((sum, s) => sum + s.minutes, 0);

  if (stint.slot === "grind") {
    const met = Boolean(stint.goalMetOn);
    return { done: met ? 1 : 0, total: 1, met, status: met ? "Milestone reached" : "Milestone not reached yet" };
  }

  if (stint.slot === "new") {
    const days = new Set(own.map((s) => s.date)).size;
    const left = Math.max(0, stint.minimum - days);
    return {
      done: days, total: stint.minimum, met: left === 0,
      status: left ? `${left} more ${left === 1 ? "session" : "sessions"}, on a different day` : "Minimum met",
    };
  }

  // Playtime counts hours from before the slot; Experiment starts from zero.
  const played = minutes + (stint.slot === "playtime" ? item.hoursBefore * 60 : 0);
  const left = Math.max(0, stint.minimum * 60 - played);
  const answered = stint.slot !== "experiment" || Boolean(stint.goalMetOn);
  let status = "Minimum met";
  if (left) status = `${formatMinutes(left)} to go`;
  else if (!answered) status = "Hours done, question still open";
  return { done: played / 60, total: stint.minimum, met: left === 0 && answered, status };
}

function activeStint(data, slotId) {
  return data.stints.find((s) => s.slot === slotId && !s.endDate);
}

// The open list is every item that isn't in a locked slot right now.
function openItems(data) {
  const locked = new Set(data.stints.filter((s) => !s.endDate).map((s) => s.itemId));
  return data.items.filter((i) => !locked.has(i.id));
}

// ---- Drawing ----

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

// One segment per hour, day or milestone, so each slot's bar shows its own way out.
function progressBar({ done, total, status }) {
  const bar = el("div", "bar");
  bar.setAttribute("role", "img");
  bar.setAttribute("aria-label", status);
  for (let i = 0; i < total; i++) {
    const segment = el("span", "segment");
    const fill = Math.min(1, Math.max(0, done - i));
    segment.style.setProperty("--fill", `${fill * 100}%`);
    bar.append(segment);
  }
  return bar;
}

function slotCard(slot, data) {
  const card = el("li", "slot");
  card.dataset.slot = slot.id;
  card.append(el("p", "slot-name", slot.name));

  const stint = activeStint(data, slot.id);
  if (!stint) {
    card.classList.add("is-empty");
    card.append(el("h3", "", "Open slot"), el("p", "goal", slot.empty));
    return card;
  }

  const item = data.items.find((i) => i.id === stint.itemId);
  const progress = progressFor(stint, item, data.sessions);
  card.classList.toggle("is-met", progress.met);
  card.append(el("h3", "", item.name));
  if (stint.goal) card.append(el("p", "goal", stint.goal));

  const foot = el("div", "foot");
  foot.append(progressBar(progress), el("p", "status", progress.status));
  card.append(foot);
  return card;
}

function openRow(item) {
  const row = el("li");
  row.append(el("span", "open-name", item.name));
  if (item.easy) row.append(el("span", "easy", "Easy"));
  return row;
}

function render(data) {
  document.getElementById("slots").replaceChildren(...SLOTS.map((s) => slotCard(s, data)));
  const open = openItems(data).map(openRow);
  document.getElementById("open-list").replaceChildren(
    ...(open.length ? open : [el("li", "none", "Nothing here yet")])
  );
}

render(DATA);
