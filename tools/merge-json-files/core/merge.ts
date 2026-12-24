import { parse, stringify, LosslessNumber } from "lossless-json"
export type Request = { files: File[]; collect: boolean }
export function fits(files: File[]) {
  return (
    files.length <= 100 &&
    files.reduce((sum, file) => sum + file.size, 0) <= 2 * 1024 ** 2
  )
}

type ObjectValue = { [key: string]: Value }
type Value = null | string | boolean | LosslessNumber | Value[] | ObjectValue
function object(value: Value): value is ObjectValue {
  return (
    value !== null &&
    typeof value === "object" &&
    !Array.isArray(value) &&
    !(value instanceof LosslessNumber)
  )
}
function checkDepth(value: Value, depth = 0) {
  if (depth > 80) throw Error("Too deep")
  if (Array.isArray(value) || object(value)) {
    for (const child of Array.isArray(value) ? value : Object.values(value))
      checkDepth(child, depth + 1)
  }
}

export async function merge({ files, collect }: Request) {
  const invalid: number[] = []
  const docs: Value[] = []
  const decoder = new TextDecoder("utf-8", { fatal: true })
  for (const [i, file] of files.entries()) {
    const bytes = await file.arrayBuffer()
    try {
      const value = parse(decoder.decode(bytes)) as Value
      checkDepth(value)
      docs.push(value)
    } catch {
      invalid.push(i)
    }
  }
  if (invalid.length || files.length < 2) return { invalid }
  let overwrites = 0
  function combine(a: Value, b: Value): Value {
    if (Array.isArray(a) && Array.isArray(b)) {
      for (const item of b) a.push(item)
      return a
    }
    if (object(a) && object(b)) {
      for (const [key, value] of Object.entries(b)) {
        const next = Object.hasOwn(a, key) ? combine(a[key]!, value) : value
        // Treat __proto__ and inherited names like any other input key.
        Object.defineProperty(a, key, {
          value: next,
          writable: true,
          configurable: true,
          enumerable: true,
        })
      }
      return a
    }
    overwrites++
    return b
  }
  if (!collect && !docs.every(Array.isArray) && !docs.every(object))
    return { invalid, mixed: true }
  const result = collect ? docs : docs.reduce(combine)
  // Avoid multiplying large inputs by their indentation depth.
  const pretty = files.reduce((total, file) => total + file.size, 0) <= 65536
  const text = stringify(result, undefined, pretty ? 2 : 0)!
  return { invalid, text, overwrites }
}
export type Reply = Awaited<ReturnType<typeof merge>> | "failed"
