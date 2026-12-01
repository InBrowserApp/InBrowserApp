import { dump, intJsonTag, JSON_SCHEMA, load } from "js-yaml"

const schema = JSON_SCHEMA.withTags({
  ...intJsonTag,
  resolve(source, explicit, tag) {
    const value = intJsonTag.resolve(source, explicit, tag)
    if (typeof value !== "number" || Number.isSafeInteger(value)) return value

    const integer = BigInt(source.replace(/^[+-]/, ""))
    return source.startsWith("-") ? -integer : integer
  },
  identify(value) {
    return typeof value === "bigint" || intJsonTag.identify(value)
  },
})

export function readYaml(source: string): unknown {
  return load(source, { schema })
}

export function displayYaml(value: unknown) {
  return dump(value, { schema, sortKeys: true }).trimEnd()
}
