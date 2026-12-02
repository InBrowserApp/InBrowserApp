import { describe, expect, it } from "vitest"
import { resolve } from "./core/model"
import { readGsp4 } from "./gsp4"
import { readCalculation, readCaption } from "./gsp4-content"

function chunk(type: number, payload: Uint8Array = new Uint8Array()) {
  const bytes = new Uint8Array(8 + payload.length)
  const view = new DataView(bytes.buffer)
  view.setUint32(0, payload.length, true)
  view.setUint32(4, type, true)
  bytes.set(payload, 8)
  return [...bytes]
}

function words(size: number, entries: [number, number][]) {
  const bytes = new Uint8Array(size)
  const view = new DataView(bytes.buffer)
  for (const [offset, value] of entries) view.setUint16(offset, value, true)
  return bytes
}

function geometryObject(
  code: number,
  category: number,
  subtype: number,
  ...children: number[][]
) {
  return [
    ...chunk(
      2000,
      words(16, [
        [0, code],
        [6, category],
        [8, subtype],
        [12, 0x55ff],
      ])
    ),
    ...children.flat(),
    ...chunk(2007),
  ]
}

function point(x: number, y: number) {
  const payload = new Uint8Array(16)
  const view = new DataView(payload.buffer)
  view.setFloat64(0, x, true)
  view.setFloat64(8, y, true)
  return geometryObject(0, 1, 4, chunk(2201, payload))
}

function rotationParameters() {
  const bytes = words(36, [[0, 27]])
  const view = new DataView(bytes.buffer)
  view.setFloat64(4, -1, true)
  view.setFloat64(12, 0, true)
  return bytes
}

it("restores supported calculation opcodes and keeps caption slots linked by index", () => {
  const formula = new DataView(new ArrayBuffer(98))
  for (const [offset, value] of [
    [0, 0x08fc],
    [4, 22],
    [8, 4],
    [32, 0x0907],
    [36, 0x42],
    [40, 0x30],
    [44, 0x00040003],
  ] as const) {
    formula.setUint32(offset, value, true)
  }
  formula.setInt16(12, -12, true)
  formula.setInt16(14, 32, true)
  formula.setUint32(93, 0x60041002)
  expect(readCalculation(formula, 1)).toEqual({
    position: { x: -12, y: 32 },
    operation: "square",
  })
  formula.setUint8(97, 0x60)
  formula.setUint32(93, 0x60031001)
  expect(readCalculation(formula, 2)?.operation).toBe("divide")
  formula.setUint32(93, 0x60001001)
  expect(readCalculation(formula, 2)?.operation).toBe("add")
  expect(readCalculation(formula, 1)).toBeUndefined()
  formula.setUint8(93, 0x61)
  expect(readCalculation(formula, 2)).toBeUndefined()

  const markup = "<VL<H<+<T1xa><T1x2>><T3x = ><?0x1<T2x99>>><T4xNote>>"
  const caption = new Uint8Array(18 + markup.length)
  const header = new DataView(caption.buffer)
  header.setUint32(0, 0x08fc, true)
  header.setUint32(8, 4, true)
  header.setInt16(12, -3, true)
  header.setUint16(16, markup.length, true)
  caption.set(new TextEncoder().encode(markup), 18)
  expect(readCaption(header, 1)).toEqual({
    position: { x: -3, y: 0 },
    parts: ["a", "²", " = ", 0, "\n", "Note"],
  })
  expect(readCaption(header, 0)).toBeUndefined()
  header.setUint16(16, markup.length + 1, true)
  expect(readCaption(header, 1)).toBeUndefined()
})

function file() {
  return Uint8Array.from([
    0x47,
    0x53,
    0x50,
    0x34,
    ...chunk(900, new Uint8Array(28)),
    ...chunk(1000, new Uint8Array(36)),
    ...chunk(1100, new TextEncoder().encode("Baseline\u0000")),
    ...point(70, 140),
    ...geometryObject(42, 7, 50),
    ...point(210, 140),
    ...geometryObject(
      2,
      2,
      14,
      chunk(
        2002,
        words(12, [
          [0, 2],
          [4, 1],
          [8, 3],
        ])
      )
    ),
    ...geometryObject(
      1,
      1,
      11,
      chunk(
        2002,
        words(8, [
          [0, 1],
          [4, 4],
        ])
      )
    ),
    ...geometryObject(
      27,
      2,
      14,
      chunk(
        2002,
        words(12, [
          [0, 2],
          [4, 4],
          [8, 5],
        ])
      ),
      chunk(2003, rotationParameters())
    ),
    ...chunk(1001),
    ...chunk(1000, new Uint8Array(36)),
    ...point(0, 0),
    ...chunk(1001),
  ]).buffer
}

describe("GSP4 import", () => {
  it("reads multiple pages and keeps stable object indexes and dependencies across skipped objects", () => {
    const sketch = readGsp4(file())
    expect(sketch.skipped).toBe(1)
    expect(sketch.pages.map((page) => page.name)).toEqual(["Baseline", ""])
    const shapes = sketch.pages[0]!.shapes
    expect(shapes.map((shape) => shape.id)).toEqual([1, 3, 4, 5, 6])
    expect(shapes[0]).toMatchObject({
      color: "#ff5500",
      position: { x: -2, y: 0 },
    })
    expect(shapes[2]).toMatchObject({ kind: "segment", refs: [1, 3] })
    const geometry = resolve(shapes)
    expect(geometry.get(5)).toEqual({
      type: "point",
      position: { x: 0, y: 0 },
    })
    const rotated = geometry.get(6)
    if (rotated?.type !== "line") throw Error()
    expect(rotated.start.x).toBeCloseTo(0)
    expect(rotated.start.y).toBeCloseTo(2)
    expect(rotated.vector.y).toBeCloseTo(-4)
  })

  it("rejects a truncated file without replacing the active sketch", () => {
    expect(() => readGsp4(file().slice(0, -10))).toThrow(
      "Invalid or unsupported GSP4 sketch"
    )
    expect(() => readGsp4(new ArrayBuffer(0))).toThrow(
      "Invalid or unsupported GSP4 sketch"
    )
  })
})

it("recovers the outward intersection of a rotated radius with its circle", () => {
  const references = (...ids: number[]) =>
    chunk(
      2002,
      words(4 + ids.length * 4, [
        [0, ids.length],
        ...ids.map((id, index): [number, number] => [4 + index * 4, id]),
      ])
    )
  const source = Uint8Array.from([
    0x47,
    0x53,
    0x50,
    0x34,
    ...chunk(900, new Uint8Array(28)),
    ...chunk(1000, new Uint8Array(36)),
    ...point(0, 0),
    ...point(70, 0),
    ...geometryObject(3, 3, 28, references(1, 2)),
    ...geometryObject(2, 2, 14, references(1, 2)),
    ...geometryObject(
      27,
      2,
      14,
      references(4, 1),
      chunk(2003, rotationParameters())
    ),
    ...geometryObject(12, 1, 45, references(5, 3)),
    ...geometryObject(2, 2, 14, references(2, 6)),
    ...chunk(1001),
  ]).buffer
  const imported = readGsp4(source)
  expect(imported.skipped).toBe(0)
  expect(imported.dependent).toBe(0)
  const shapes = imported.pages[0]!.shapes
  expect(shapes[5]).toMatchObject({
    kind: "intersection",
    refs: [5, 3],
    parameter: 1,
  })
  expect(resolve(shapes).get(7)?.type).toBe("line")
  const center = shapes[0]!.position!
  const updated = resolve(
    shapes.map((shape) =>
      shape.id === 2
        ? { ...shape, position: { x: center.x + 4, y: center.y } }
        : shape
    )
  ).get(6)
  if (updated?.type !== "point") throw Error()
  expect(updated.position.x).toBeCloseTo(center.x)
  expect(updated.position.y).toBeCloseTo(center.y - 4)
})
