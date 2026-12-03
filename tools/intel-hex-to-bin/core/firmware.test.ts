import { describe, expect, it } from "vitest"
import { addressLabel, getExport, getRegions, makeBinary } from "./binary"
import { parseFirmware } from "./parse"

function hex(bytes: number[]) {
  return bytes.map((byte) => byte.toString(16).padStart(2, "0")).join("")
}

function sum(bytes: number[]) {
  return bytes.reduce((a, b) => a + b, 0)
}

function intel(address: number, type: number, payload: number[] = []) {
  const body = [payload.length, address >> 8, address & 255, type, ...payload]
  return ":" + hex([...body, -sum(body) & 255])
}

function srec(type: number, address: number[], data: number[] = []) {
  const body = [address.length + data.length + 1, ...address, ...data]
  return "S" + type + hex([...body, ~sum(body) & 255])
}

function parse(...records: string[]) {
  return parseFirmware(records.join("\n"))
}

describe("Intel HEX records", () => {
  it("detects the format, sorts data and ignores execution addresses", () => {
    const image = parse(
      "; configured for basic mode",
      "\uFEFF" + intel(0, 4, [8, 0]) + "\r",
      intel(16, 0, [3, 4]),
      intel(0, 3, [1, 2, 3, 4]),
      intel(0, 5, [1, 2, 3, 4]),
      "",
      intel(0, 0, [1, 2]) + "  ",
      intel(1, 0),
      intel(0, 1)
    )
    expect(image.format).toBe("Intel HEX")
    expect(image.issues).toEqual([])
    expect(getRegions(image.chunks)).toEqual([
      { kind: "data", start: 0x8000000, end: 0x8000001 },
      { kind: "gap", start: 0x8000002, end: 0x800000f },
      { kind: "data", start: 0x8000010, end: 0x8000011 },
    ])
  })

  it("wraps at the end of Intel HEX segment and linear address spaces", () => {
    const image = parse(
      intel(0, 2, [0x10, 0x00]),
      intel(0xffff, 0, [0x11, 0x22]),
      intel(0, 4, [0xff, 0xff]),
      intel(0xffff, 0, [0x33, 0x44]),
      intel(0, 1)
    )
    expect(image.issues).toEqual([])
    expect(image.chunks.map(({ start, bytes }) => [start, ...bytes])).toEqual([
      [0, 0x44],
      [0x10000, 0x22],
      [0x1ffff, 0x11],
      [0xffffffff, 0x33],
    ])
  })

  it("omits data with an unknown base until the next valid address record", () => {
    const image = parse(
      intel(0, 4, [8, 0]),
      intel(0, 0, [1]),
      ":020000040801F3",
      intel(0, 0, [2]),
      intel(0, 4, [8, 2]),
      intel(0, 0, [3]),
      intel(0, 1)
    )
    expect(image.issues).toEqual([{ line: 3, code: "checksum" }])
    expect(image.chunks.map(({ start, bytes }) => [start, ...bytes])).toEqual([
      [0x08000000, 1],
      [0x08020000, 3],
    ])
  })

  it("rejects records larger than the single-byte length field can describe", () => {
    expect(parse(":" + "01".repeat(261), intel(0, 1)).issues).toEqual([
      { line: 1, code: "invalidRecord" },
    ])
  })

  it("reports bad checksums and malformed records at their lines", () => {
    expect(
      parse(
        "unknown",
        ":01000000AA00",
        "S9030000FC",
        ":01000000FF",
        intel(1, 4, [0, 0]),
        intel(0, 6),
        intel(0, 1),
        intel(0, 0, [5])
      ).issues
    ).toEqual([
      { line: 1, code: "format" },
      { line: 2, code: "checksum" },
      { line: 3, code: "invalidRecord" },
      { line: 4, code: "invalidRecord" },
      { line: 5, code: "invalidRecord" },
      { line: 6, code: "invalidRecord" },
      { line: 8, code: "recordAfterEnd" },
    ])
    expect(parse(intel(0, 0, [5])).issues).toEqual([
      { line: 0, code: "missingEnd" },
    ])
    expect(parseFirmware("").issues).toEqual([])
  })

  it("merges identical overlaps, keeps unique tails and reports conflicting overlaps", () => {
    const image = parse(
      intel(0, 0, [1, 2]),
      intel(0, 0, [1, 2]),
      intel(1, 0, [2, 3]),
      intel(1, 0, [2, 9, 4]),
      intel(5, 0, [6]),
      intel(0, 1)
    )
    expect(image.issues).toEqual([{ code: "conflict", line: 4 }])
    expect(getRegions(image.chunks)).toEqual([
      { kind: "data", start: 0, end: 3 },
      { kind: "gap", start: 4, end: 4 },
      { kind: "data", start: 5, end: 5 },
    ])
    expect([
      ...makeBinary(image.chunks, { start: 0, end: 5, fillByte: 0 }),
    ]).toEqual([1, 2, 3, 4, 0, 6])
  })
})

describe("Motorola S-record", () => {
  it.each([
    { width: [0, 1], type: 1, end: 9, count: 5 },
    { width: [0, 0, 1], type: 2, end: 8, count: 6 },
    { width: [0, 0, 0, 1], type: 3, end: 7, count: 5 },
  ])(
    "decodes S$type with its matching S$end terminator",
    ({ width, type, end, count }) => {
      const image = parse(
        srec(0, [0, 0], [65, 66]),
        srec(type, width, [10, 20]).toLowerCase(),
        srec(count, count === 5 ? [0, 1] : [0, 0, 1]),
        srec(end, width)
      )
      expect(image.format).toBe("Motorola S-record")
      expect(image.issues).toEqual([])
      expect(image.chunks[0]?.start).toBe(1)
      expect([...(image.chunks[0]?.bytes ?? [])]).toEqual([10, 20])
    }
  )

  it("rejects bad S-record checksums, lengths, types, counts and overflow", () => {
    const image = parse(
      "S1040000AA00",
      "S1030000",
      srec(4, [0, 0]),
      ":00000001FF",
      srec(1, [0xff, 0xff], [1, 2]),
      srec(1, [0, 1]),
      srec(5, [0, 0]),
      srec(9, [0, 0], [5]),
      srec(9, [0, 0])
    )
    expect(image.chunks).toEqual([])
    expect(image.issues).toEqual([
      { line: 1, code: "checksum" },
      { line: 2, code: "invalidRecord" },
      { line: 3, code: "invalidRecord" },
      { line: 4, code: "invalidRecord" },
      { line: 5, code: "invalidRecord" },
      { line: 7, code: "countMismatch" },
      { line: 8, code: "invalidRecord" },
    ])
  })
})

describe("BIN export", () => {
  const { chunks } = parse(
    intel(0x100, 0, [1, 2]),
    intel(0x104, 0, [3, 4]),
    intel(0, 1)
  )

  it("clips records to inclusive endpoints and fills missing addresses", () => {
    const range = getExport(chunks, " 0x101 ", "104", "0xAA")
    expect(range).toEqual({
      start: 0x101,
      end: 0x104,
      size: 4,
      fillByte: 0xaa,
      padding: 2,
    })
    expect([
      ...makeBinary(chunks, { start: 0x101, end: 0x104, fillByte: 0xaa }),
    ]).toEqual([2, 0xaa, 0xaa, 3])
    expect([
      ...makeBinary(chunks, { start: 0x102, end: 0x102, fillByte: 0x5a }),
    ]).toEqual([0x5a])
    expect(addressLabel(0xffffffff)).toBe("0xFFFFFFFF")
  })

  it("rejects invalid addresses, fill values and an output too large to allocate safely", () => {
    expect(getExport(chunks, "100", "FF", "FF")).toEqual({
      error: "invalidRange",
    })
    expect(getExport(chunks, "100000000", "FF", "FF")).toEqual({
      error: "invalidRange",
    })
    expect(getExport(chunks, "100", "-FF", "FF")).toEqual({
      error: "invalidRange",
    })
    expect(getExport(chunks, "100", "101", "100")).toEqual({
      error: "invalidRange",
    })
    expect(getExport(chunks, "0", "4000000", "FF")).toEqual({
      error: "tooLarge",
    })
  })
})
