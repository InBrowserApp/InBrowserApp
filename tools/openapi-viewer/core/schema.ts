import { object, text } from "./document"

const schemaKeywords = [
  "items",
  "additionalItems",
  "additionalProperties",
  "contains",
  "not",
  "if",
  "then",
  "else",
  "propertyNames",
  "unevaluatedItems",
  "unevaluatedProperties",
  "contentSchema",
]
const schemaMaps = [
  "properties",
  "patternProperties",
  "$defs",
  "definitions",
  "dependentSchemas",
]
const schemaArrays = ["allOf", "anyOf", "oneOf", "prefixItems"]

export function schemaReferences(value: unknown) {
  const pending = [value]
  const seen = new Set<unknown>()
  const references = new Set<string>()
  while (pending.length) {
    const node = pending.pop()
    if (!node || typeof node !== "object" || seen.has(node)) continue
    seen.add(node)
    const schema = object(node)
    const reference = text(schema.$ref)
    if (reference) references.add(reference)
    for (const key of schemaKeywords) pending.push(schema[key])
    for (const key of schemaMaps)
      pending.push(...Object.values(object(schema[key])))
    for (const key of schemaArrays) {
      const entries = schema[key]
      if (Array.isArray(entries)) pending.push(...entries)
    }
  }
  return [...references]
}
