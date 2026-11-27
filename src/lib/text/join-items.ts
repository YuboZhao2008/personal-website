const SEPARATOR = " · ";

/** Joins list items with a middle dot that stays on the line of the item before it. */
export function joinItems(items: readonly string[]): string {
  return items.join(SEPARATOR);
}
