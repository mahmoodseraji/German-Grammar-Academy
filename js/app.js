import { levels, a1Units, totalA1Lessons, findUnit, findLesson } from "./data/curriculum.js";
import { getLesson } from "./data/lessons.js";
import { checkAnswer, getLessonStats } from "./lesson-engine.js";
import { getAllLessonProgress, saveLessonProgress } from "./storage.js";
const $ = id => document.getElementById(id);
let currentUnitId = a1Units[0].id, currentLessonId = null, answers = {}, checked = {};
let completedLessons = new Set();
function safeText(value) { return String(value).replace(/[&<>"']/g, char => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" })[char]); }
function renderLevels() { $("levelCards").innerHTML = levels.map(level => { const active=level.status==="active"; return `<button class="level-card ${active?"is-active":""}" type="button" data-level="${level.id}" ${active?"":"disabled"}><div class="level-top"><span class="level-code">${level.id}</span><span class="level-state">${active?"AVAILABLE":"COMING SOON"}</span></div><h3>${safeText(level.name)}</h3><p>${safeText(level.description)}</p><span class="level-action">${active?"Explore A1 course →":"Content in preparation"}</span></button>`; }).join(""); }
function renderUnits() {
 const done=completedLessons.size;
 $("courseCount").textContent=`${done} of ${totalA1Lessons} topics completed · ${a1Units.length} sections`;
 $("unitList").innerHTML=a1Units.map(unit=>{
  const completed=unit.lessons.filter(item=>completedLessons.has(item[0])).length;
  return `<button class="unit-card" type="button" data-unit="${unit.id}"><div class="unit-top"><span class="unit-number">SECTION ${unit.code}</span><span class="unit-count">${completed}/${unit.lessons.length} DONE</span></div><h3>${safeText(unit.title)}</h3><p>${safeText(unit.subtitle)}</p><span class="unit-open">Explore section →</span></button>`;
 }).join("");
}
function showView(view) { for(const id of ["dashboard","unit","lesson","settings"]){const section=$(id+"View"),active=id===view;section.hidden=!active;section.classList.toggle("active",active);} window.scrollTo({top:0,behavior:"auto"}); }
function openUnit(id) { const unit=findUnit(id);if(!unit)return;currentUnitId=unit.id;$("unitEyebrow").textContent=`A1 · SECTION ${unit.code}`;$("unitTitle").textContent=unit.title;$("unitDescription").textContent=unit.subtitle;$("lessonList").innerHTML=unit.lessons.map((lesson,index)=>{const available=Boolean(getLesson(lesson[0])),done=completedLessons.has(lesson[0]);return `<button class="lesson-row" type="button" data-lesson="${lesson[0]}" ${available?"":"disabled"}><span class="lesson-index">${done?"✓":String(index+1).padStart(2,"0")}</span><span class="lesson-copy"><strong>${safeText(lesson[1])}</strong><small>${safeText(lesson[2])}</small></span><span class="lesson-tag">${done?"COMPLETED":available?"START":"COMING SOON"}</span></button>`;}).join("");showView("unit"); }
function openLesson(id) { const unit=findUnit(currentUnitId),meta=findLesson(unit,id),lesson=getLesson(id);if(!unit||!meta||!lesson)return;currentLessonId=id;answers={};checked={};$("lessonMeta").textContent=`A1 · SECTION ${unit.code} · TOPIC ${String(unit.lessons.findIndex(x=>x[0]===id)+1).padStart(2,"0")}`;$("lessonTitle").textContent=lesson.title;$("lessonSubtitle").textContent=lesson.grammar;renderLesson(lesson);showView("lesson"); }
function renderLesson(lesson) {
 const d=lesson.discover,u=lesson.understand;
 $("lessonContent").innerHTML=`<nav class="lesson-tabs" aria-label="Lesson sections"><a href="#discover">01 Discover</a><a href="#understand">02 Understand</a><a href="#practice">03 Practice</a><a href="#review">04 Review</a></nav>
 <section class="teaching-section" id="discover"><div class="section-kicker">01 · DISCOVER</div><h2>${safeText(d.title)}</h2><p>${safeText(d.story)}</p><div class="dialogue">${d.lines.map(x=>`<div class="dialogue-line"><strong>${safeText(x.speaker)}</strong><div><p class="german-example">${safeText(x.de)}</p><p class="translation">${safeText(x.en)}</p></div></div>`).join("")}</div><p class="discovery-question"><strong>Notice:</strong> ${safeText(d.prompt)}</p></section>
 <section class="teaching-section" id="understand"><div class="section-kicker">02 · UNDERSTAND</div><h2>The nominative personal pronouns</h2><p>${safeText(u.intro)}</p><div class="table-wrap"><table class="grammar-table"><thead><tr><th>German</th><th>English</th><th>Example</th></tr></thead><tbody>${u.table.map(r=>`<tr><td><strong>${safeText(r[0])}</strong></td><td>${safeText(r[1])}</td><td><span class="german-example">${safeText(r[2])}</span></td></tr>`).join("")}</tbody></table></div><div class="note-grid">${u.notes.map(n=>`<article class="grammar-note"><h3>${safeText(n.title)}</h3><p>${safeText(n.text)}</p></article>`).join("")}</div><p class="rule-tip"><strong>Remember:</strong> ${safeText(u.tip)}</p></section>
 <section class="teaching-section" id="practice"><div class="section-kicker">03 · PRACTICE</div><h2>Try it yourself</h2><p>Choose or enter an answer, then check it to see an explanation. You can change an answer and check again.</p><div id="exerciseList" class="exercise-list"></div><div class="practice-summary" id="practiceSummary" aria-live="polite"></div></section>
 <section class="teaching-section review-section" id="review"><div class="section-kicker">04 · REVIEW</div><h2>What have you learned?</h2><ul class="review-points">${lesson.review.summary.map(x=>`<li>${safeText(x)}</li>`).join("")}</ul><div class="review-challenge"><strong>Final challenge</strong><p>${safeText(lesson.review.challenge)}</p></div><button class="primary-button" id="completeLesson" type="button" disabled>Complete lesson</button><p class="completion-message" id="completionMessage" aria-live="polite"></p></section>`;
 renderExercises(lesson.practice);
}
function renderExercises(questions) { $("exerciseList").innerHTML=questions.map((q,i)=>{const input=q.type==="choice"?`<div class="answer-options">${q.options.map(o=>`<button type="button" class="answer-option ${answers[q.id]===o?"selected":""}" data-answer="${safeText(o)}" data-question="${q.id}" aria-pressed="${answers[q.id]===o}">${safeText(o)}</button>`).join("")}</div>`:`<input class="text-answer" type="text" data-text-answer="${q.id}" value="${safeText(answers[q.id]||"")}" placeholder="Type your answer" autocomplete="off">`;const r=checked[q.id];return `<article class="exercise-card"><div class="exercise-number">EXERCISE ${String(i+1).padStart(2,"0")}</div><h3>${safeText(q.prompt)}</h3>${input}<button class="check-button" type="button" data-check="${q.id}">Check answer</button><div class="answer-feedback ${r?(r.correct?"correct":"incorrect"):""}" aria-live="polite">${r?`<strong>${r.correct?"Correct!":"Not quite yet."}</strong> ${safeText(r.explanation)}`:""}</div></article>`;}).join("");updatePracticeSummary(questions); }
function updatePracticeSummary(questions) { const done=questions.filter(q=>checked[q.id]),stats=getLessonStats(done,answers);$("practiceSummary").textContent=done.length?`Checked ${done.length} of ${questions.length} · ${stats.correct} correct`:"Your results will appear here as you check each answer.";$("completeLesson").disabled=done.length!==questions.length||stats.correct!==questions.length; }
function setAnswer(id,value){answers[id]=value;delete checked[id];renderExercises(getLesson(currentLessonId).practice);}
$("lessonContent").addEventListener("click",event=>{const option=event.target.closest("[data-answer]");if(option){setAnswer(option.dataset.question,option.dataset.answer);return;}const button=event.target.closest("[data-check]");if(button){const q=getLesson(currentLessonId).practice.find(x=>x.id===button.dataset.check);if(!answers[q.id]){button.nextElementSibling.textContent="Please choose or enter an answer first.";return;}checked[q.id]=checkAnswer(q,answers[q.id]);renderExercises(getLesson(currentLessonId).practice);}});
$("lessonContent").addEventListener("input",event=>{const field=event.target.closest("[data-text-answer]");if(field){answers[field.dataset.textAnswer]=field.value;delete checked[field.dataset.textAnswer];}});
$("lessonContent").addEventListener("click",event=>{if(event.target.id==="completeLesson"){
 const stats=getLessonStats(getLesson(currentLessonId).practice,answers);
 if(stats.correct!==stats.total)return;
 const button=$("completeLesson");button.disabled=true;button.textContent="Saving progress…";
 saveLessonProgress({lessonId:currentLessonId,level:"A1",score:stats.correct,total:stats.total}).then(()=>{
  completedLessons.add(currentLessonId);renderUnits();openUnit(currentUnitId);
  $("completionMessage").textContent="Lesson completed and progress saved on this device.";
 }).catch(error=>{button.disabled=false;button.textContent="Complete lesson";$("completionMessage").textContent="Could not save progress: "+error.message;});
}});
$("unitList").addEventListener("click",e=>{const b=e.target.closest("[data-unit]");if(b)openUnit(b.dataset.unit);});
$("lessonList").addEventListener("click",e=>{const b=e.target.closest("[data-lesson]");if(b&&!b.disabled)openLesson(b.dataset.lesson);});
$("backDashboard").addEventListener("click",()=>showView("dashboard"));$("backUnit").addEventListener("click",()=>openUnit(currentUnitId));
renderLevels();renderUnits();showView("dashboard");
getAllLessonProgress().then(records=>{completedLessons=new Set(records.filter(r=>r.completed).map(r=>r.lessonId));renderUnits();}).catch(error=>console.warn("Grammar Academy progress storage is unavailable:",error));
if("serviceWorker"in navigator&&location.protocol!=="file:")window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(error=>console.warn("Offline support could not be registered:",error)));
