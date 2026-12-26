import {
  readSample as read,
  pascal,
  createFieldGrouper,
  unique,
  type Shape,
  type Result,
} from "@workspace/json-model"
export { maxBytes } from "@workspace/json-model"
type Numeric = "Int64" | "wide" | "UInt64" | "Double"
type Value = Shape<Numeric>
function numberType(token: string): Numeric {
  if (/[.eE]/.test(token)) {
    const n = Number(token)
    if (
      !Number.isFinite(n) ||
      (n === 0 && /[1-9]/.test(token.split(/[eE]/)[0]!))
    )
      throw new SyntaxError()
    return "Double"
  }
  if (token.length > 20) throw new SyntaxError()
  if (Number.isSafeInteger(Number(token))) return "Int64"
  const n = BigInt(token)
  if (BigInt.asIntN(64, n) === n) return "wide"
  if (BigInt.asUintN(64, n) === n) return "UInt64"
  throw new SyntaxError()
}
export function readSample(text: string) {
  return read(text, numberType)
}

const reserved = new Set(
  "Swift Any Self Type Protocol Codable Encodable Decodable CodingKey CodingKeys String Int Int64 UInt64 Double Bool Array Dictionary Optional JSONValue Encoder Decoder Data JSONDecoder JSONEncoder Foundation Error Never Void".split(
    " "
  )
)
const keywords = new Set(
  "associatedtype class deinit enum extension fileprivate func import init inout internal let open operator private precedencegroup protocol public rethrows static struct subscript typealias var break case catch continue default defer do else fallthrough for guard if in repeat return throw switch where while as any false is nil self super throws true try await actor async some macro package borrowing consuming isolated nonisolated sending".split(
    " "
  )
)

// Escape Unicode scalars, including backslashes that could introduce interpolation.
function rawKey(key: string) {
  return (
    '"' +
    key.replace(
      /[^ -~]|["\\]/gu,
      (c) => "\\u{" + c.codePointAt(0)!.toString(16) + "}"
    ) +
    '"'
  )
}

// Swift compares String keys by canonical equivalence, including in dictionaries.
function checkKeys(fields: Map<string, unknown>) {
  if (
    new Set(Array.from(fields.keys(), (key) => key.normalize())).size !==
    fields.size
  )
    throw new SyntaxError()
}

function checkFallback(value: Value) {
  if (value instanceof Map) checkKeys(value)
  if (value instanceof Map || Array.isArray(value)) value.forEach(checkFallback)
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
    let type = "JSONValue"
    if (known.length) {
      if (known.every(Array.isArray))
        type = "[" + infer(known.flat(), hint + "Item") + "]"
      else if (
        known.every((v) => v instanceof Map) &&
        known.some((v) => v.size)
      )
        type = model(known, root ? name : unique(hint.slice(0, 100), models))
      else if (known.every((v) => v === "string")) type = "String"
      else if (known.every((v) => v === "bool")) type = "Bool"
      else if (known.every((v) => v === "Int64" || v === "wide")) type = "Int64"
      else if (known.every((v) => v === "UInt64")) type = "UInt64"
      else if (known.every((v) => v === "Int64" || v === "Double"))
        type = "Double"
    }
    if (type === "JSONValue") {
      known.forEach(checkFallback)
      unknown = true
    }
    return type + (known.length < values.length ? "?" : "")
  }
  function model(records: Map<string, Value>[], type: string) {
    const fields = group(records)
    if (models.size - reserved.size > 200) throw new RangeError()
    checkKeys(fields)
    const used = new Map<string, number>()
    const lines: string[] = []
    const keys: string[] = []
    let mapped = false
    for (const [key, items] of fields) {
      const base = pascal(key)
      const camel = base[0]!.toLowerCase() + base.slice(1)
      const field = unique(keywords.has(camel) ? camel + "_" : camel, used)
      if (items.length < records.length) items.push(null)
      lines.push("    let " + field + ": " + infer(items, base))
      if (field !== key) mapped = true
      keys.push(
        "        case " + field + (field === key ? "" : " = " + rawKey(key))
      )
    }
    if (mapped)
      lines.push(
        "",
        "    enum CodingKeys: String, CodingKey {",
        ...keys,
        "    }"
      )
    definitions.unshift(
      "struct " + type + ": Codable {\n" + lines.join("\n") + "\n}"
    )
    return type
  }
  try {
    const root = infer([sample.data], name, true)
    if (root !== name) definitions.unshift("typealias " + name + " = " + root)
    if (unknown) definitions.push(fallback)
    const code = definitions.join("\n\n") + "\n"
    return code.length > 200000 ? { error: "limit" } : { code, unknown }
  } catch (error) {
    return { error: error instanceof SyntaxError ? "invalid" : "limit" }
  }
}

const fallback = `enum JSONValue: Codable {
    case null
    case bool(Bool)
    case integer(Int64)
    case unsigned(UInt64)
    case number(Double)
    case string(String)
    case array([JSONValue])
    case object([String: JSONValue])

    init(from decoder: Decoder) throws {
        let c = try decoder.singleValueContainer()
        if c.decodeNil() { self = .null }
        else if let v = try? c.decode(Bool.self) { self = .bool(v) }
        else if let v = try? c.decode(Int64.self) { self = .integer(v) }
        else if let v = try? c.decode(UInt64.self) { self = .unsigned(v) }
        else if let v = try? c.decode(Double.self) { self = .number(v) }
        else if let v = try? c.decode(String.self) { self = .string(v) }
        else if let v = try? c.decode([JSONValue].self) { self = .array(v) }
        else { self = .object(try c.decode([String: JSONValue].self)) }
    }

    func encode(to encoder: Encoder) throws {
        var c = encoder.singleValueContainer()
        switch self {
        case .null: try c.encodeNil()
        case .bool(let v): try c.encode(v)
        case .integer(let v): try c.encode(v)
        case .unsigned(let v): try c.encode(v)
        case .number(let v): try c.encode(v)
        case .string(let v): try c.encode(v)
        case .array(let v): try c.encode(v)
        case .object(let v): try c.encode(v)
        }
    }
}`
