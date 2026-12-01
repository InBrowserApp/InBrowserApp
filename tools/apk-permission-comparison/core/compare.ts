import type { PermissionDeclaration } from "@workspace/android-manifest/read"

export type PermissionRule = Omit<PermissionDeclaration, "name">
type PermissionEntry = { name: string; rules: PermissionRule[] }
type ChangedPermission = {
  name: string
  older: PermissionRule[]
  newer: PermissionRule[]
}

function collect(declarations: readonly PermissionDeclaration[]) {
  const groups = new Map<string, Map<string, PermissionRule>>()
  for (const { name, minApi, attributes } of declarations) {
    const rule = { minApi, attributes }
    const group = groups.get(name) ?? new Map<string, PermissionRule>()
    group.set(JSON.stringify(rule), rule)
    groups.set(name, group)
  }
  return groups
}

export function comparePermissions(
  before: readonly PermissionDeclaration[],
  after: readonly PermissionDeclaration[]
) {
  const older = collect(before)
  const newer = collect(after)
  const names = [...new Set([...older.keys(), ...newer.keys()])].sort()
  const added: PermissionEntry[] = []
  const removed: PermissionEntry[] = []
  const changed: ChangedPermission[] = []
  let unchanged = 0

  for (const name of names) {
    const previous = older.get(name)
    const current = newer.get(name)
    if (!previous) {
      added.push({ name, rules: [...current!.values()] })
    } else if (!current) {
      removed.push({ name, rules: [...previous.values()] })
    } else if (
      previous.size !== current.size ||
      [...previous.keys()].some((key) => !current.has(key))
    ) {
      changed.push({
        name,
        older: [...previous.values()],
        newer: [...current.values()],
      })
    } else {
      unchanged++
    }
  }

  return { added, removed, changed, unchanged }
}
