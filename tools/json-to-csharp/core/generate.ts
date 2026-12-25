import { visit } from "jsonc-parser"

export const maxBytes = 1024 * 1024
type Failure = "empty" | "invalid" | "limit" | "badName" | "root"
type Result = { error: Failure } | { code: string; unknown: boolean }
type Shape =
  | "long"
  | "decimal"
  | "JsonElement"
  | "string"
  | "bool"
  | null
  | Shape[]
  | Map<string, Shape>

// Keep only types and keys. Reading numeric tokens avoids inferring long from a rounded decimal.
function parse(text: string) {
  const root: Shape[] = []
  const stack: (Map<string, Shape> | Shape[])[] = [root]
  let key = ""
  function add(value: Shape) {
    const parent = stack.at(-1)!
    if (Array.isArray(parent)) parent.push(value)
    else parent.set(key, value)
  }
  function enter(value: Shape[] | Map<string, Shape>) {
    if (stack.length > 32) throw new RangeError()
    add(value)
    stack.push(value)
  }
  function exit() {
    stack.pop()
  }
  function invalid(): never {
    throw new SyntaxError()
  }
  visit(
    text,
    {
      onObjectBegin: () => enter(new Map()),
      onArrayBegin: () => enter([]),
      onObjectEnd: exit,
      onArrayEnd: exit,
      onObjectProperty(name) {
        if (name.length > 256) throw new RangeError()
        if (
          (stack.at(-1) as Map<string, Shape>).has(name) ||
          /\p{Cs}/u.test(name)
        )
          invalid()
        key = name
      },
      onLiteralValue(v, offset, length) {
        if (typeof v === "number") {
          add(numberType(text.slice(offset, offset + length)))
        } else if (typeof v === "string") {
          if (/\p{Cs}/u.test(v)) invalid()
          add("string")
        } else add(v === null ? null : "bool")
      },
      onError: invalid,
    },
    { disallowComments: true }
  )
  return root[0]
}

// Conservatively stay within decimal's 28 guaranteed digits and scale.
function numberType(token: string) {
  if (token.length > 64) return "JsonElement"
  if (!/[.eE]/.test(token)) {
    const n = BigInt(token)
    if (BigInt.asIntN(64, n) === n) return "long"
  }
  const [mantissa, exponent = "0"] = token.replace(/^-/, "").split(/[Ee]/)
  const [whole, fraction = ""] = mantissa!.split(".")
  const digits = (whole + fraction).replace(/^0+/, "").length
  const scale = fraction.length - Number(exponent)
  return scale <= 28 && digits + Math.max(0, -scale) <= 28
    ? "decimal"
    : "JsonElement"
}
const reserved = new Set([
  "System",
  "List",
  "JsonElement",
  "JsonPropertyName",
  "JsonPropertyNameAttribute",
  "Program",
])
const inherited = [
  "GetType",
  "GetHashCode",
  "Equals",
  "ToString",
  "ReferenceEquals",
  "MemberwiseClone",
  "Finalize",
]
function pascal(key: string) {
  const words = key
    .replace(/([A-Z]+)([A-Z][a-z])/g, "$1 $2")
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .match(/[a-zA-Z0-9]+/g)
  const name =
    words
      ?.map((w) => w[0]!.toUpperCase() + w.slice(1).toLowerCase())
      .join("") ?? "Field"
  return /^\d/.test(name) ? "Field" + name : name
}
function unique(base: string, used: Map<string, number>) {
  let name = base
  let next = used.get(base) ?? 2
  while (used.has(name)) name = base + "_" + next++
  used.set(name, 2)
  used.set(base, next)
  return name
}
function quote(key: string) {
  return JSON.stringify(key).replace(
    /[\u007f-\uffff]/g,
    (c) => "\\u" + c.charCodeAt(0).toString(16).padStart(4, "0")
  )
}
type Sample = { error: Failure } | { data: Shape[] | Map<string, Shape> }
export function readSample(text: string): Sample {
  if (
    text.length > maxBytes ||
    new TextEncoder().encode(text).length > maxBytes
  )
    return { error: "limit" }
  if (!text.trim()) return { error: "empty" }
  try {
    const data = parse(text)
    if (Array.isArray(data) || data instanceof Map) return { data }
    return { error: "root" }
  } catch (error) {
    return { error: error instanceof RangeError ? "limit" : "invalid" }
  }
}
export function generate(sample: Sample, name: string): Result {
  if ("error" in sample) return sample
  if (!/^[A-Z][a-zA-Z0-9_]{0,63}$/.test(name) || reserved.has(name))
    return { error: "badName" }
  const models = new Map([...reserved, name].map((k) => [k, 2]))
  const definitions: string[] = []
  let fields = 0,
    unknown = false
  function infer(
    values: Shape[],
    hint: string,
    missing = false,
    root = false
  ): string {
    const known = values.filter((v) => v !== null)
    let type: string
    if (known.length && known.every(Array.isArray)) {
      type = "List<" + infer(known.flat(), hint + "Item") + ">"
    } else if (known.length && known.every((v) => v instanceof Map)) {
      const model = root ? name : unique(hint, models)
      if (models.size - reserved.size > 200) throw new RangeError()
      const grouped = new Map<string, Shape[]>()
      for (const record of known)
        for (const [key, v] of record) {
          const items = grouped.get(key)
          if (items) items.push(v)
          else {
            if (++fields > 2000) throw new RangeError()
            grouped.set(key, [v])
          }
        }
      const used = new Map([model, ...inherited].map((k) => [k, 2]))
      const lines = []
      for (const [key, items] of grouped) {
        const field = unique(pascal(key), used)
        const property = infer(
          items,
          field + "Model",
          items.length < known.length
        )
        const init =
          property === "string" ||
          (property.startsWith("List<") && !property.endsWith("?")) ||
          (models.has(property) && !reserved.has(property))
            ? " = null!;"
            : ""
        lines.push(
          "    [JsonPropertyName(" +
            quote(key) +
            ")]\n    public " +
            property +
            " " +
            field +
            " { get; set; }" +
            init
        )
      }
      definitions.push(
        "public sealed class " + model + "\n{\n" + lines.join("\n\n") + "\n}"
      )
      type = model
    } else if (
      typeof known[0] === "string" &&
      known.every((v) => v === known[0])
    )
      type = known[0]
    else if (
      known.length &&
      known.every((v) => v === "decimal" || v === "long")
    )
      type = "decimal"
    else type = "JsonElement"
    if (type === "JsonElement") unknown = true
    return type + (missing || known.length < values.length ? "?" : "")
  }
  try {
    const { data } = sample
    if (Array.isArray(data))
      definitions.push(
        "public sealed class " + name + " : " + infer([data], name) + " { }"
      )
    else infer([data], name, false, true)
    const header =
      "#nullable enable\nusing System.Collections.Generic;\nusing System.Text.Json;\nusing System.Text.Json.Serialization;"
    const code = [header, ...definitions].join("\n\n") + "\n"
    if (code.length > 200000) return { error: "limit" }
    return { code, unknown }
  } catch {
    return { error: "limit" }
  }
}
