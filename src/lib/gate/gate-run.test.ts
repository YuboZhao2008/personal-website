import { test } from "node:test";
import assert from "node:assert/strict";
import {
  GATE_STEPS,
  canVerify,
  gateEvidence,
  gateReducer,
  initialGateState,
  isStepRevealed,
  regressionResult,
  verdictOf,
} from "./gate-run.ts";

test("GATE_STEPS lists six steps in order", () => {
  assert.deepEqual([...GATE_STEPS], ["given", "find", "review", "evidence", "regression", "verdict"]);
});

test("initialGateState honours revealAll", () => {
  assert.deepEqual(initialGateState(true), { revealed: 6, fixed: false });
  assert.deepEqual(initialGateState(false), { revealed: 0, fixed: false });
});

test("step advances and caps at 6 returning same object", () => {
  const s0 = initialGateState(false);
  const s1 = gateReducer(s0, { type: "step" });
  assert.equal(s1.revealed, 1);
  assert.equal(s0.revealed, 0);
  const full = initialGateState(true);
  assert.equal(gateReducer(full, { type: "step" }), full);
});

test("replay and complete", () => {
  assert.deepEqual(gateReducer({ revealed: 4, fixed: true }, { type: "replay" }), { revealed: 0, fixed: true });
  assert.deepEqual(gateReducer({ revealed: 2, fixed: true }, { type: "complete" }), { revealed: 6, fixed: true });
});

test("applyFix and revertFix rerun; no-ops return same state", () => {
  const s = initialGateState(true);
  assert.deepEqual(gateReducer(s, { type: "applyFix" }), { fixed: true, revealed: 0 });
  assert.equal(gateReducer(s, { type: "revertFix" }), s);
  const f = { revealed: 6, fixed: true };
  assert.equal(gateReducer(f, { type: "applyFix" }), f);
  assert.deepEqual(gateReducer(f, { type: "revertFix" }), { fixed: false, revealed: 0 });
});

test("unknown action fails loudly", () => {
  const s = initialGateState(false);
  assert.throws(() => gateReducer(s, { type: "nope" } as never), /Unhandled gate action/);
});

test("regressionResult", () => {
  const bad = regressionResult(false);
  assert.equal(bad.body, '{"title": ""}');
  assert.equal(bad.actual, 201);
  assert.equal(bad.passed, false);
  assert.equal(bad.expected, 400);
  assert.equal(bad.method, "POST");
  assert.equal(bad.path, "/tasks");
  const good = regressionResult(true);
  assert.equal(good.actual, 400);
  assert.equal(good.passed, true);
});

test("evidence, canVerify and verdict", () => {
  const e = gateEvidence({ revealed: 6, fixed: false });
  assert.deepEqual(e, { reviewPassed: true, evidenceAttached: true, regressionPassed: false });
  assert.equal(canVerify(e), false);
  assert.equal(canVerify(gateEvidence({ revealed: 6, fixed: true })), true);
  assert.equal(canVerify({ reviewPassed: false, evidenceAttached: true, regressionPassed: true }), false);
  assert.equal(canVerify({ reviewPassed: true, evidenceAttached: false, regressionPassed: true }), false);
  assert.equal(verdictOf({ revealed: 5, fixed: true }), "pending");
  assert.equal(verdictOf({ revealed: 6, fixed: false }), "blocked");
  assert.equal(verdictOf({ revealed: 6, fixed: true }), "verified");
});

test("isStepRevealed", () => {
  const s = { revealed: 3, fixed: false };
  assert.equal(isStepRevealed(s, "review"), true);
  assert.equal(isStepRevealed(s, "evidence"), false);
  assert.equal(isStepRevealed({ revealed: 0, fixed: false }, "given"), false);
});
