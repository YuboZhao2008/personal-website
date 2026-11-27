import { test } from "node:test";
import assert from "node:assert/strict";
import { MIB, SAMPLE_TENSORS, formatMiB, summarizeStorage } from "./storage-diff.ts";

const byId = (id: string) => SAMPLE_TENSORS.filter((t) => t.id === id);

test("sample tensors shape", () => {
  assert.equal(MIB, 1048576);
  assert.equal(SAMPLE_TENSORS.length, 4);
  assert.equal(SAMPLE_TENSORS[0]?.expr, "a = torch.zeros(1024, 1024)");
  assert.equal(SAMPLE_TENSORS[2]?.numel, 524288);
  assert.equal(SAMPLE_TENSORS[3]?.storageId, "s1");
});

test("all four: logical 14 MiB, retained 8 MiB", () => {
  const s = summarizeStorage(SAMPLE_TENSORS);
  assert.equal(formatMiB(s.logicalBytes), "14 MiB");
  assert.equal(formatMiB(s.retainedBytes), "8 MiB");
  assert.equal(formatMiB(s.doubleCountedBytes), "6 MiB");
  assert.deepEqual(s.groups.map((g) => g.storageId), ["s0", "s1"]);
  assert.deepEqual(s.groups[0]?.tensorIds, ["a", "b", "c"]);
});

test("only b retains its base storage", () => {
  const s = summarizeStorage(byId("b"));
  assert.equal(s.retainedBytes, 4 * MIB);
  assert.equal(s.logicalBytes, 4 * MIB);
});

test("empty input", () => {
  const s = summarizeStorage([]);
  assert.equal(s.logicalBytes, 0);
  assert.equal(s.retainedBytes, 0);
  assert.equal(s.groups.length, 0);
  assert.equal(s.doubleCountedBytes, 0);
});

test("duplicate ids counted once, first wins", () => {
  const a = SAMPLE_TENSORS[0]!;
  const s = summarizeStorage([a, { ...a, storageId: "zz", numel: 1 }]);
  assert.equal(s.groups.length, 1);
  assert.equal(s.logicalBytes, 4 * MIB);
});

test("doubleCounted clamps at 0", () => {
  const t = { id: "x", expr: "x", storageId: "s", numel: 1, bytesPerElement: 4, storageBytes: 100 };
  const s = summarizeStorage([t]);
  assert.equal(s.retainedBytes, 100);
  assert.equal(s.doubleCountedBytes, 0);
});


test("formatMiB", () => {
  assert.equal(formatMiB(14 * MIB), "14 MiB");
  assert.equal(formatMiB(0.5 * MIB), "0.5 MiB");
  assert.equal(formatMiB(0), "0 MiB");
  assert.equal(formatMiB(MIB / 3), "0.33 MiB");
});
