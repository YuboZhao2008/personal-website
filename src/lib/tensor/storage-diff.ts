export interface TensorSpec {
  readonly id: string;
  readonly expr: string;
  readonly storageId: string;
  readonly numel: number;
  readonly bytesPerElement: number;
  readonly storageBytes: number;
}

export interface StorageGroup {
  readonly storageId: string;
  readonly bytes: number;
  readonly tensorIds: readonly string[];
}

export interface StorageSummary {
  readonly logicalBytes: number;
  readonly retainedBytes: number;
  readonly groups: readonly StorageGroup[];
  readonly doubleCountedBytes: number;
}

export const MIB: number = 1024 * 1024;

export const SAMPLE_TENSORS: readonly TensorSpec[] = [
  { id: "a", expr: "a = torch.zeros(1024, 1024)", storageId: "s0", numel: 1048576, bytesPerElement: 4, storageBytes: 4 * MIB },
  { id: "b", expr: "b = a.view(-1)", storageId: "s0", numel: 1048576, bytesPerElement: 4, storageBytes: 4 * MIB },
  { id: "c", expr: "c = a[::2]", storageId: "s0", numel: 524288, bytesPerElement: 4, storageBytes: 4 * MIB },
  { id: "d", expr: "d = a.clone()", storageId: "s1", numel: 1048576, bytesPerElement: 4, storageBytes: 4 * MIB },
];

function uniqueById(tensors: readonly TensorSpec[]): readonly TensorSpec[] {
  const seen = new Set<string>();
  return tensors.filter((t) => {
    if (seen.has(t.id)) return false;
    seen.add(t.id);
    return true;
  });
}

export function summarizeStorage(tensors: readonly TensorSpec[]): StorageSummary {
  const live = uniqueById(tensors);
  // Map keeps first-appearance order; a storage's size comes from its first tensor.
  const grouped = live.reduce((map, t) => {
    const g = map.get(t.storageId);
    return new Map(map).set(t.storageId, {
      storageId: t.storageId,
      bytes: g ? g.bytes : t.storageBytes,
      tensorIds: g ? [...g.tensorIds, t.id] : [t.id],
    });
  }, new Map<string, StorageGroup>());
  const groups: readonly StorageGroup[] = [...grouped.values()];
  const logicalBytes = live.reduce((sum, t) => sum + t.numel * t.bytesPerElement, 0);
  const retainedBytes = groups.reduce((sum, g) => sum + g.bytes, 0);
  return { logicalBytes, retainedBytes, groups, doubleCountedBytes: Math.max(0, logicalBytes - retainedBytes) };
}


export function formatMiB(bytes: number): string {
  return `${Number((bytes / MIB).toFixed(2))} MiB`;
}
