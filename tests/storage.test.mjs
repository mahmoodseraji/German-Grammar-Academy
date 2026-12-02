import test from "node:test";
import assert from "node:assert/strict";
import { DB_NAME, DB_VERSION, STORE_PROGRESS, STORE_SETTINGS } from "../js/storage.js";
test("grammar progress uses a separate database namespace",()=>{assert.equal(DB_NAME,"GrammarAcademyDB");assert.equal(DB_VERSION,1);assert.equal(STORE_PROGRESS,"lessonProgress");assert.equal(STORE_SETTINGS,"settings");});
