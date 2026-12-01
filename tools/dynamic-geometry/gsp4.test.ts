import { describe, expect, it } from "vitest"
import { resolve } from "./core/model"
import { readGsp4 } from "./gsp4"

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
