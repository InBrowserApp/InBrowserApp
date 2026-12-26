import {
  readSample as read,
  pascal,
  createFieldGrouper,
  quote,
  unique,
  type Shape,
  type Result,
} from "@workspace/json-model"
export { maxBytes } from "@workspace/json-model"

type Numeric = "Long" | "BigInteger" | "BigDecimal"
type Value = Shape<Numeric>
function numberType(token: string): Numeric {
  // Jackson's default number length limit and BigDecimal's signed 32-bit scale.
  if (token.length > 1000) throw new RangeError()
  if (/[.eE]/.test(token)) {
    const [mantissa, exponent = "0"] = token.split(/[eE]/)
    const fraction = mantissa!.split(".")[1] ?? ""
    const power = Number(exponent)
    if (power > 2147483647 || fraction.length - power > 2147483647)
      throw new RangeError()
    return "BigDecimal"
  }
  if (token.length > 20) return "BigInteger"
  const n = BigInt(token)
  return BigInt.asIntN(64, n) === n ? "Long" : "BigInteger"
}
export function readSample(text: string) {
  // Jackson treats an empty @JsonProperty name as a request to infer the name.
  return read(text, numberType, false)
}
const keywords = new Set(
  "abstract assert boolean break byte case catch char class const continue default do double else enum extends false final finally float for goto if implements import instanceof int interface long native new null package private protected public return short static strictfp super switch synchronized this throw throws transient true try void volatile while".split(
    " "
  )
)
const imports = new Map([
  ["BigInteger", "java.math.BigInteger"],
  ["BigDecimal", "java.math.BigDecimal"],
  ["ArrayList", "java.util.ArrayList"],
  ["List", "java.util.List"],
  ["JsonProperty", "com.fasterxml.jackson.annotation.JsonProperty"],
  ["JsonNode", "com.fasterxml.jackson.databind.JsonNode"],
])
const reserved = new Set([
  "String",
  "Long",
  "Boolean",
  "Object",
  ...imports.keys(),
])

export function generate(
  sample: ReturnType<typeof readSample>,
  name: string
): Result {
  if ("error" in sample) return sample
  if (!/^[A-Z][a-zA-Z0-9_]{0,63}$/.test(name) || reserved.has(name))
    return { error: "badName" }
  const models = new Map([...reserved, name].map((k) => [k, 2]))
  const used = new Set<string>()
  function use(type: string) {
    used.add(type)
    return type
  }
  const definitions: string[] = []
  const group = createFieldGrouper()
  function infer(values: Value[], hint: string, topItem = false): string {
    const known = values.filter((v) => v !== null)
    if (known.length && known.every(Array.isArray))
      return (
        use("List") + "<" + infer(known.flat(), hint + "Item", topItem) + ">"
      )
    if (known.length && known.every((v) => v instanceof Map)) {
      if (models.size - reserved.size >= 200) throw new RangeError()
      const model = unique(hint.slice(0, 100), models)
      const body = members(known, "        ")
      definitions.push(
        "    public static class " + model + " {\n" + body + "\n    }"
      )
      return topItem ? name + "." + model : model
    }
    if (
      known.length &&
      known.every(
        (v) => v === "Long" || v === "BigInteger" || v === "BigDecimal"
      )
    ) {
      if (known.includes("BigDecimal")) return use("BigDecimal")
      return known.includes("BigInteger") ? use("BigInteger") : "Long"
    }
    if (known.length && known.every((v) => v === "string")) return "String"
    if (known.length && known.every((v) => v === "bool")) return "Boolean"
    return use("JsonNode")
  }
  function members(records: Map<string, Value>[], indent: string) {
    const grouped = group(records)
    const names = new Map<string, number>()
    const lines = []
    for (const [key, items] of grouped) {
      const base = pascal(key)
      const camel = base[0]!.toLowerCase() + base.slice(1)
      const field = unique(keywords.has(camel) ? camel + "_" : camel, names)
      const type = infer(items, base + "Model")
      lines.push(
        indent +
          "@" +
          use("JsonProperty") +
          "(" +
          quote(key) +
          ")\n" +
          indent +
          "public " +
          type +
          " " +
          field +
          ";"
      )
    }
    return lines.join("\n\n")
  }
  try {
    let head = "public class " + name
    const { data } = sample
    if (Array.isArray(data))
      head +=
        " extends " + use("ArrayList") + "<" + infer(data, "Item", true) + ">"
    else definitions.unshift(members([data], "    "))
    const header = Array.from(used, (t) => "import " + imports.get(t) + ";")
      .sort()
      .join("\n")
    const code =
      (header ? header + "\n\n" : "") +
      head +
      " {\n" +
      definitions.join("\n\n") +
      "\n}\n"
    if (code.length > 200000) return { error: "limit" }
    return { code, unknown: used.has("JsonNode") }
  } catch {
    return { error: "limit" }
  }
}
