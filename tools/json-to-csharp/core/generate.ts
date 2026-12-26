import {
  readSample as read,
  pascal,
  unique,
  quote,
  type Shape as Value,
  type Result,
} from "@workspace/json-model"
export { maxBytes } from "@workspace/json-model"

type Numeric = "long" | "decimal" | "JsonElement"
type Shape = Value<Numeric>
export function readSample(text: string) {
  return read(text, numberType)
}
type Sample = ReturnType<typeof readSample>
// Conservatively stay within decimal's 28 guaranteed digits and scale.
function numberType(token: string): Numeric {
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
