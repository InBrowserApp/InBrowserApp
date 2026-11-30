const types = {
  int8: "i8",
  char: "i8",
  uint8: "u8",
  uchar: "u8",
  int16: "i16",
  short: "i16",
  uint16: "u16",
  ushort: "u16",
  int32: "i32",
  int: "i32",
  uint32: "u32",
  uint: "u32",
  float32: "f32",
  float: "f32",
  float64: "f64",
  double: "f64",
} as const

export type Scalar = (typeof types)[keyof typeof types]
type Property = { name: string; type: Scalar; countType?: Scalar }
export type Element = { name: string; count: number; properties: Property[] }
type Encoding = "ascii" | "binary_little_endian" | "binary_big_endian"

function scalar(name: string | undefined): Scalar {
  if (name && Object.hasOwn(types, name))
    return types[name as keyof typeof types]
  throw new Error("Unknown PLY scalar type")
}

function isEncoding(value: string | undefined): value is Encoding {
  return (
    value === "ascii" ||
    value === "binary_little_endian" ||
    value === "binary_big_endian"
  )
}

export function readPlyHeader(bytes: Uint8Array) {
  const decoder = new TextDecoder()
  const elements: Element[] = []
  let encoding: Encoding | undefined
  let position = 0
  let firstLineUsesBareCr = false

  function line() {
    const start = position
    while (
      position < bytes.length &&
      bytes[position] !== 10 &&
      bytes[position] !== 13
    )
      position++
    const end = position
    const text = decoder.decode(bytes.subarray(start, end)).trim()
    const cr = bytes[end] === 13
    if (start === 0) firstLineUsesBareCr = cr && bytes[end + 1] !== 10
    if (
      cr &&
      bytes[end + 1] === 10 &&
      !(firstLineUsesBareCr && text === "end_header")
    )
      position++
    if (position < bytes.length) position++
    return text
  }

  if (line() !== "ply") throw new Error("Missing PLY signature")
  while (position < bytes.length) {
    const [command, a, b, c, d] = line().split(/\s+/)
    if (command === "end_header" && encoding)
      return { encoding, elements, start: position }
    if (command === "format") {
      if (!isEncoding(a) || b !== "1.0")
        throw new Error("Unsupported PLY format")
      encoding = a
    }
    if (command === "element") {
      const count = Number(b)
      if (!a || !Number.isSafeInteger(count) || count < 0)
        throw new Error("Invalid PLY element count")
      elements.push({ name: a, count, properties: [] })
    }
    if (command === "property") {
      const element = elements.at(-1)
      const name = a === "list" ? d : b
      if (!element || !name) throw new Error("Invalid PLY property")
      if (a === "list") {
        const countType = scalar(b)
        if (countType.startsWith("f")) throw new Error("Invalid PLY list type")
        element.properties.push({ name, countType, type: scalar(c) })
      } else {
        element.properties.push({ name, type: scalar(a) })
      }
    }
  }
  throw new Error("Incomplete PLY header")
}
