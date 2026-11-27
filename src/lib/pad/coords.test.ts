import { test } from "node:test";
import assert from "node:assert/strict";
import { PX_PER_MM, formatCoord, pxToMm } from "./coords.ts";

test("pxToMm", () => {
  assert.equal(PX_PER_MM, 4);
  assert.equal(pxToMm(500), 125);
  assert.equal(pxToMm(162), 40.5);
  assert.equal(pxToMm(1), 0.3);
  assert.equal(pxToMm(0), 0);
});

test("formatCoord", () => {
  assert.equal(formatCoord(500, 162), "X 125.0  Y 040.5 mm");
  assert.equal(formatCoord(0, 0), "X 000.0  Y 000.0 mm");
  assert.equal(formatCoord(4000, 8), "X 1000.0  Y 002.0 mm");
});

test("clamps negative pixels to zero", () => {
    assert.equal(formatCoord(-8, -40), "X 000.0  Y 000.0 mm");
});
test("treats non-finite input as zero", () => {
    assert.equal(formatCoord(Number.NaN, Number.POSITIVE_INFINITY), "X 000.0  Y 000.0 mm");
});
