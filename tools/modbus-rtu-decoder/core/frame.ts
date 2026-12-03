export type Fields = {
  start?: number
  quantity?: number
  byteCount?: number
  registers?: number[]
  bits?: number[]
  coil?: number
  value?: number
}
type Variant = {
  direction: "request" | "response" | "both"
  fields: Fields
}
type Meaning =
  | { kind: "exception"; code: number }
  | { kind: "unknown" | "invalidPayload" }
  | { kind: "data"; variants: Variant[] }

export type Frame = {
  line: number
  raw: string
  marker?: "TX" | "RX" | "request" | "response"
  unit: number
  functionCode: number
  payload: Uint8Array
  recorded: number
  computed: number
  meaning: Meaning
  issue?: "reservedAddress" | "invalidBroadcast" | "invalidCoilPadding"
}
export type LogLine =
  | Frame
  | { line: number; raw: string; error: "invalidHex" | "invalidLength" }

export function modbusCrc(bytes: Uint8Array) {
  let crc = 0xffff
  for (const byte of bytes) {
    crc ^= byte
    for (let i = 0; i < 8; i++) {
      crc = (crc >>> 1) ^ (crc & 1 ? 0xa001 : 0)
    }
  }
  return crc
}

function word(data: Uint8Array, offset: number) {
  return data[offset]! * 256 + data[offset + 1]!
}

function values(data: Uint8Array, bits: boolean, count: number) {
  return bits
    ? {
        bits: Array.from(
          { length: count },
          (_, i) => (data[i >> 3]! >> (i % 8)) & 1
        ),
      }
    : { registers: Array.from({ length: count }, (_, i) => word(data, i * 2)) }
}

function addressRange(data: Uint8Array, maximum: number): Fields | undefined {
  if (data.length < 4) return
  const start = word(data, 0)
  const quantity = word(data, 2)
  if (quantity < 1 || quantity > maximum || start + quantity > 65536) return
  return { start, quantity }
}

function readFields(code: number, data: Uint8Array) {
  const bits = code < 3
  const request =
    data.length === 4 ? addressRange(data, bits ? 2000 : 125) : undefined
  let response: Fields | undefined
  const byteCount = data[0]!
  if (
    byteCount >= 1 &&
    byteCount <= 250 &&
    byteCount === data.length - 1 &&
    (bits || byteCount % 2 === 0)
  ) {
    const count = bits ? byteCount * 8 : byteCount / 2
    response = { byteCount, ...values(data.subarray(1), bits, count) }
  }
  return { request, response }
}

function writeFields(code: number, data: Uint8Array) {
  const bits = code === 15
  const range = addressRange(data, bits ? 1968 : 123)
  if (!range) return {}
  if (data.length === 4) return { response: range }
  const byteCount = data[4]!
  const quantity = range.quantity!
  const size = bits ? Math.ceil(quantity / 8) : quantity * 2
  if (byteCount !== size || byteCount !== data.length - 5) return {}
  return {
    request: {
      ...range,
      byteCount,
      ...values(data.subarray(5), bits, quantity),
    },
  }
}

function decode(
  code: number,
  data: Uint8Array,
  hint?: "request" | "response"
): Meaning {
  if (code & 0x80)
    return data.length === 1
      ? { kind: "exception", code: data[0]! }
      : { kind: "invalidPayload" }

  if (code === 5 || code === 6) {
    if (data.length !== 4) return { kind: "invalidPayload" }
    const start = word(data, 0)
    const value = word(data, 2)
    if (code === 5 && value !== 0 && value !== 0xff00)
      return { kind: "invalidPayload" }
    const fields =
      code === 5 ? { start, coil: Number(value !== 0) } : { start, value }
    return { kind: "data", variants: [{ direction: hint ?? "both", fields }] }
  }

  const found =
    code >= 1 && code <= 4
      ? readFields(code, data)
      : code === 15 || code === 16
        ? writeFields(code, data)
        : undefined
  if (!found) return { kind: "unknown" }

  const variants: Variant[] = []
  if (found.request && hint !== "response")
    variants.push({ direction: "request", fields: found.request })
  if (found.response && hint !== "request")
    variants.push({ direction: "response", fields: found.response })
  return variants.length
    ? { kind: "data", variants }
    : { kind: "invalidPayload" }
}

export function decodeLog(text: string): LogLine[] {
  const results: LogLine[] = []
  for (const [index, entry] of text.split(/\r\n|[\n\r]/).entries()) {
    const raw = entry.trim()
    if (!raw) continue
    const line = index + 1
    const tagged =
      /(?:^|[\s[])(TX|RX|request|response)(?:\]\s*[:><=-]*|\s*[:><=-]+|\s+)\s*/i.exec(
        raw
      )
    const body = tagged ? raw.slice(tagged.index + tagged[0].length) : raw
    const groups = body.split(/[\s,;:-]+/).filter(Boolean)
    if (
      !groups.length ||
      !groups.every((group) => /^(?:0x)?(?:[\da-f]{2})+$/i.test(group))
    ) {
      results.push({ line, raw, error: "invalidHex" })
      continue
    }
    const normalized = groups.map((group) => group.replace(/^0x/i, "")).join("")
    const length = normalized.length / 2
    if (length < 4 || length > 256) {
      results.push({ line, raw, error: "invalidLength" })
      continue
    }
    const bytes = new Uint8Array(length)
    for (let i = 0; i < bytes.length; i++) {
      bytes[i] = Number.parseInt(normalized.slice(i * 2, i * 2 + 2), 16)
    }
    const tag = tagged?.[1]?.toUpperCase()
    const hint =
      tag === "REQUEST"
        ? "request"
        : tag === "RESPONSE"
          ? "response"
          : undefined
    const payload = bytes.subarray(2, -2)
    const unit = bytes[0]!
    const functionCode = bytes[1]!
    const recorded = bytes[length - 2]! + bytes[length - 1]! * 256
    const computed = modbusCrc(bytes.subarray(0, -2))
    const broadcastWrite =
      unit === 0 &&
      hint !== "response" &&
      (functionCode === 5 || functionCode === 6)
    const meaning = decode(
      functionCode,
      payload,
      broadcastWrite ? "request" : hint
    )
    const issue = frameIssue(unit, functionCode, payload, meaning, hint)
    results.push({
      line,
      raw,
      marker: hint ?? (tag === "TX" || tag === "RX" ? tag : undefined),
      unit,
      functionCode,
      payload,
      recorded,
      computed,
      meaning,
      issue,
    })
  }
  return results
}

function frameIssue(
  unit: number,
  code: number,
  payload: Uint8Array,
  meaning: Meaning,
  hint?: "request" | "response"
): Frame["issue"] {
  if (unit >= 248) return "reservedAddress"
  if (
    unit === 0 &&
    (hint === "response" ||
      code >= 128 ||
      (code >= 1 && code <= 4) ||
      ((code === 15 || code === 16) && payload.length === 4))
  )
    return "invalidBroadcast"

  if (
    code === 15 &&
    meaning.kind === "data" &&
    meaning.variants[0]?.direction === "request"
  ) {
    const usedBits = meaning.variants[0].fields.quantity! % 8
    if (usedBits && payload[payload.length - 1]! >> usedBits)
      return "invalidCoilPadding"
  }
  return undefined
}

export function hex(value: number, length = 2) {
  return "0x" + value.toString(16).toUpperCase().padStart(length, "0")
}
