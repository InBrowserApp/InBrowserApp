import {
  readSample as read,
  createFieldGrouper,
  pascal,
  unique,
  quote,
  type Shape,
  type Result,
} from "@workspace/json-model"
export { maxBytes } from "@workspace/json-model"

type Numeric = "int" | "num" | "unsafe"
type Value = Shape<Numeric>
type Codec = {
  type: string
  decode: (source: string) => string
  encode?: (field: string) => string
}

export function readSample(text: string) {
  return read<Numeric>(text, (token) => {
    const n = Number(token)
    if (
      !Number.isFinite(n) ||
      (n === 0 && /[1-9]/.test(token.split(/[eE]/)[0]!))
    )
      throw new SyntaxError()
    if (Math.abs(n) > Number.MAX_SAFE_INTEGER) return "unsafe"
    return /[.eE]/.test(token) ? "num" : "int"
  })
}

const reserved = new Set([
  "Object",
  "String",
  "Map",
  "List",
  "Never",
  "Null",
  "Function",
  "Record",
  "Enum",
  "Type",
])
const keywords = new Set(
  "abstract as assert async augment await base bool break case catch class const continue covariant default deferred do double dynamic else enum export extends extension external factory false final finally for get hide if implements import in int interface is late library mixin new null num of on operator part required rethrow return sealed set show static super switch sync this throw true try typedef var void when while with yield fromJson toJson toString noSuchMethod hashCode runtimeType".split(
    " "
  )
)
const mapType = "Map<String, dynamic>"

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

  function fallback(): Codec {
    unknown = true
    return { type: "Object?", decode: (source) => source }
  }

  function infer(values: Value[], hint: string, root = false): Codec {
    const known = values.filter((v) => v !== null)
    if (!known.length) return fallback()
    const nullable = known.length < values.length
    const suffix = nullable ? "?" : ""
    const guard = (s: string) => (nullable ? s + " == null ? null : " : "")
    if (known.every(Array.isArray)) {
      const item = infer(known.flat(), hint + "Item")
      const encodeItem = item.encode
      return {
        type: `List<${item.type}>${suffix}`,
        decode: (s) =>
          `(${s} as List<dynamic>${suffix})${suffix}.map((item) => ${item.decode("item")}).toList()`,
        encode: encodeItem
          ? (s) => `${s}${suffix}.map((item) => ${encodeItem("item")}).toList()`
          : undefined,
      }
    }
    if (known.every((v) => v instanceof Map)) {
      if (known.every((v) => !v.size))
        return {
          type: mapType + suffix,
          decode: (s) => s + " as " + mapType + suffix,
        }
      const type = root ? name : unique(hint.slice(0, 100), models, "")
      model(known, type)
      return {
        type: type + suffix,
        decode: (s) =>
          guard(s) + type + ".fromJson(" + s + " as " + mapType + ")",
        encode: (s) => s + suffix + ".toJson()",
      }
    }
    let type: string
    if (known.every((v) => v === "string")) type = "String" + suffix
    else if (known.every((v) => v === "bool")) type = "bool" + suffix
    else if (known.every((v) => v === "int")) type = "int" + suffix
    else if (known.every((v) => v === "int" || v === "num"))
      type = "num" + suffix
    else return fallback()
    return { type, decode: (s) => s + " as " + type }
  }

  function model(records: Map<string, Value>[], type: string) {
    const fields = group(records)
    if (fields.size > 100 || models.size - reserved.size > 200)
      throw new RangeError()
    const used = new Map<string, number>()
    const props = [],
      params = [],
      from = [],
      to = []
    for (const [key, items] of fields) {
      const base = pascal(key)
      const camel = base[0]!.toLowerCase() + base.slice(1)
      const field = unique(
        keywords.has(camel) ? camel + "Field" : camel,
        used,
        ""
      )
      const missing = items.length < records.length
      if (missing) items.push(null)
      const codec = infer(items, base)
      const wire = quote(key).replaceAll("$", "\\$")
      props.push("  final " + codec.type + " " + field + ";")
      params.push("    " + (missing ? "" : "required ") + "this." + field + ",")
      from.push(
        "    " + field + ": " + codec.decode("json[" + wire + "]") + ","
      )
      to.push("    " + wire + ": " + (codec.encode?.(field) ?? field) + ",")
    }
    definitions.unshift(`class ${type} {
${props.join("\n")}

  const ${type}({
${params.join("\n")}
  });

  factory ${type}.fromJson(${mapType} json) => ${type}(
${from.join("\n")}
  );

  ${mapType} toJson() => {
${to.join("\n")}
  };
}`)
  }
  try {
    const root = infer([sample.data], name, true)
    if (root.type !== name)
      definitions.unshift(`typedef ${name} = ${root.type};`)
    const code =
      [
        "import 'dart:convert';",
        ...definitions,
        `${name} decode${name}(String text) =>\n    ${root.decode("jsonDecode(text)")};`,
        `String encode${name}(${name} value) => jsonEncode(value);`,
      ].join("\n\n") + "\n"
    if (code.length > 200000) return { error: "limit" }
    return { code, unknown }
  } catch {
    return { error: "limit" }
  }
}
