import { test } from "node:test";
import assert from "node:assert/strict";
import { DEFAULT_PINCH_CONFIG, initialPinchState, pinchReducer } from "./pinch-session.ts";
import type { PinchAction, PinchState } from "./pinch-session.ts";

const run = (actions: readonly PinchAction[], from: PinchState = initialPinchState()) =>
  actions.reduce((s, a) => pinchReducer(s, a), from);
const kinds = (s: PinchState) => s.log.map((e) => e.kind);

test("defaults and initial state", () => {
  assert.deepEqual(DEFAULT_PINCH_CONFIG, { pressAt: 0.3, releaseAt: 0.4, maxLostFrames: 5 });
  const s = initialPinchState();
  assert.equal(s.distance, 0.7);
  assert.equal(s.held, false);
  assert.equal(s.tracking, true);
  assert.equal(s.lostFrames, 0);
  assert.deepEqual(s.log, []);
});

test("press and release with hysteresis", () => {
  let s = run([{ type: "distance", value: 0.3 }]);
  assert.equal(s.held, true);
  assert.deepEqual(kinds(s), ["down"]);
  s = run([{ type: "distance", value: 0.35 }, { type: "distance", value: 0.2 }], s);
  assert.deepEqual(kinds(s), ["down"]);
  s = run([{ type: "distance", value: 0.4 }], s);
  assert.equal(s.held, false);
  assert.deepEqual(kinds(s), ["down", "up"]);
});

test("distance is clamped", () => {
  assert.equal(run([{ type: "distance", value: -5 }]).distance, 0);
  assert.equal(run([{ type: "distance", value: 5 }]).distance, 1);
  assert.equal(run([{ type: "distance", value: Number.NaN }]).distance, 0.7);
});

test("does not mutate input", () => {
  const s = initialPinchState();
  const frozen = Object.freeze({ ...s, log: Object.freeze([...s.log]) });
  const n = pinchReducer(frozen, { type: "distance", value: 0.1 });
  assert.notEqual(n, frozen);
  assert.equal(frozen.held, false);
});

test("distance ignored while tracking lost", () => {
  const lost = run([{ type: "frameLost" }]);
  assert.equal(pinchReducer(lost, { type: "distance", value: 0.1 }), lost);
});

test("safeguard release after maxLostFrames while held, once", () => {
  let s = run([{ type: "distance", value: 0.1 }, { type: "frameLost" }]);
  assert.equal(s.tracking, false);
  assert.equal(s.lostFrames, 1);
  s = run([{ type: "frameLost" }, { type: "frameLost" }, { type: "frameLost" }], s);
  assert.equal(s.held, true);
  s = run([{ type: "frameLost" }], s);
  assert.equal(s.held, false);
  s = run([{ type: "frameLost" }, { type: "frameLost" }], s);
  assert.deepEqual(kinds(s), ["down", "tracking-lost", "safeguard-release"]);
  assert.equal(s.lostFrames, 7);
});

test("no safeguard when not held", () => {
  const s = run(Array.from({ length: 6 }, () => ({ type: "frameLost" }) as const));
  assert.deepEqual(kinds(s), ["tracking-lost"]);
});

test("custom config", () => {
  const cfg = { pressAt: 0.5, releaseAt: 0.6, maxLostFrames: 1 };
  let s = pinchReducer(initialPinchState(), { type: "distance", value: 0.5 }, cfg);
  assert.equal(s.held, true);
  s = pinchReducer(s, { type: "frameLost" }, cfg);
  assert.equal(s.held, false);
});

test("restore", () => {
  const s = run([{ type: "frameLost" }, { type: "restore" }]);
  assert.equal(s.tracking, true);
  assert.equal(s.lostFrames, 0);
  assert.deepEqual(kinds(s), ["tracking-lost", "tracking-restored"]);
  const init = initialPinchState();
  assert.equal(pinchReducer(init, { type: "restore" }), init);
});

test("reset and log cap with increasing seq", () => {
  let s = initialPinchState();
  for (let i = 0; i < 10; i++) {
    s = pinchReducer(s, { type: "distance", value: i % 2 === 0 ? 0.1 : 0.9 });
  }
  assert.equal(s.log.length, 8);
  assert.equal(s.log[0]?.seq, 3);
  assert.equal(s.log[7]?.seq, 10);
  assert.equal(s.seq, 10);
  assert.deepEqual(pinchReducer(s, { type: "reset" }), initialPinchState());
});

test("unknown action fails loudly", () => {
  const s = initialPinchState();
  assert.throws(() => pinchReducer(s, { type: "x" } as never), /Unhandled pinch action/);
});

test("releases on the first lost frame when maxLostFrames is 0", () => {
    const config = { pressAt: 0.3, releaseAt: 0.4, maxLostFrames: 0 };
    const held = pinchReducer(initialPinchState(), { type: "distance", value: 0.1 }, config);
    const lost = pinchReducer(held, { type: "frameLost" }, config);
    assert.equal(lost.held, false);
    assert.equal(lost.log.filter((e) => e.kind === "safeguard-release").length, 1);
});
