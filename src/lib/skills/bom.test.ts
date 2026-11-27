import { test } from "node:test";
import assert from "node:assert/strict";
import { buildSkillIndex, normalizeSkill, projectsForSkill } from "./bom.ts";

test("normalizeSkill", () => {
  assert.equal(normalizeSkill("  PyTorch  "), "pytorch");
  assert.equal(normalizeSkill("Computer   Vision"), "computer vision");
  assert.equal(normalizeSkill("C / C++"), "c/c++");
  assert.equal(normalizeSkill("C/C++"), "c/c++");
  assert.equal(normalizeSkill(""), "");
});

test("buildSkillIndex preserves input order and dedupes", () => {
  const idx = buildSkillIndex([
    { id: "p1", tags: ["PyTorch", "RL"] },
    { id: "p2", tags: ["pytorch ", "pytorch", "C / C++"] },
  ]);
  assert.deepEqual(idx.get("pytorch"), ["p1", "p2"]);
  assert.deepEqual(idx.get("rl"), ["p1"]);
  assert.deepEqual(idx.get("c/c++"), ["p2"]);
});

test("projectsForSkill", () => {
  const idx = buildSkillIndex([{ id: "p1", tags: ["Python"] }]);
  assert.deepEqual(projectsForSkill(idx, " PYTHON "), ["p1"]);
  assert.deepEqual(projectsForSkill(idx, "rust"), []);
  assert.deepEqual(projectsForSkill(buildSkillIndex([]), "x"), []);
});
