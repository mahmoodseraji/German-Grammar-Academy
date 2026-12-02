import test from "node:test";
import assert from "node:assert/strict";
import { levels, a1Units, totalA1Lessons, findUnit, findLesson } from "../js/data/curriculum.js";

test("the three planned CEFR levels are present and only A1 is active", () => {
  assert.deepEqual(levels.map(level => level.id), ["A1", "A2", "B1"]);
  assert.deepEqual(levels.map(level => level.status), ["active", "coming-soon", "coming-soon"]);
});

test("A1 follows the six sections and 46 topics in the supplied syllabus", () => {
  assert.deepEqual(a1Units.map(unit => unit.code), ["A", "B", "C", "D", "E", "F"]);
  assert.deepEqual(a1Units.map(unit => unit.lessons.length), [15, 7, 4, 7, 7, 6]);
  assert.equal(totalA1Lessons, 46);
});

test("all A1 unit and lesson identifiers are unique and stable", () => {
  const unitIds = a1Units.map(unit => unit.id);
  const lessonIds = a1Units.flatMap(unit => unit.lessons.map(lesson => lesson[0]));
  assert.equal(new Set(unitIds).size, unitIds.length);
  assert.equal(new Set(lessonIds).size, lessonIds.length);
  assert.ok(lessonIds.every(id => /^[a-z0-9-]+$/.test(id)));
});

test("the opening lesson is Personalpronomen im Nominativ", () => {
  const first = findUnit("a1-a-verben");
  assert.equal(findLesson(first, "ich-und-du")[1], "Ich und du");
  assert.match(findLesson(first, "ich-und-du")[2], /nominative/i);
});

test("unknown curriculum identifiers safely return null", () => {
  assert.equal(findUnit("not-a-unit"), null);
  assert.equal(findLesson(findUnit("a1-a-verben"), "not-a-lesson"), null);
});