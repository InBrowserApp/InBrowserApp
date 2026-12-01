import type { ToolRegistryEntry } from "./types"

type RelatedToolEntry = Pick<
  ToolRegistryEntry,
  "slug" | "relatedGroups" | "relatedTools"
>

export function createRelatedToolIndex(
  tools: readonly RelatedToolEntry[]
): ReadonlyMap<string, readonly string[]> {
  const groupMembers = new Map<string, string[]>()

  for (const tool of tools) {
    for (const group of tool.relatedGroups ?? []) {
      const members = groupMembers.get(group)
      if (members) members.push(tool.slug)
      else groupMembers.set(group, [tool.slug])
    }
  }

  const index = new Map<string, readonly string[]>()
  for (const tool of tools) {
    const pins = tool.relatedTools ?? []
    const excluded = new Set([tool.slug, ...pins])
    const matches = new Map<string, number>()

    for (const group of tool.relatedGroups ?? []) {
      for (const slug of groupMembers.get(group) ?? []) {
        if (!excluded.has(slug)) {
          matches.set(slug, (matches.get(slug) ?? 0) + 1)
        }
      }
    }

    const ranked = [...matches]
      .sort(
        ([left, leftCount], [right, rightCount]) =>
          rightCount - leftCount || left.localeCompare(right, "en")
      )
      .map(([slug]) => slug)
    index.set(tool.slug, [...pins, ...ranked])
  }

  return index
}
