const headerLimit = 1_048_576
const sampleSize = 24
const sampleBytes = 65_536
const magic = [0x93, 0x4e, 0x55, 0x4d, 0x50, 0x59]
const nativeLittleEndian = new Uint8Array(new Uint16Array([1]).buffer)[0] === 1

export const prefixLimit = 12 + headerLimit + sampleBytes

function splitHeader(text: string) {
  const body = text.trim()
  if (!body.startsWith("{") || !body.endsWith("}")) {
    throw new Error("Invalid NumPy header")
  }
  const stack: string[] = []
  let quote = ""
  let start = 1
  const pairs = new Map<string, string>()
  for (let i = 1; i < body.length; i++) {
    const char = body[i]!
    if (quote) {
      if (char === "\\") i++
      else if (char === quote) quote = ""
    } else if (char === "'" || char === '"') {
      quote = char
    } else if (char === "[" || char === "(" || char === "{") {
      stack.push({ "[": "]", "(": ")", "{": "}" }[char])
    } else if (stack.length && char === stack.at(-1)) {
      stack.pop()
    } else if (stack.length === 0 && (char === "," || i === body.length - 1)) {
      const field = body.slice(start, i).trim()
      start = i + 1
      if (!field && i === body.length - 1) break
      const match =
        /^(["'])(descr|fortran_order|shape)\1\s*:\s*([\s\S]+)$/.exec(field)
      if (!match || pairs.has(match[2]!))
        throw new Error("Invalid NumPy header field")
      pairs.set(match[2]!, match[3]!.trim())
    } else if (char === ")" || char === "]" || char === "}") {
      throw new Error("Unbalanced NumPy header")
    }
  }
  if (quote || stack.length || pairs.size !== 3)
    throw new Error("Incomplete NumPy header")
  return pairs
}

function readShape(value: string) {
  if (!value.startsWith("(") || !value.endsWith(")")) {
    throw new Error("Invalid array shape")
  }
  const contents = value.slice(1, -1).trim()
  if (!contents) return []
  const parts = contents
    .replace(/,\s*$/, "")
    .split(",")
    .map((part) => part.trim().replace(/L$/, ""))
  const shape = parts.map(Number)
  if (
    parts.length > 64 ||
    parts.some((part) => !/^\d+$/.test(part)) ||
    shape.some((dimension) => !Number.isSafeInteger(dimension))
  ) {
    throw new Error("Invalid array dimensions")
  }
  return shape
}

function float16(bits: number) {
  const sign = bits & 0x8000 ? -1 : 1
  const exponent = (bits >> 10) & 31
  const fraction = (bits & 1023) / 1024
  if (exponent === 31) return fraction ? NaN : sign * Infinity
  return (
    sign *
    (exponent === 0
      ? fraction * 2 ** -14
      : (1 + fraction) * 2 ** (exponent - 15))
  )
}

function numberText(value: number | bigint) {
  return Object.is(value, -0) ? "-0" : String(value)
}

function readText(
  view: DataView,
  offset: number,
  units: number,
  unicode: boolean,
  littleEndian: boolean
) {
  const limit = Math.min(80, units)
  const chars: string[] = []
  for (let i = 0; i < limit; i++) {
    const code = unicode
      ? view.getUint32(offset + i * 4, littleEndian)
      : view.getUint8(offset + i)
    if (code === 0) chars.push("\0")
    else if (code === 92) chars.push("\\\\")
    else if (code < 32 || code === 127 || (!unicode && code > 126)) {
      chars.push(`\\x${code.toString(16).padStart(2, "0")}`)
    } else {
      chars.push(String.fromCodePoint(code <= 0x10ffff ? code : 0xfffd))
    }
  }
  const text = chars.join("").replace(/\0+$/, "").replaceAll("\0", "\\0")
  return `${text}${limit < units ? "…" : ""}`
}

function readDtype(raw: string) {
  if (raw.startsWith("[") && raw.endsWith("]")) {
    return { label: raw, structured: true }
  }
  const match = /^(["'])([<>|=]?)([?biufcSUVOMm])(\d*)(?:\[([\w]+)\])?\1$/.exec(
    raw
  )
  if (!match) throw new Error("Invalid dtype descriptor")
  const [, , order, kind, width, unit] = match
  const label = raw.slice(1, -1)
  if (kind === "O") return { label }
  const units = Number(width || (kind === "?" ? 1 : NaN))
  const stride = units * (kind === "U" ? 4 : 1)
  if (!Number.isSafeInteger(stride)) throw new Error("Invalid dtype size")
  const little = order === "<" || (order !== ">" && nativeLittleEndian)
  const key = `${kind}${units}`
  const readers: Record<string, (view: DataView, offset: number) => string> = {
    "?1": (v, i) => String(v.getUint8(i) !== 0),
    b1: (v, i) => String(v.getUint8(i) !== 0),
    i1: (v, i) => numberText(v.getInt8(i)),
    u1: (v, i) => numberText(v.getUint8(i)),
    i2: (v, i) => numberText(v.getInt16(i, little)),
    u2: (v, i) => numberText(v.getUint16(i, little)),
    i4: (v, i) => numberText(v.getInt32(i, little)),
    u4: (v, i) => numberText(v.getUint32(i, little)),
    i8: (v, i) => numberText(v.getBigInt64(i, little)),
    u8: (v, i) => numberText(v.getBigUint64(i, little)),
    f2: (v, i) => numberText(float16(v.getUint16(i, little))),
    f4: (v, i) => numberText(v.getFloat32(i, little)),
    f8: (v, i) => numberText(v.getFloat64(i, little)),
    c8: (v, i) => complex(v.getFloat32(i, little), v.getFloat32(i + 4, little)),
    c16: (v, i) =>
      complex(v.getFloat64(i, little), v.getFloat64(i + 8, little)),
  }
  const isText = kind === "S" || kind === "U"
  const read = isText
    ? (v: DataView, i: number) => readText(v, i, units, kind === "U", little)
    : unit === undefined
      ? readers[key]
      : undefined
  const readSize = isText
    ? Math.min(units, 80) * (kind === "U" ? 4 : 1)
    : stride
  return { label, stride, read, readSize }
}

function complex(real: number, imaginary: number) {
  return `${numberText(real)}${imaginary < 0 || Object.is(imaginary, -0) ? "−" : "+"}${Math.abs(imaginary)}j`
}

function indexAt(flat: number, shape: number[], fortran: boolean) {
  const index: number[] = []
  for (let i = 0; i < shape.length; i++) {
    const axis = fortran ? i : shape.length - i - 1
    const size = shape[axis]!
    index[axis] = flat % size
    flat = Math.floor(flat / size)
  }
  return index
}

export function readNpy(bytes: Uint8Array, fileSize: number) {
  const [major, minor] = [bytes[6], bytes[7]]
  if (
    !magic.every((value, index) => bytes[index] === value) ||
    (major !== 1 && major !== 2 && major !== 3) ||
    minor !== 0
  ) {
    throw new Error("Unsupported NPY version")
  }
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength)
  const headerStart = major === 1 ? 10 : 12
  const size = major === 1 ? view.getUint16(8, true) : view.getUint32(8, true)
  const end = headerStart + size
  if (
    !size ||
    size > headerLimit ||
    end > view.byteLength ||
    bytes[end - 1] !== 10
  ) {
    throw new Error("Invalid NumPy header length")
  }
  const header = new TextDecoder(major === 3 ? "utf-8" : "iso-8859-1", {
    fatal: true,
  }).decode(bytes.subarray(headerStart, end))
  const fields = splitHeader(header)
  const shape = readShape(fields.get("shape")!)
  const dtype = readDtype(fields.get("descr")!)
  const order = fields.get("fortran_order")
  if (order !== "True" && order !== "False")
    throw new Error("Invalid storage order")
  const fortran = order === "True"
  const elements = shape.reduce(
    (count, dimension) => count * BigInt(dimension),
    1n
  )

  if (
    dtype.stride !== undefined &&
    BigInt(fileSize - end) !== elements * BigInt(dtype.stride)
  ) {
    throw new Error("Array data length does not match its header")
  }

  const samples: { index: number[]; value: string }[] = []
  if (dtype.read) {
    for (let i = 0; i < sampleSize && BigInt(i) < elements; i++) {
      const offset = end + i * dtype.stride
      if (offset + dtype.readSize > view.byteLength) break
      samples.push({
        index: indexAt(i, shape, fortran),
        value: dtype.read(view, offset),
      })
    }
  }

  return {
    shape,
    dtype: dtype.label,
    structured: Boolean(dtype.structured),
    elements,
    fortran,
    samples,
  }
}
