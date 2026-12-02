import { levels, a1Units, totalA1Lessons, findUnit, findLesson } from "./data/curriculum.js";

const $ = id => document.getElementById(id);
let currentUnitId = a1Units[0].id;
let currentView = "dashboard";

function safeText(value) {
  return String(value).replace(/[&<>"']/g, char => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" })[char]);
}

function renderLevels() {
  $("levelCards").innerHTML = levels.map(level => {
    const active = level.status === "active";
    return `<button class="level-card ${active ? "is-active" : ""}" type="button" data-level="${level.id}" ${active ? "" : "disabled"}>
      <div class="level-top"><span class="level-code">${level.id}</span><span class="level-state">${active ? "AVAILABLE" : "COMING SOON"}</span></div>
      <h3>${safeText(level.name)}</h3><p>${safeText(level.description)}</p>
      <span class="level-action">${active ? "Explore A1 course →" : "Content in preparation"}</span>
    </button>`;
  }).join("");
}

function renderUnits() {
  $("courseCount").textContent = `${totalA1Lessons} grammar topics · ${a1Units.length} sections`;
  $("unitList").innerHTML = a1Units.map(unit => `<button class="unit-card" type="button" data-unit="${unit.id}">
    <div class="unit-top"><span class="unit-number">SECTION ${unit.code}</span><span class="unit-count">${unit.lessons.length} TOPICS</span></div>
    <h3>${safeText(unit.title)}</h3><p>${safeText(unit.subtitle)}</p>
    <span class="unit-open">Explore section <span aria-hidden="true">→</span></span>
  </button>`).join("");
}

function showView(view) {
  currentView = view;
  for (const id of ["dashboard", "unit", "lesson", "settings"]) {
    const section = $(id + "View");
    const active = id === view;
    section.hidden = !active;
    section.classList.toggle("active", active);
  }
  window.scrollTo({ top: 0, behavior: "auto" });
}

function openUnit(unitId) {
  const unit = findUnit(unitId);
  if (!unit) return;
  currentUnitId = unit.id;
  $("unitEyebrow").textContent = `A1 · SECTION ${unit.code}`;
  $("unitTitle").textContent = unit.title;
  $("unitDescription").textContent = unit.subtitle;
  $("lessonList").innerHTML = unit.lessons.map((lesson, index) => `<button class="lesson-row" type="button" data-lesson="${lesson[0]}">
    <span class="lesson-index">${String(index + 1).padStart(2, "0")}</span>
    <span class="lesson-copy"><strong>${safeText(lesson[1])}</strong><small>${safeText(lesson[2])}</small></span><span class="lesson-arrow" aria-hidden="true">›</span>
  </button>`).join("");
  showView("unit");
}

function openLesson(lessonId) {
  const unit = findUnit(currentUnitId);
  const lesson = findLesson(unit, lessonId);
  if (!unit || !lesson) return;
  const index = unit.lessons.findIndex(item => item[0] === lessonId) + 1;
  $("lessonMeta").textContent = `A1 · SECTION ${unit.code} · TOPIC ${String(index).padStart(2, "0")}`;
  $("lessonTitle").textContent = lesson[1];
  $("lessonSubtitle").textContent = lesson[2];
  showView("lesson");
}

$("unitList").addEventListener("click", event => {
  const button = event.target.closest("[data-unit]");
  if (button) openUnit(button.dataset.unit);
});
$("lessonList").addEventListener("click", event => {
  const button = event.target.closest("[data-lesson]");
  if (button) openLesson(button.dataset.lesson);
});
$("backDashboard").addEventListener("click", () => showView("dashboard"));
$("backUnit").addEventListener("click", () => openUnit(currentUnitId));

renderLevels();
renderUnits();
showView("dashboard");

if ("serviceWorker" in navigator && location.protocol !== "file:") {
  window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(error => {
    console.warn("Offline support could not be registered:", error);
  }));
}