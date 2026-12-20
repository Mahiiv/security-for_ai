const $ = (q) => document.querySelector(q);
const read = (key) => {
  try {
    return localStorage.getItem(key);
  } catch {}
};
const save = (key, value) => {
  try {
    localStorage.setItem(key, value);
  } catch {}
};
const steps = ["Overview", "Problem", "Cause", "Solution", "Quiz"];
const starts = [0, 4, 7, 9, 12, 15, 17, 20, 24];
const colors = [
  "#bca7ff",
  "#ff9388",
  "#ffa862",
  "#6ed9c1",
  "#89baff",
  "#f9ce67",
  "#eba3e6",
  "#aad67f",
];
const done = new Set(JSON.parse(read("done") || "[]"));
const dialog = $("dialog"),
  side = $("aside"),
  main = $("main");
let i = 0,
  s = 0,
  paused = matchMedia("(prefers-reduced-motion: reduce)").matches;
for (let key of ["learn", "lab", "terms", "search"])
  $("#" + key).insertAdjacentHTML("afterbegin", icon(key));
function theme(dark) {
  document.documentElement.classList.toggle("dark", dark);
  $("#theme").innerHTML = icon(dark ? "sun" : "moon");
  $("#theme").ariaLabel = "Switch to " + (dark ? "light" : "dark") + " theme";
}
theme(read("theme") === "dark");
$("#theme").onclick = () => {
  let dark = !document.documentElement.classList.contains("dark");
  theme(dark);
  save("theme", dark ? "dark" : "light");
};
const url = (n, k = 0) => `#/${n + 1}/${k + 1}`;
const num = (n) => String(n).padStart(2, "0");
function sidebar() {
  side.innerHTML = `<button id="dismiss">Close ×</button><div class="bar"><b>Course</b><small>24 lessons</small></div><div class="groups">${chapters
    .map(
      (name, j) =>
        `<details ${j === chapter() ? "open" : ""}><summary>${icon("fold", colors[j])}${name}</summary>${lessons
          .slice(starts[j], starts[j + 1])
          .map(([title], k) => {
            let n = k + starts[j];
            return `<a class="${n === i ? "active" : ""}" href="${url(n)}"><span>${done.has(n) ? "✓" : "○"}</span>${title}</a>`;
          })
          .join("")}</details>`,
    )
    .join("")}</div>
<footer>
  <div class="bar">Progress <b>${done.size} / 24</b></div>
  <progress max="24" value="${done.size}"></progress>
  <a href="https://github.com/Mahiiv/security-for_ai" target="_blank" rel="noopener">Source on GitHub ↗</a>
  <div class="credit">
    Created and maintained by
    <strong>Mohit Kumar Singh</strong>
    © 2026 · <a href="https://github.com/Mahiiv" target="_blank" rel="noopener">@Mahiiv</a>
  </div>
</footer>`;
}
function chapter() {
  return starts.findIndex((n) => n > i) - 1;
}
function render() {
  let [, lesson, step] = location.hash.split("/");
  i = Number.isInteger(+lesson) && lesson >= 1 && lesson <= 24 ? lesson - 1 : 0;
  s = Number.isInteger(+step) && step >= 1 && step <= 5 ? step - 1 : 0;
  const [
    title,
    intro,
    labels,
    heading,
    setup,
    problem,
    cause,
    fix,
    q,
    right,
    wrong,
    why,
    source,
  ] = lessons[i];
  const c = chapter(),
    level = c < 2 ? "Beginner" : c < 6 ? "Intermediate" : "Advanced";
  document.title = title + " · Security for AI";
  sidebar();
  const hints = [
    [
      "Follow the data",
      "Private data exposed",
      "Too much shared",
      "Only dates shared",
    ],
    ["Generating words", "Wrong room", "Missing evidence", "Check the source"],
    ["Three promises", "Outdated room", "Old backup", "Check version"],
    ["Identity check", "Draft exposed", "Missing check", "Check ownership"],
    ["Reading text", "Grade at risk", "Too much access", "Read only"],
    ["Outside text", "Unexpected email", "Tools linked", "Confirm send"],
    ["Chat reply", "Misleading form", "Raw HTML", "Plain text"],
    ["Map the flow", "Outside influence", "Missed author", "Mark boundaries"],
    ["Mock test", "Booking created", "Missed action", "Check tool log"],
    ["New examples", "Bad advice", "Unchecked data", "Review batch"],
    ["Predictions", "Traffic spike", "Unlimited detail", "Apply quotas"],
    ["Find passages", "Private review", "Wrong scope", "Check access"],
    ["Cloud request", "Files exposed", "Sharing rule", "Private storage"],
    ["Temporary badge", "File deleted", "Admin rights", "Read only"],
    ["Filter content", "Private review", "Missing check", "Check access"],
    ["New code", "Mixed accounts", "Skipped test", "Block release"],
    ["Model update", "Output drift", "Moving tag", "Pin version"],
    ["Incoming requests", "Queue grows", "Slow workers", "Limit arrivals"],
    ["Booking job", "Duplicate", "Repeated job", "Same ID"],
    ["Agent calls", "Costs rise", "Loop runs", "Cap steps"],
    ["Personal data", "Retained copy", "Missed logs", "Minimise logs"],
    ["Intended use", "New purpose", "Old review", "Reassess"],
    ["Group results", "Unequal errors", "Hidden gap", "Compare rates"],
    ["Design review", "Failed checks", "Trace causes", "Verify fixes"],
  ];
  const answer = s === 4;
  main.innerHTML = `<article>
<div class="crumb">${num(c + 1)}. ${chapters[c]} <span>/</span> Lesson ${i - starts[c] + 1} of ${starts[c + 1] - starts[c]}</div>
<h1>${title}</h1><p class="intro">${intro}</p>
<div class="tags"><span>${icon("level")}${level}</span><span>${icon("clock")}${i === 23 ? 15 : 3} min</span></div>
<div class="board"><div class="controls"><b><i></i>${answer ? "Review" : hints[i][s]}</b><button id="replay" aria-label="Replay animation">${icon("replay")}<span>Replay</span></button><button id="pause"></button></div>
<div id="drawing"></div>
<div class="caption">${["Follow the moving message", "Watch where the risk appears", "Trace the problem back", "The check limits the risk", "Review the flow"][s]}</div></div>
<div class="steps">${steps.map((label, n) => `<a href="${url(i, n)}" class="${n === s ? "here" : ""}"><strong>${n + 1}</strong>${label}</a>`).join("")}</div></article>
<section class="guide"><div class="bar">STEP ${s + 1} / 5 <em>${steps[s]}</em></div>
<h2>${[heading, "What went wrong?", "How did it happen?", "How do we fix it?", q][s]}</h2>
${
  answer
    ? [right, wrong]
        .sort((a, b) => (i % 2 ? a.localeCompare(b) : b.localeCompare(a)))
        .map((a) => `<button class="choice">${a}</button>`)
        .join("") + '<p role="status"></p>'
    : [setup, problem, cause, fix][s]
        .split(/(?<=\.) (?=[A-Z])/)
        .map((t) => `<p>${explain(t)}</p>`)
        .join("")
}
${[17, 19].includes(i) ? '<button id="try">Try the capacity lab ↗</button>' : ""}
${s === 3 ? `<a class="ref" target="_blank" rel="noopener" href="${references[source]}">Read the source ↗</a>` : ""}
<div class="bottom"><div class="actions"><button id="back" ${!s && !i ? "disabled" : ""}>${icon("back")} Back</button><button id="next" ${answer && !done.has(i) ? "disabled" : ""}>${answer ? (i === 23 ? "Review progress" : "Next lesson") : "Next step"} ${icon("next")}</button></div>
<small>← → &nbsp; Navigate &nbsp; · &nbsp; Space &nbsp; Pause</small></div></section>`;
  function draw() {
    let [start, middle, end] = frames[i];
    const scenes = [
      [start, middle, end],
      [start, "Something goes wrong", hints[i][1]],
      [start, hints[i][2], hints[i][1]],
      [start, hints[i][3], i === 0 ? "Your exam date only" : "Risk reduced"],
      [start, middle, end],
    ];
    $(".caption").innerHTML = scenes[s]
      .map((f, k) => `<span>${k + 1} · ${f}</span>`)
      .join("");
    $("#drawing").innerHTML = scene(labels, s, i);
    update();
  }
  function update() {
    $("#drawing").classList.toggle("paused", paused);
    $("#pause").innerHTML =
      icon(paused ? "play" : "pause") +
      "<span>" +
      (paused ? "Play" : "Pause") +
      "</span>";
    $("#pause").ariaLabel = paused ? "Play animation" : "Pause animation";
  }
  draw();
  $("#pause").onclick = () => {
    paused = !paused;
    update();
  };
  $("#replay").onclick = () => {
    paused = false;
    draw();
  };
  $("#back").onclick = () =>
    (location.hash = s ? url(i, s - 1) : url(i - 1, 4));
  $("#next").onclick = () => {
    if (answer && i === 23) return results();
    location.hash = answer ? url(i + 1) : url(i, s + 1);
  };
  if ($("#try")) $("#try").onclick = lab;
  document.querySelectorAll(".choice").forEach(
    (b) =>
      (b.onclick = () => {
        let pass = b.textContent === right;
        $(".guide [role=status]").textContent =
          (pass ? "Correct. " : "Try again. ") + why;
        b.classList.add(pass ? "pass" : "fail");
        if (pass) {
          done.add(i);
          save("done", JSON.stringify([...done]));
          $("#next").disabled = false;
          sidebar();
        }
      }),
  );
  window.scrollTo(0, 0);
}
function show(html) {
  $("dialog section").innerHTML = html;
  dialog.showModal();
  dialog.scrollTop = 0;
}
function results() {
  show(
    `<h2>${done.size} of 24 complete</h2><p>${done.size === 24 ? "You passed every quiz. Try the capstone again with a different app." : "Pass each remaining quiz to finish the course."}</p>${lessons.map(([t], n) => (done.has(n) ? "" : `<a href="${url(n)}">${t}</a>`)).join("")}`,
  );
}
function lab() {
  show(
    `<h2>Capacity lab</h2><p>Each person sends one request. Spread them evenly over time, or set the window to one second for a burst.</p>${[
      ["People", 1000, 100000, 100000, 1000],
      ["Arrival window (seconds)", 1, 500, 100, 1],
      ["Jobs finished per second", 10, 2500, 200, 10],
      ["Cost per job (paise)", 1, 100, 10, 1],
    ]
      .map(
        ([t, min, max, v, k]) =>
          `<label>${t} <b></b><input type="range" min="${min}" max="${max}" value="${v}" step="${k}"></label>`,
      )
      .join(
        "",
      )}<output></output><p>Simple estimate with constant speed, no retries and an unlimited waiting line. Prices are fictional. No cloud requests are sent.</p>`,
  );
  function calc() {
    let [users, seconds, rate, price] = Array.from(
      document.querySelectorAll("input"),
      (e) => {
        e.previousElementSibling.textContent = (+e.value).toLocaleString(
          "en-IN",
        );
        e.oninput = calc;
        return +e.value;
      },
    );
    let left = Math.max(0, users - rate * seconds);
    $("output").innerHTML =
      `${+(users / seconds).toFixed(1)} arrivals per second<progress value="${left}" max="${users}"></progress>${left.toLocaleString("en-IN")} still waiting · ${Math.ceil(left / rate)} extra seconds to clear<br>Total cost ₹${((price * users) / 100).toLocaleString("en-IN")}<p>${left ? "Increase the processing rate or spread arrivals over more time." : "Workers can keep up at this steady rate."}</p>`;
  }
  calc();
}
function lookup(glossary = false) {
  show(
    `<h2>${glossary ? "Glossary" : "Find a lesson"}</h2><input type="search" aria-label="Search" placeholder="Type a word…" autofocus><div id="matches"></div>`,
  );
  const input = $("input");
  input.oninput = () => {
    let term = input.value.trim().toLowerCase();
    $("#matches").innerHTML =
      (glossary
        ? Object.entries(words)
            .sort()
            .filter((pair) => pair.join(" ").toLowerCase().includes(term))
            .map(([k, v]) => `<p><b>${k}</b> — ${v}</p>`)
        : lessons.map((l, n) =>
            l.join(" ").toLowerCase().includes(term)
              ? `<a href="${url(n)}">${num(n + 1)} · ${l[0]}</a>`
              : "",
          )
      ).join("") || "<p>No matches. Try a shorter word.</p>";
  };
  input.oninput();
  input.focus();
}
$("#close").onclick = () => dialog.close();
$("#lab").onclick = lab;
$("#terms").onclick = () => lookup(true);
$("#search").onclick = () => lookup();
$("#menu").onclick = () => side.classList.toggle("open");
$("#learn").onclick = () => {
  if (innerWidth <= 1050) $("#menu").click();
  else {
    document.querySelectorAll("details")[chapter()].open = true;
    $(".active").scrollIntoView({ block: "nearest" });
    $(".active").focus();
  }
};
document.onclick = (e) => {
  if (e.target.closest("a,#dismiss")) {
    dialog.close();
    side.classList.remove("open");
  }
};
onkeydown = (e) => {
  if (dialog.open) return;
  if (e.key === "Escape") side.classList.remove("open");
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    lookup();
    return;
  }
  if (e.altKey || e.metaKey || e.ctrlKey || side.classList.contains("open"))
    return;
  if (e.key === "ArrowRight") $("#next").click();
  if (e.key === "ArrowLeft") $("#back").click();
  if (e.key === " " && !e.target.closest("button,summary,a")) {
    e.preventDefault();
    $("#pause").click();
  }
};
window.onhashchange = render;
render();

function explain(text) {
  return text.replace(
    new RegExp(
      "\\b(" +
        Object.keys(words)
          .sort((a, b) => b.length - a.length)
          .join("|") +
        ")s?\\b",
      "gi",
    ),
    (match, term) => {
      const key = Object.keys(words).find(
        (k) => k.toLowerCase() === term.toLowerCase(),
      );
      return `<button class="word" data-term="${key}">${match}</button>`;
    },
  );
}
main.addEventListener("click", (event) => {
  const key = event.target.dataset.term;
  if (key) show(`<h2>${key}</h2><p>${words[key]}</p>`);
});
