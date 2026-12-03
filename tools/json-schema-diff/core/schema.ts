import { LosslessNumber, parse, splitNumber } from "lossless-json"

type Json =
  | null
  | boolean
  | number
  | string
  | LosslessNumber
  | Json[]
  | JsonObject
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
  return (
    typeof value === "object" &&
    value !== null &&
    !Array.isArray(value) &&
    !(value instanceof LosslessNumber)
  )
}

function isSchema(value: unknown): value is Schema {
  return typeof value === "boolean" || object(value)
}

export function parseSchema(text: string): ParseResult {
  let data: unknown
  try {
    data = parse(text.replace(/^\uFEFF/, ""))
  } catch {
    return { error: "invalidJson" }
  }
  return isSchema(data) ? { schema: data } : { error: "invalidSchema" }
}

export function formatValue(value: Json): string {
  return encodeJson(value, false)
}

function keyOf(value: Json): string {
  return encodeJson(value, true)
}

function encodeJson(value: Json, canonical: boolean): string {
  if (typeof value === "number" || value instanceof LosslessNumber) {
    const raw = value.toString()
    if (!canonical) return raw
    const { sign, digits, exponent } = splitNumber(raw)
    return Number.isSafeInteger(exponent) ? `${sign}${digits}e${exponent}` : raw
  }
  if (Array.isArray(value)) {
    return `[${value.map((item) => encodeJson(item, canonical)).join(",")}]`
  }
  if (object(value)) {
    const keys = Object.keys(value)
    if (canonical) keys.sort()
    const entries = keys.map(
      (key) => `${JSON.stringify(key)}:${encodeJson(value[key]!, canonical)}`
    )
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

function childSchemas(parent: JsonObject, pointer: string) {
  const children = new Map<string, { schema: Schema; property: boolean }>()
  for (const key of [
    "properties",
    "$defs",
    "definitions",
    "items",
    "prefixItems",
  ] as const) {
    const value = parent[key]
    const path = pointerFor(pointer, key)
    if (key === "items" && isSchema(value)) {
      children.set(path, { schema: value, property: false })
      continue
    }
    const entries =
      key === "items" || key === "prefixItems"
        ? values(value)
        : object(value)
          ? value
          : {}
    for (const [name, schema] of Object.entries(entries)) {
      if (isSchema(schema))
        children.set(pointerFor(path, name), {
          schema,
          property: key === "properties",
        })
    }
  }
  return children
}

type Pair = {
  before: Schema | undefined
  after: Schema | undefined
  pointer: string
  presence: boolean
}

export function diffSchemas(earlier: Schema, later: Schema): Change[] {
  const changes: Change[] = []
  const pairs: Pair[] = [
    { before: earlier, after: later, pointer: "", presence: false },
  ]
  for (const {
    before: oldSchema,
    after: newSchema,
    pointer,
    presence,
  } of pairs) {
    if (
      oldSchema !== newSchema &&
      (presence ||
        typeof oldSchema === "boolean" ||
        typeof newSchema === "boolean")
    ) {
      changes.push({
        kind: "value",
        key: "schema",
        pointer,
        before: oldSchema,
        after: newSchema,
      })
    }
    const before = object(oldSchema) ? oldSchema : {}
    const after = object(newSchema) ? newSchema : {}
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

    const oldChildren = childSchemas(before, pointer)
    const newChildren = childSchemas(after, pointer)
    for (const path of new Set([
      ...oldChildren.keys(),
      ...newChildren.keys(),
    ])) {
      const oldChild = oldChildren.get(path)
      const newChild = newChildren.get(path)
      const presence = !oldChild || !newChild
      if (presence && (oldChild?.property ?? newChild?.property)) continue
      pairs.push({
        before: oldChild?.schema,
        after: newChild?.schema,
        pointer: path,
        presence,
      })
    }
  }
  return changes
}
