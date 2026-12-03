import { expect, it } from "vitest"
import { decodeLog, hex, modbusCrc } from "./frame"

function adu(header: number[]) {
  const crc = modbusCrc(Uint8Array.from(header))
  return [...header, crc & 255, crc >> 8]
    .map((byte) => hex(byte).slice(2))
    .join(" ")
}

function frame(code: number, payload: number[], prefix = "") {
  const line = decodeLog(prefix + adu([1, code, ...payload]))[0]!
  if ("error" in line) throw new Error(line.error)
  return line
}

it("implements CRC-16/MODBUS using known check values and wire order", () => {
  expect(modbusCrc(new TextEncoder().encode("123456789"))).toBe(0x4b37)
  const [result] = decodeLog("01 03 00 00 00 02 C4 0B")
  expect(result).toMatchObject({
    unit: 1,
    functionCode: 3,
    recorded: 0x0bc4,
    computed: 0x0bc4,
  })
  expect(hex(0x0bc4, 4)).toBe("0x0BC4")
})

it("handles timestamps, TX/RX, several hex styles, and original line numbers", () => {
  const entries = decodeLog(
    "\uFEFF\r\n12:34:56 TX: 0x01, 0x03, 0x00, 0x00, 0x00, 0x02, 0xC4, 0x0B\r[rx] 010304006400C8BA7A\n01:83:02:C0:F1"
  )
  expect(entries.map((entry) => entry.line)).toEqual([2, 3, 4])
  expect(entries).toMatchObject([
    {
      marker: "TX",
      meaning: {
        kind: "data",
        variants: [{ direction: "request", fields: { start: 0, quantity: 2 } }],
      },
    },
    {
      marker: "RX",
      meaning: {
        kind: "data",
        variants: [
          {
            direction: "response",
            fields: { byteCount: 4, registers: [100, 200] },
          },
        ],
      },
    },
    { functionCode: 0x83, meaning: { kind: "exception", code: 2 } },
  ])
})

it("preserves ambiguity unless the log explicitly gives a request or response", () => {
  const payload = [3, 0, 0, 1]
  const ambiguous = frame(1, payload, "TX: ")
  const variants = [
    { direction: "request", fields: { start: 768, quantity: 1 } },
    {
      direction: "response",
      fields: {
        byteCount: 3,
        bits: [...Array(16).fill(0), 1, ...Array(7).fill(0)],
      },
    },
  ]
  expect(ambiguous.meaning).toEqual({ kind: "data", variants })
  expect(frame(1, payload, "request: ").meaning).toEqual({
    kind: "data",
    variants: [variants[0]],
  })
  expect(frame(2, payload, "response ").meaning).toEqual({
    kind: "data",
    variants: [variants[1]],
  })
})

it("decodes discrete inputs and input registers or reports invalid read payloads", () => {
  expect(frame(2, [1, 5]).meaning).toEqual({
    kind: "data",
    variants: [
      {
        direction: "response",
        fields: { byteCount: 1, bits: [1, 0, 1, 0, 0, 0, 0, 0] },
      },
    ],
  })
  expect(frame(4, [2, 1, 88]).meaning).toEqual({
    kind: "data",
    variants: [
      { direction: "response", fields: { byteCount: 2, registers: [344] } },
    ],
  })
  expect(frame(4, [3, 1, 2, 3]).meaning).toEqual({ kind: "invalidPayload" })
  expect(frame(3, [0, 0, 0, 0]).meaning).toEqual({ kind: "invalidPayload" })
  expect(frame(3, [255, 255, 0, 2]).meaning).toEqual({ kind: "invalidPayload" })
  expect(frame(4, [0, 0, 0, 126]).meaning).toEqual({ kind: "invalidPayload" })
  expect(frame(3, [2, 1, 88], "request: ").meaning).toEqual({
    kind: "invalidPayload",
  })
  expect(frame(3, [251, ...Array(251).fill(0)]).meaning).toEqual({
    kind: "invalidPayload",
  })
})

it("reads single-write coil state and register echoes", () => {
  expect(frame(5, [0, 4, 255, 0]).meaning).toEqual({
    kind: "data",
    variants: [{ direction: "both", fields: { start: 4, coil: 1 } }],
  })
  expect(frame(5, [0, 4, 0, 0], "request: ").meaning).toEqual({
    kind: "data",
    variants: [{ direction: "request", fields: { start: 4, coil: 0 } }],
  })
  expect(frame(5, [0, 4, 1, 0]).meaning).toEqual({ kind: "invalidPayload" })
  expect(frame(6, [0, 4, 1, 2]).meaning).toEqual({
    kind: "data",
    variants: [{ direction: "both", fields: { start: 4, value: 258 } }],
  })
  expect(frame(6, [0, 4, 1]).meaning).toEqual({ kind: "invalidPayload" })
})

it("distinguishes multiple-write requests from responses and checks declared counts", () => {
  expect(frame(15, [0, 4, 0, 3, 1, 5]).meaning).toEqual({
    kind: "data",
    variants: [
      {
        direction: "request",
        fields: { start: 4, quantity: 3, byteCount: 1, bits: [1, 0, 1] },
      },
    ],
  })
  expect(frame(16, [0, 4, 0, 2, 4, 0, 20, 0, 30]).meaning).toEqual({
    kind: "data",
    variants: [
      {
        direction: "request",
        fields: { start: 4, quantity: 2, byteCount: 4, registers: [20, 30] },
      },
    ],
  })
  expect(frame(16, [0, 4, 0, 2]).meaning).toEqual({
    kind: "data",
    variants: [{ direction: "response", fields: { start: 4, quantity: 2 } }],
  })
  expect(frame(16, [0, 4]).meaning).toEqual({ kind: "invalidPayload" })
  expect(frame(16, [0, 4, 0, 2, 3, 0, 20, 0]).meaning).toEqual({
    kind: "invalidPayload",
  })
  expect(frame(16, [0, 4, 0, 2, 4, 0, 20, 0]).meaning).toEqual({
    kind: "invalidPayload",
  })
})

it("keeps unknown payloads and invalid checksums for inspection", () => {
  expect(frame(0x2b, [14, 1, 0]).meaning).toEqual({ kind: "unknown" })
  expect(frame(0x83, [2, 3]).meaning).toEqual({ kind: "invalidPayload" })
  const [bad] = decodeLog("rx: 01 03 02 00 64 00 00")
  expect(bad).toMatchObject({
    marker: "RX",
    recorded: 0,
    computed: 0xafb9,
    meaning: { kind: "data", variants: [{ fields: { registers: [100] } }] },
  })
})

it("reports malformed lines separately and rejects frames outside the RTU ADU size", () => {
  expect(
    decodeLog(
      "01 03 G0\n01:03:0\n01 03 00 00 00 02 C 40B\n---\n01-03\n" +
        "01".repeat(257)
    ).map((line) => "error" in line && line.error)
  ).toEqual([
    "invalidHex",
    "invalidHex",
    "invalidHex",
    "invalidHex",
    "invalidLength",
    "invalidLength",
  ])
  expect(decodeLog(" \r\n")).toEqual([])
})

it("diagnoses reserved units and invalid broadcasts while keeping decoded data", () => {
  expect(
    decodeLog(
      [
        "TX: 00 03 00 00 00 02 C5 DA",
        "TX: F8 03 00 00 00 02 D0 62",
        "TX: 00 06 00 00 00 02 09 DA",
        "response: " + adu([0, 6, 0, 0, 0, 2]),
        adu([0, 0x83, 2]),
        adu([0, 16, 0, 4, 0, 2]),
        adu([0, 16, 0, 4, 0, 2, 4, 0, 20, 0, 30]),
      ].join("\n")
    )
  ).toMatchObject([
    { issue: "invalidBroadcast", meaning: { kind: "data" } },
    { issue: "reservedAddress", meaning: { kind: "data" } },
    { issue: undefined, meaning: { variants: [{ direction: "request" }] } },
    {
      issue: "invalidBroadcast",
      meaning: { variants: [{ direction: "response" }] },
    },
    { issue: "invalidBroadcast", meaning: { kind: "exception" } },
    {
      issue: "invalidBroadcast",
      meaning: { variants: [{ direction: "response" }] },
    },
    { issue: undefined, meaning: { variants: [{ direction: "request" }] } },
  ])
})

it("reports nonzero final padding bits while retaining the written coil states", () => {
  expect(frame(15, [0, 4, 0, 3, 1, 0xfd])).toMatchObject({
    issue: "invalidCoilPadding",
    meaning: { kind: "data", variants: [{ fields: { bits: [1, 0, 1] } }] },
  })
  expect(frame(15, [0, 4, 0, 8, 1, 0xff]).issue).toBeUndefined()
})
