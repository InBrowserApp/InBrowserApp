import type { Component } from "./read"

export const kinds = [
  "added",
  "removed",
  "upgraded",
  "downgraded",
  "changed",
] as const

export type ChangeKind = (typeof kinds)[number]
export type Change = {
  kind: ChangeKind
  item: Component
  before?: string
  after?: string
}

function group(components: Component[]) {
  const groups = new Map<string, Map<string | undefined, Component>>()
  for (const item of components) {
    let versions = groups.get(item.id)
    if (!versions) {
      versions = new Map()
      groups.set(item.id, versions)
    }
    versions.set(item.version, item)
  }
  return groups
}

function difference(
  left: Map<string | undefined, Component> | undefined,
  right: Map<string | undefined, Component> | undefined
) {
  return [...(left?.values() ?? [])].filter((item) => !right?.has(item.version))
}

function versionKind(oldVersion?: string, newVersion?: string): ChangeKind {
  const numeric = /^v?(\d+(?:\.\d+){0,3})$/i
  const previous = oldVersion?.match(numeric)?.[1]?.split(".").map(BigInt)
  const next = newVersion?.match(numeric)?.[1]?.split(".").map(BigInt)
  if (previous && next) {
    for (
      let index = 0;
      index < Math.max(previous.length, next.length);
      index++
    ) {
      const before = previous[index] ?? 0n
      const after = next[index] ?? 0n
      if (after > before) return "upgraded"
      if (after < before) return "downgraded"
    }
  }
  return "changed"
}

export function compareBoms(
  previous: Component[],
  next: Component[]
): Change[] {
  const oldGroups = group(previous)
  const newGroups = group(next)
  const changes: Change[] = []
  for (const id of new Set([...oldGroups.keys(), ...newGroups.keys()])) {
    const oldVersions = oldGroups.get(id)
    const newVersions = newGroups.get(id)
    const removed = difference(oldVersions, newVersions)
    const added = difference(newVersions, oldVersions)
    if (removed.length === 1 && added.length === 1) {
      const before = removed[0]!.version
      const item = added[0]!
      changes.push({
        kind: versionKind(before, item.version),
        item,
        before,
        after: item.version,
      })
    } else {
      for (const item of removed)
        changes.push({ kind: "removed", item, before: item.version })
      for (const item of added)
        changes.push({ kind: "added", item, after: item.version })
    }
  }
  return changes.sort(
    (a, b) =>
      kinds.indexOf(a.kind) - kinds.indexOf(b.kind) ||
      a.item.name.localeCompare(b.item.name, "en") ||
      a.item.id.localeCompare(b.item.id, "en")
  )
}
