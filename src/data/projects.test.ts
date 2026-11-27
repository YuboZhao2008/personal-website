import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { projects, featuredProjects, appendixProjects } from "./projects.ts";

const EXPECTED_ORDER = [
  "regression-gate",
  "lecture-tutor",
  "pinch-pilot",
  "roomread",
  "tensor-storage-diff",
  "warcraft-rl",
  "brain-tumor",
  "jarvis",
  "gesture",
  "future-sim",
];

describe("projects content", () => {
  it("lists the ten projects in the agreed priority order", () => {
    assert.deepEqual(
      projects.map((p) => p.id),
      EXPECTED_ORDER,
    );
  });

  it("numbers problems 1..10 in order", () => {
    assert.deepEqual(
      projects.map((p) => p.number),
      EXPECTED_ORDER.map((_, i) => i + 1),
    );
  });

  it("features the first six with a figure each and appends the rest", () => {
    assert.deepEqual(
      featuredProjects.map((p) => p.id),
      EXPECTED_ORDER.slice(0, 6),
    );
    assert.deepEqual(
      appendixProjects.map((p) => p.id),
      EXPECTED_ORDER.slice(6),
    );
    for (const p of featuredProjects) assert.ok(p.figure, `${p.id} needs a figure`);
  });

  it("fills every worked-problem field", () => {
    for (const p of projects) {
      for (const field of [p.title, p.category, p.given, p.find, p.limits, p.result]) {
        assert.ok(field.trim().length > 0, `${p.id} has an empty field`);
      }
      assert.ok(p.solution.length > 0, `${p.id} needs solution steps`);
      assert.ok(p.tags.length > 0, `${p.id} needs tags`);
    }
  });

  it("keeps the honest scope statements visible", () => {
    const byId = new Map(projects.map((p) => [p.id, p]));
    assert.equal(byId.get("warcraft-rl")?.status, "TESTBED");
    assert.match(byId.get("warcraft-rl")?.limits ?? "", /not a trained agent/i);
    assert.equal(byId.get("brain-tumor")?.status, "RESEARCH PROTOTYPE");
    assert.match(byId.get("brain-tumor")?.limits ?? "", /not a diagnostic tool/i);
    assert.match(byId.get("regression-gate")?.solution.join(" ") ?? "", /201 instead of 400/);
  });

  it("reports only the one confirmed metric", () => {
    const withMetric = projects.filter((p) => p.metric);
    assert.deepEqual(
      withMetric.map((p) => p.id),
      ["gesture"],
    );
  });

  it("carries no per-project links", () => {
    for (const p of projects) {
      const text = JSON.stringify(p);
      assert.doesNotMatch(text, /https?:\/\//, `${p.id} must not link out`);
      for (const key of ["repositoryUrl", "demoUrl", "caseStudyUrl"]) {
        assert.equal(key in p, false, `${p.id} has ${key}`);
      }
    }
  });
});
