export type FirmwareIssue = {
  code:
    | "invalidRecord"
    | "checksum"
    | "recordAfterEnd"
    | "missingEnd"
    | "countMismatch"
    | "conflict"
    | "format"
  line: number
}

export type FirmwareChunk = { start: number; bytes: Uint8Array }
type LocatedChunk = FirmwareChunk & { line: number }
type Format = "Intel HEX" | "Motorola S-record"
type RecordState = {
  base: number | undefined
  segmented: boolean
  records: number
  ended: boolean
}

const sAddressLengths = [2, 2, 3, 4, 0, 2, 3, 4, 3, 2] as const

function readBytes(text: string, minimum: number) {
  if (
    text.length < minimum * 2 ||
    text.length > 520 ||
    !/^(?:[0-9a-f]{2})+$/i.test(text)
  )
    return
  const bytes = new Uint8Array(text.length / 2)
  for (let i = 0; i < bytes.length; i++) {
    bytes[i] = Number.parseInt(text.slice(i * 2, i * 2 + 2), 16)
  }
  return bytes
}

function readIntel(
  record: string,
  state: RecordState,
  chunks: LocatedChunk[],
  line: number
): FirmwareIssue["code"] | undefined {
  // A damaged address record makes later data addresses unknown until a new base is set.
  if (/^:[0-9a-f]{6}0[24]/i.test(record)) state.base = undefined
  const raw = record.startsWith(":") ? readBytes(record.slice(1), 5) : undefined
  if (!raw || raw.length !== raw[0]! + 5) return "invalidRecord"
  if (raw.reduce((sum, byte) => sum + byte, 0) % 256 !== 0) return "checksum"

  const address = raw[1]! * 256 + raw[2]!
  const type = raw[3]!
  const size = raw[0]!
  if (type === 0) {
    if (size === 0 || state.base === undefined) return
    const start = state.base + address
    const wrap = state.segmented ? state.base + 0x10000 : 0x100000000
    // An Intel HEX record may cross the end of its segment or linear address space.
    const firstSize = Math.min(size, wrap - start)
    chunks.push({ start, bytes: raw.subarray(4, 4 + firstSize), line })
    if (firstSize < size) {
      chunks.push({
        start: state.segmented ? state.base : 0,
        bytes: raw.subarray(4 + firstSize, -1),
        line,
      })
    }
    return
  }

  if (address !== 0 || size !== [0, 0, 2, 4, 2, 4][type]) return "invalidRecord"
  if (type === 1) state.ended = true
  if (type === 2 || type === 4) {
    state.segmented = type === 2
    state.base = (raw[4]! * 256 + raw[5]!) * (state.segmented ? 16 : 0x10000)
  }
  return undefined
}

function readSRecord(
  record: string,
  state: RecordState,
  chunks: LocatedChunk[],
  line: number
): FirmwareIssue["code"] | undefined {
  const type = Number(record[1])
  const width = sAddressLengths[type]
  if (!/^s[0-9]/i.test(record) || !width) return "invalidRecord"
  const raw = readBytes(record.slice(2), width + 2)
  if (!raw || raw.length !== raw[0]! + 1) return "invalidRecord"
  if (raw.reduce((sum, byte) => sum + byte, 0) % 256 !== 255) return "checksum"

  const address = raw
    .subarray(1, width + 1)
    .reduce((value, byte) => value * 256 + byte, 0)
  const bytes = raw.subarray(width + 1, -1)
  if (type === 0) return
  if (type >= 5) {
    if (bytes.length > 0) return "invalidRecord"
    if (type >= 7) {
      state.ended = true
      return
    }
    // Count records describe the data records since the previous count record.
    const matches = address === state.records
    state.records = 0
    return matches ? undefined : "countMismatch"
  }
  if (address + bytes.length > 256 ** width) return "invalidRecord"
  state.records++
  if (bytes.length > 0) chunks.push({ start: address, bytes, line })
  return undefined
}

function chunkEnd(chunk: FirmwareChunk) {
  return chunk.start + chunk.bytes.length
}

function nonOverlappingChunks(source: LocatedChunk[], issues: FirmwareIssue[]) {
  source.sort((a, b) => a.start - b.start)
  const result: FirmwareChunk[] = []
  let cursor = 0
  for (const chunk of source) {
    while (cursor < result.length && chunkEnd(result[cursor]!) <= chunk.start) {
      cursor++
    }
    let matched = 0
    let conflict = false
    for (
      let index = cursor;
      index < result.length && matched < chunk.bytes.length;
      index++
    ) {
      const previous = result[index]!
      const offset = chunk.start + matched - previous.start
      const length = Math.min(
        previous.bytes.length - offset,
        chunk.bytes.length - matched
      )
      for (let i = 0; i < length; i++) {
        if (chunk.bytes[matched + i] !== previous.bytes[offset + i])
          conflict = true
      }
      matched += length
    }
    if (conflict) issues.push({ code: "conflict", line: chunk.line })
    if (matched < chunk.bytes.length) {
      result.push({
        start: chunk.start + matched,
        bytes: chunk.bytes.subarray(matched),
      })
    }
  }
  return result
}

export function parseFirmware(text: string) {
  const state: RecordState = {
    base: 0,
    segmented: false,
    records: 0,
    ended: false,
  }
  const issues: FirmwareIssue[] = []
  const source: LocatedChunk[] = []
  let format: Format | undefined

  for (const [index, record] of text.split(/\r\n|[\n\r]/).entries()) {
    const value = record.trim()
    if (!value || value.startsWith(";")) continue

    const line = index + 1
    if (!format) {
      if (value.startsWith(":")) format = "Intel HEX"
      else if (/^s[0-9]/i.test(value)) format = "Motorola S-record"
      else {
        issues.push({ code: "format", line })
        continue
      }
    }
    const code = state.ended
      ? "recordAfterEnd"
      : format === "Intel HEX"
        ? readIntel(value, state, source, line)
        : readSRecord(value, state, source, line)
    if (code) issues.push({ line, code })
  }

  const chunks = nonOverlappingChunks(source, issues)
  issues.sort((a, b) => a.line - b.line)
  if (format && !state.ended) issues.push({ code: "missingEnd", line: 0 })
  return { format, chunks, issues }
}
