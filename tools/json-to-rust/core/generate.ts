import {
  readSample as read,
  pascal,
  snakeCase,
  createFieldGrouper,
  unique,
  type Shape,
  type Result,
} from "@workspace/json-model"
export { maxBytes } from "@workspace/json-model"

type Numeric =
  | "positive"
  | "negative"
  | "wide"
  | "i64"
  | "u64"
  | "f64"
  | "unknown"
type Value = Shape<Numeric>

function numberType(token: string): Numeric {
  // serde_json reads negative zero as a float, even when written without a decimal.
  if (token === "-0" || /[.eE]/.test(token)) {
    const value = Number(token)
    // serde_json can overflow at the boundary even when JS rounds down to MAX_VALUE.
    return Math.abs(value) < Number.MAX_VALUE &&
      (value !== 0 || !/[1-9]/.test(token.split(/[eE]/)[0]!))
      ? "f64"
      : "unknown"
  }
  if (token.length > 20) return "unknown"
  if (Number.isSafeInteger(Number(token)))
    return token.startsWith("-") ? "negative" : "positive"
  const value = BigInt(token)
  if (value < -(1n << 63n) || value >= 1n << 64n) return "unknown"
  if (value < 0) return "i64"
  return value < 1n << 63n ? "wide" : "u64"
}

export function readSample(text: string) {
  let needsPrecision = false
  const sample = read(text, (token) => {
    const type = numberType(token)
    if (type === "unknown") needsPrecision = true
    return type
  })
  return "error" in sample ? sample : { ...sample, needsPrecision }
}

const keywords = new Set(
  "as break const continue crate else enum extern false fn for if impl in let loop match mod move mut pub ref return self static struct super trait true type unsafe use where while async await dyn abstract become box do final gen macro override priv try typeof unsized virtual yield".split(
    " "
  )
)
const reserved = new Set(["Self", "Vec", "String", "Option"])
function literal(key: string) {
  // Encode non-ASCII, quotes and controls as Rust Unicode scalar escapes.
  return key.replace(
    /[^ -~]|["\\]/gu,
    (c) => "\\u{" + c.codePointAt(0)!.toString(16) + "}"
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
  let unknown = false
  function infer(values: Value[], hint: string, root = false): string {
    const known = values.filter((v) => v !== null)
    let type = "serde_json::Value"
    if (known.length) {
      if (known.every(Array.isArray))
        type = "Vec<" + infer(known.flat(), hint + "Item") + ">"
      else if (
        known.every((v) => v instanceof Map) &&
        known.some((v) => v.size)
      )
        type = model(
          known,
          root ? name : unique(hint.slice(0, 100), models, "")
        )
      else if (known.every((v) => v === "string")) type = "String"
      else if (known.every((v) => v === "bool")) type = "bool"
      else if (
        known.every(
          (v) =>
            v === "positive" || v === "negative" || v === "wide" || v === "i64"
        )
      )
        type = "i64"
      else if (
        known.every((v) => v === "positive" || v === "wide" || v === "u64")
      )
        type = "u64"
      else if (
        known.every((v) => v === "positive" || v === "negative" || v === "f64")
      )
        type = "f64"
    }
    if (type === "serde_json::Value") unknown = true
    return known.length < values.length ? "Option<" + type + ">" : type
  }
  function model(records: Map<string, Value>[], type: string) {
    if (models.size - reserved.size > 200) throw new RangeError()
    const used = new Map<string, number>()
    const lines = []
    for (const [key, items] of group(records)) {
      const base = pascal(key)
      const snake = snakeCase(key)
      const field = unique(keywords.has(snake) ? snake + "_field" : snake, used)
      if (field !== key)
        lines.push('    #[serde(rename = "' + literal(key) + '")]')
      if (items.length < records.length) items.push(null)
      lines.push("    pub " + field + ": " + infer(items, base) + ",")
    }
    definitions.unshift(
      "#[derive(Debug, serde::Serialize, serde::Deserialize)]\npub struct " +
        type +
        " {\n" +
        lines.join("\n") +
        "\n}"
    )
    return type
  }
  try {
    const root = infer([sample.data], name, true)
    if (root !== name)
      definitions.unshift("pub type " + name + " = " + root + ";")
    if (sample.needsPrecision)
      definitions.unshift(
        "// cargo add serde_json --features arbitrary_precision"
      )
    const code = definitions.join("\n\n") + "\n"
    if (code.length > 200000) return { error: "limit" }
    return { code, unknown }
  } catch {
    return { error: "limit" }
  }
}
