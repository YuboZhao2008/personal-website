import { test } from "node:test";
import assert from "node:assert/strict";
import { joinItems } from "./join-items.ts";

test("binds each separator to the item before it so lines never start with one", () => {
  assert.equal(joinItems(["Python", "PyTorch", "CLI"]), "Python · PyTorch · CLI");
});

test("handles one or no items", () => {
  assert.equal(joinItems(["Python"]), "Python");
  assert.equal(joinItems([]), "");
});
