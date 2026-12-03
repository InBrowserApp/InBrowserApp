type Json = null | boolean | number | string | Json[] | JsonObject
type JsonObject = { [key: string]: Json }
type Schema = boolean | JsonObject

type ValueChange = {
  kind: "value"
  key: "schema" | "reference" | "type" | "enum"
  pointer: string
  before?: Json
  after?: Json
}

type SetChange = {
  kind: "set"
  key: "properties" | "required" | "enum"
  pointer: string
  added: Json[]
  removed: Json[]
}

export type Change = ValueChange | SetChange

type ParseResult =
  | { schema: Schema }
  | { error: "invalidJson" | "invalidSchema" }

function object(value: unknown): value is JsonObject {
  return typeof value === "object" && value !== null && !Array.isArray(value)
}

function isSchema(value: unknown): value is Schema {
  return typeof value === "boolean" || object(value)
}

export function parseSchema(text: string): ParseResult {
  let data: unknown
  try {
    data = JSON.parse(text.replace(/^\uFEFF/, ""))
  } catch {
    return { error: "invalidJson" }
  }
  return isSchema(data) ? { schema: data } : { error: "invalidSchema" }
}

function keyOf(value: Json): string {
  if (Array.isArray(value)) return `[${value.map(keyOf).join(",")}]`
  if (object(value)) {
    const entries = Object.keys(value)
      .sort()
      .map((key) => `${JSON.stringify(key)}:${keyOf(value[key]!)}`)
    return `{${entries.join(",")}}`
  }
  return JSON.stringify(value)
}

function values(value: Json | undefined): Json[] {
  return Array.isArray(value) ? value : []
}

function types(value: Json | undefined): Json[] {
  return typeof value === "string" ? [value] : values(value)
}

function difference(before: Json[], after: Json[]) {
  const earlier = new Map(before.map((item) => [keyOf(item), item]))
  const later = new Map(after.map((item) => [keyOf(item), item]))
  return {
    added: Array.from(later)
      .filter(([key]) => !earlier.has(key))
      .map(([, item]) => item),
    removed: Array.from(earlier)
      .filter(([key]) => !later.has(key))
      .map(([, item]) => item),
  }
}

function pointerFor(parent: string, segment: string) {
  return `${parent}/${segment.replaceAll("~", "~0").replaceAll("/", "~1")}`
}

export function diffSchemas(earlier: Schema, later: Schema): Change[] {
  const changes: Change[] = []
  const pairs = [{ before: earlier, after: later, pointer: "" }]
  for (const { before, after, pointer } of pairs) {
    if (typeof before === "boolean" || typeof after === "boolean") {
      if (before !== after)
        changes.push({ kind: "value", key: "schema", pointer, before, after })
      continue
    }

    const beforeNames = object(before.properties)
      ? Object.keys(before.properties)
      : []
    const afterNames = object(after.properties)
      ? Object.keys(after.properties)
      : []
    const sets = [
      ["properties", beforeNames, afterNames],
      ["required", values(before.required), values(after.required)],
      ["enum", values(before.enum), values(after.enum)],
    ] as const
    for (const [key, oldValues, newValues] of sets) {
      const path = pointerFor(pointer, key)
      if (
        key === "enum" &&
        Array.isArray(before.enum) !== Array.isArray(after.enum)
      ) {
        changes.push({
          kind: "value",
          key,
          pointer: path,
          before: before.enum,
          after: after.enum,
        })
        continue
      }
      const delta = difference(oldValues, newValues)
      if (delta.added.length || delta.removed.length)
        changes.push({ kind: "set", key, pointer: path, ...delta })
    }

    const changedTypes = difference(types(before.type), types(after.type))
    if (changedTypes.added.length || changedTypes.removed.length) {
      changes.push({
        kind: "value",
        key: "type",
        pointer: pointerFor(pointer, "type"),
        before: before.type,
        after: after.type,
      })
    }
    if (before.$ref !== after.$ref) {
      changes.push({
        kind: "value",
        key: "reference",
        pointer: pointerFor(pointer, "$ref"),
        before: before.$ref,
        after: after.$ref,
      })
    }

    for (const key of [
      "properties",
      "$defs",
      "definitions",
      "items",
      "prefixItems",
    ] as const) {
      const left = before[key]
      const right = after[key]
      const path = pointerFor(pointer, key)
      if (key === "items" && isSchema(left) && isSchema(right)) {
        pairs.push({ before: left, after: right, pointer: path })
        continue
      }
      if (key === "items" || key === "prefixItems") {
        if (Array.isArray(left) && Array.isArray(right)) {
          for (const [index, oldItem] of left.entries()) {
            const newItem = right[index]
            if (isSchema(oldItem) && isSchema(newItem))
              pairs.push({
                before: oldItem,
                after: newItem,
                pointer: pointerFor(path, String(index)),
              })
          }
        }
        continue
      }
      if (object(left) && object(right)) {
        for (const [name, oldChild] of Object.entries(left)) {
          const newChild = right[name]
          if (
            Object.hasOwn(right, name) &&
            isSchema(oldChild) &&
            isSchema(newChild)
          ) {
            pairs.push({
              before: oldChild,
              after: newChild,
              pointer: pointerFor(path, name),
            })
          }
        }
      }
    }
  }
  return changes
}
