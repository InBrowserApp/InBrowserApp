import {
  readSample as read,
  pascal,
  createFieldGrouper,
  unique,
  type Shape,
  type Result,
} from "@workspace/json-model"
export { maxBytes } from "@workspace/json-model"

type Numeric = "Long" | "wide" | "Double" | "JsonElement"
type Value = Shape<Numeric>
function numberType(token: string): Numeric {
  if (/[.eE]/.test(token)) {
    const n = Number(token)
    return Number.isFinite(n) &&
      (n !== 0 || !/[1-9]/.test(token.split(/[eE]/)[0]!))
      ? "Double"
      : "JsonElement"
  }
  if (token.length > 20) return "JsonElement"
  if (Number.isSafeInteger(Number(token))) return "Long"
  const n = BigInt(token)
  return BigInt.asIntN(64, n) === n ? "wide" : "JsonElement"
}

export function readSample(text: string) {
  return read(text, numberType)
}

const keywords = new Set(
  "as break class continue do else false for fun if in interface is null object package return super this throw true try typealias typeof val var when while".split(
    " "
  )
)
const reserved = new Set([
  "String",
  "Boolean",
  "Long",
  "Double",
  "List",
  "JsonElement",
  "Serializable",
  "SerialName",
  "Json",
])

// Kotlin string templates and JSON form feed escapes need Kotlin-specific quoting.
function serialName(key: string) {
  return key.replace(
    /[^ -~]|["$\\]/g,
    (c) => "\\u" + c.charCodeAt(0).toString(16).padStart(4, "0")
  )
}

export function generate(
  sample: ReturnType<typeof readSample>,
  name: string
): Result {
  if ("error" in sample) return sample
  if (!/^[A-Z][A-Za-z0-9_]{0,63}$/.test(name) || reserved.has(name))
    return { error: "badName" }
  const models = new Map([...reserved, name].map((k) => [k, 2]))
  const definitions: string[] = []
  const group = createFieldGrouper()
  const imports = new Set<string>()

  function infer(values: Value[], hint: string, root = false): string {
    const known = values.filter((v) => v !== null)
    let type: string
    if (known.length && known.every(Array.isArray)) {
      type = "List<" + infer(known.flat(), hint + "Item") + ">"
    } else if (
      known.length &&
      known.every((v) => v instanceof Map) &&
      known.some((v) => v.size)
    ) {
      type = model(known, root ? name : unique(hint.slice(0, 100), models))
    } else if (known.length && known.every((v) => v === "string"))
      type = "String"
    else if (known.length && known.every((v) => v === "bool")) type = "Boolean"
    else if (known.length && known.every((v) => v === "Long" || v === "wide"))
      type = "Long"
    else if (known.length && known.every((v) => v === "Long" || v === "Double"))
      type = "Double"
    else {
      imports.add("json.JsonElement")
      type = "JsonElement"
    }
    return type + (known.length < values.length ? "?" : "")
  }

  function model(records: Map<string, Value>[], type: string) {
    // Leave space for 2-slot JVM parameters, default masks and the serializer.
    const fields = group(records)
    if (fields.size > 100 || models.size - reserved.size > 200)
      throw new RangeError()
    imports.add("Serializable")
    const used = new Map<string, number>()
    const lines = []
    for (const [key, items] of fields) {
      const base = pascal(key)
      const camel = base[0]!.toLowerCase() + base.slice(1)
      const field = unique(keywords.has(camel) ? camel + "_" : camel, used)
      if (field !== key) {
        imports.add("SerialName")
        lines.push('    @SerialName("' + serialName(key) + '")')
      }
      const missing = items.length < records.length
      if (missing) items.push(null)
      lines.push(
        "    val " +
          field +
          ": " +
          infer(items, base) +
          (missing ? " = null" : "") +
          ","
      )
    }
    definitions.unshift(
      "@Serializable\ndata class " + type + "(\n" + lines.join("\n") + "\n)"
    )
    return type
  }

  try {
    const root = infer([sample.data], name, true)
    if (root !== name) definitions.unshift("typealias " + name + " = " + root)
    const header = Array.from(imports)
      .sort()
      .map((s) => "import kotlinx.serialization." + s)
    const code =
      (header.length ? header.join("\n") + "\n\n" : "") +
      definitions.join("\n\n") +
      "\n"
    if (code.length > 200000) return { error: "limit" }
    return { code, unknown: imports.has("json.JsonElement") }
  } catch {
    return { error: "limit" }
  }
}
