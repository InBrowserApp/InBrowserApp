import { readYaml } from "./yaml"

type Mapping = Record<string, unknown>
type Entry = {
  group: Group
  label: string
  value: unknown
  onlyWhenPaired?: boolean
}
export type Group = "endpoints" | "webhooks" | "components" | "document"
export type Kind = "added" | "removed" | "modified"

export type Change = {
  key: string
  group: Group
  label: string
  kind: Kind
  before?: unknown
  after?: unknown
}

type ParseError = "invalidSyntax" | "invalidDocument"
export type Comparison =
  | { changes: Change[] }
  | { errors: { baseline?: ParseError; candidate?: ParseError } }

const methods = new Set([
  "get",
  "head",
  "post",
  "put",
  "delete",
  "connect",
  "options",
  "trace",
  "patch",
  "query",
])
const combinedSections = new Set(["paths", "webhooks", "components"])

function mapping(value: unknown): Mapping | undefined {
  return value !== null && typeof value === "object" && !Array.isArray(value)
    ? (value as Mapping)
    : undefined
}

function parse(source: string): { value: Mapping } | { error: ParseError } {
  let root: Mapping | undefined
  try {
    root = mapping(readYaml(source))
  } catch {
    return { error: "invalidSyntax" }
  }
  const info = mapping(root?.info)
  if (
    !root ||
    typeof root.openapi !== "string" ||
    !/^3\.\d+\.\d+(?:[-+].*)?$/.test(root.openapi) ||
    typeof info?.title !== "string" ||
    typeof info.version !== "string"
  ) {
    return { error: "invalidDocument" }
  }
  return { value: root }
}

/** Project entries at operation, path item, component, or top-level granularity. */
function collect(root: Mapping) {
  const entries = new Map<string, Entry>()
  function add(
    group: Group,
    path: string[],
    label: string,
    value: unknown,
    onlyWhenPaired?: boolean
  ) {
    entries.set(JSON.stringify([group, ...path]), {
      group,
      label,
      value,
      onlyWhenPaired,
    })
  }

  for (const [section, group] of [
    ["paths", "endpoints"],
    ["webhooks", "webhooks"],
  ] as const) {
    const paths = mapping(root[section])
    if (!paths) continue
    for (const [name, value] of Object.entries(paths)) {
      const path = mapping(value)
      if (!path || (section === "paths" && name.startsWith("x-"))) {
        add(group, [name], name, value)
        continue
      }

      const properties: [string, unknown][] = []
      let hasOperation = false
      for (const [key, item] of Object.entries(path)) {
        const additional =
          key === "additionalOperations" ? mapping(item) : undefined
        if (additional && Object.keys(additional).length > 0) {
          for (const [method, operation] of Object.entries(additional)) {
            add(group, [name, key, method], `${method} ${name}`, operation)
          }
          hasOperation = true
        } else if (methods.has(key)) {
          add(group, [name, key], `${key.toUpperCase()} ${name}`, item)
          hasOperation = true
        } else {
          properties.push([key, item])
        }
      }
      add(
        group,
        [name],
        name,
        Object.fromEntries(properties),
        hasOperation && properties.length === 0
      )
    }
  }

  for (const [category, value] of Object.entries(
    mapping(root.components) ?? {}
  )) {
    const items = mapping(value)
    if (!items || category.startsWith("x-")) {
      add("components", [category], category, value)
    } else {
      const children = Object.entries(items)
      add("components", [category], category, {}, children.length > 0)
      for (const [name, item] of children) {
        add("components", [category, name], `${category}/${name}`, item)
      }
    }
  }

  for (const [name, value] of Object.entries(root)) {
    const section = combinedSections.has(name) ? mapping(value) : undefined
    if (section) {
      add("document", [name], name, {}, Object.keys(section).length > 0)
    } else {
      add("document", [name], name, value)
    }
  }
  return entries
}

function sameValue(
  left: unknown,
  right: unknown,
  visited: WeakMap<object, WeakSet<object>>
): boolean {
  if (Object.is(left, right)) return true
  if (
    left === null ||
    right === null ||
    typeof left !== "object" ||
    typeof right !== "object" ||
    Array.isArray(left) !== Array.isArray(right)
  )
    return false

  const matches = visited.get(left) ?? new WeakSet<object>()
  if (matches.has(right)) return true
  matches.add(right)
  visited.set(left, matches)

  if (Array.isArray(left) && Array.isArray(right)) {
    return (
      left.length === right.length &&
      left.every((value, index) => sameValue(value, right[index], visited))
    )
  }

  const newEntries = right as Mapping
  const oldEntries = Object.entries(left)
  return (
    oldEntries.length === Object.keys(newEntries).length &&
    oldEntries.every(
      ([key, value]) =>
        Object.hasOwn(newEntries, key) &&
        sameValue(value, newEntries[key], visited)
    )
  )
}

export function compareSpecifications(
  baseline: string,
  candidate: string
): Comparison {
  const oldDocument = parse(baseline)
  const newDocument = parse(candidate)
  if ("error" in oldDocument || "error" in newDocument) {
    return {
      errors: {
        baseline: "error" in oldDocument ? oldDocument.error : undefined,
        candidate: "error" in newDocument ? newDocument.error : undefined,
      },
    }
  }

  const oldEntries = collect(oldDocument.value)
  const newEntries = collect(newDocument.value)
  const changes: Change[] = []
  for (const [key, entry] of oldEntries) {
    const other = newEntries.get(key)
    if (!other) {
      if (entry.onlyWhenPaired) continue
      changes.push({
        key,
        group: entry.group,
        label: entry.label,
        kind: "removed",
        before: entry.value,
      })
    } else if (!sameValue(entry.value, other.value, new WeakMap())) {
      changes.push({
        key,
        group: entry.group,
        label: entry.label,
        kind: "modified",
        before: entry.value,
        after: other.value,
      })
    }
  }
  for (const [key, entry] of newEntries) {
    if (!oldEntries.has(key) && !entry.onlyWhenPaired) {
      changes.push({
        key,
        group: entry.group,
        label: entry.label,
        kind: "added",
        after: entry.value,
      })
    }
  }
  return { changes }
}
