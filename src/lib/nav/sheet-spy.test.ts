import { test } from "node:test";
import assert from "node:assert/strict";
import { pickActiveSheet } from "./sheet-spy.ts";

const rects = [
  { id: "a", top: -500, bottom: -10 },
  { id: "b", top: -10, bottom: 400 },
  { id: "c", top: 500, bottom: 900 },
];

test("empty returns null", () => assert.equal(pickActiveSheet([], 1000), null));

test("sheet containing anchor wins", () => {
  assert.equal(pickActiveSheet(rects, 1000), "b");
});

test("gap picks last sheet whose top is above anchor", () => {
  assert.equal(pickActiveSheet(rects, 1000, 0.45 * 1), "b");
  assert.equal(pickActiveSheet([rects[0]!, rects[2]!], 1000), "a");
});

test("all below picks first", () => {
  assert.equal(pickActiveSheet([{ id: "x", top: 800, bottom: 900 }, { id: "y", top: 900, bottom: 1000 }], 1000), "x");
});

test("custom anchor ratio", () => {
  assert.equal(pickActiveSheet(rects, 1000, 0.6), "c");
});

test("does not mutate input", () => {
  const copy = JSON.stringify(rects);
  pickActiveSheet(rects, 1000);
  assert.equal(JSON.stringify(rects), copy);
});
