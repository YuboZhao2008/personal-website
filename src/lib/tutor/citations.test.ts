import { test } from "node:test";
import assert from "node:assert/strict";
import { parseAnswer } from "./citations.ts";

test("parses both citation forms", () => {
  assert.deepEqual(parseAnswer("See [p. 14] and [p.3].", 20), [
    { type: "text", value: "See " },
    { type: "cite", page: 14, raw: "[p. 14]" },
    { type: "text", value: " and " },
    { type: "cite", page: 3, raw: "[p.3]" },
    { type: "text", value: "." },
  ]);
});

test("out of range citations become text and merge", () => {
  assert.deepEqual(parseAnswer("a [p. 0] b [p. 21] c", 20), [{ type: "text", value: "a [p. 0] b [p. 21] c" }]);
  assert.deepEqual(parseAnswer("x [p. 2] [p. 99]", 5), [
    { type: "text", value: "x " },
    { type: "cite", page: 2, raw: "[p. 2]" },
    { type: "text", value: " [p. 99]" },
  ]);
});

test("empty and no citation", () => {
  assert.deepEqual(parseAnswer("", 5), []);
  assert.deepEqual(parseAnswer("plain", 5), [{ type: "text", value: "plain" }]);
});

test("never throws on bad input", () => {
  assert.doesNotThrow(() => parseAnswer(undefined as never, 5));
  assert.deepEqual(parseAnswer(null as never, 5), []);
  assert.deepEqual(parseAnswer("[p. 1]", Number.NaN), [{ type: "text", value: "[p. 1]" }]);
  assert.deepEqual(parseAnswer("[p. 99999999999999999999999]", 5), [{ type: "text", value: "[p. 99999999999999999999999]" }]);
});

test("adjacent citations and start-of-string", () => {
  assert.deepEqual(parseAnswer("[p. 1][p. 2]", 3).map((p) => p.type), ["cite", "cite"]);
});
