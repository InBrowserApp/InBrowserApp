export type List = { name: string; items: string }
export const letters = ["A", "B", "C"]

export function compare(lists: List[]) {
  if (
    lists.some(
      (list) => list.items.length > 100000 || Array.from(list.name).length > 18
    )
  )
    return { error: "limit" } as const
  if (lists.some((list) => !list.items.trim()))
    return { error: "empty" } as const
  // One bit per set, so duplicates never change an item's region.
  const masks = new Map<string, number>()
  for (const [i, list] of lists.entries()) {
    for (const line of list.items.split(/\r\n?|\n/)) {
      const item = line.trim()
      if (item) masks.set(item, (masks.get(item) ?? 0) | (1 << i))
    }
  }
  const regions = Array.from({ length: 1 << lists.length }, (): string[] => [])
  for (const [item, mask] of masks) regions[mask]!.push(item)
  return { regions, total: masks.size }
}
