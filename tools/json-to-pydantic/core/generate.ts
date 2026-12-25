import { visit } from "jsonc-parser"

export const maxBytes = 1024 * 1024
type Failure = "empty" | "invalid" | "limit" | "badName" | "root"
type Result = { error: Failure } | { code: string; unknown: boolean }
type Shape =
  | "int"
  | "float"
  | "str"
  | "bool"
  | null
  | Shape[]
  | Map<string, Shape>

// Keep only types and keys. Reading numeric tokens avoids inferring int from a rounded decimal.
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
          if (!Number.isFinite(v)) invalid()
          add(
            /[.eE]/.test(text.slice(offset, offset + length)) ? "float" : "int"
          )
        } else if (typeof v === "string") {
          if (/\p{Cs}/u.test(v)) invalid()
          add("str")
        } else add(v === null ? null : "bool")
      },
      onError: invalid,
    },
    { disallowComments: true }
  )
  return root[0]
}

const reserved = new Set(
  "None True False BaseModel RootModel Field Any".split(" ")
)
const keywords = new Set(
  (
    "and as assert async await break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield " +
    "bool dict float int list str mro register construct copy from_orm json parse_file parse_obj parse_raw schema schema_json update_forward_refs validate"
  ).split(" ")
)
function fieldName(key: string) {
  const name = key
    .replace(/([A-Z]+)([A-Z][a-z])/g, "$1_$2")
    .replace(/([a-z0-9])([A-Z])/g, "$1_$2")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_|_$/g, "")
  if (!name) return "field"
  if (/^\d|^model_/.test(name)) return "field_" + name
  return keywords.has(name) ? name + "_" : name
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
    /[\u007f-\uffff]/gu,
    (c) => "\\u" + c.charCodeAt(0).toString(16).padStart(4, "0")
  )
}
export function generate(text: string, name: string): Result {
  if (
    text.length > maxBytes ||
    new TextEncoder().encode(text).length > maxBytes
  )
    return { error: "limit" }
  if (!text.trim()) return { error: "empty" }
  if (!/^[A-Z][a-zA-Z0-9_]{0,63}$/.test(name) || reserved.has(name))
    return { error: "badName" }
  const models = new Map<string, number>(
    [...reserved, name].map((key) => [key, 2])
  )
  const definitions: string[] = []
  const imports = new Set<string>()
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
      type = "list[" + infer(known.flat(), hint + "Item") + "]"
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
      const used = new Map<string, number>()
      const lines = []
      for (const [key, items] of grouped) {
        const field = unique(fieldName(key), used)
        const nested = field
          .split("_")
          .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
          .join("")
        const absent = items.length < known.length
        const annotation = infer(items, nested, absent)
        let suffix = absent ? " = None" : ""
        if (field !== key) {
          imports.add("Field")
          suffix =
            " = Field(" +
            (absent ? "default=None, " : "") +
            "alias=" +
            quote(key) +
            ")"
        }
        lines.push("    " + field + ": " + annotation + suffix)
      }
      imports.add("BaseModel")
      definitions.push(
        "class " + model + "(BaseModel):\n" + (lines.join("\n") || "    pass")
      )
      type = model
    } else if (
      typeof known[0] === "string" &&
      known.every((v) => v === known[0])
    )
      type = known[0]
    else if (known.length && known.every((v) => v === "float" || v === "int"))
      type = "int | float"
    else {
      unknown = true
      return "Any"
    }
    return type + (missing || known.length < values.length ? " | None" : "")
  }
  try {
    const data = parse(text)
    if (Array.isArray(data)) {
      imports.add("RootModel")
      definitions.push(
        "class " + name + "(RootModel[" + infer([data], name) + "]):\n    pass"
      )
    } else if (data instanceof Map) infer([data], name, false, true)
    else return { error: "root" }
    const header =
      (unknown ? "from typing import Any\n\n" : "") +
      "from pydantic import " +
      [...imports].sort().join(", ")
    const code = [header, ...definitions].join("\n\n\n") + "\n"
    if (code.length > 200000) return { error: "limit" }
    return { code, unknown }
  } catch (error) {
    return { error: error instanceof RangeError ? "limit" : "invalid" }
  }
}
