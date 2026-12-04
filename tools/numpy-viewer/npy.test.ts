import { describe, expect, it } from "vitest"
import { readNpy } from "./npy"

function npy(
  descr: string,
  shape: string,
  data: number[],
  fortran = false,
  version = 1
) {
  const header = new TextEncoder().encode(
    `{'fortran_order': ${fortran ? "True" : "False"}, 'shape': ${shape}, 'descr': ${descr}, }\n`
  )
  const headerStart = version === 1 ? 10 : 12
  const bytes = new Uint8Array(headerStart + header.length + data.length)
  bytes.set([0x93, 78, 85, 77, 80, 89, version, 0])
  const view = new DataView(bytes.buffer)
  if (version === 1) view.setUint16(8, header.length, true)
  else view.setUint32(8, header.length, true)
  bytes.set(header, headerStart)
  bytes.set(data, headerStart + header.length)
  return bytes
}

describe("NumPy array preview", () => {
  it("handles big-endian values and Fortran-order indices", () => {
    const bytes = npy("'>i2'", "(2, 2)", [0, 1, 0, 2, 1, 0, 255, 253], true, 2)
    expect(readNpy(bytes, bytes.length)).toEqual({
      shape: [2, 2],
      dtype: ">i2",
      structured: false,
      elements: 4n,
      fortran: true,
      samples: [
        { index: [0, 0], value: "1" },
        { index: [1, 0], value: "2" },
        { index: [0, 1], value: "256" },
        { index: [1, 1], value: "-3" },
      ],
    })
  })

  it("handles scalars, empty arrays, half floats, and Unicode code points", () => {
    const scalar = npy("'<f2'", "()", [0, 0x80])
    const empty = npy("'<f4'", "(3, 0, 2)", [])
    const unicode = npy("'>U2'", "(1,)", [0, 1, 246, 66, 0, 0, 0, 0], false, 3)
    expect(readNpy(scalar, scalar.length).samples).toEqual([
      { index: [], value: "-0" },
    ])
    expect(readNpy(empty, empty.length).elements).toBe(0n)
    expect(readNpy(unicode, unicode.length).samples).toEqual([
      { index: [0], value: "🙂" },
    ])
  })

  it("inspects structured and object headers without reading their values", () => {
    const record = npy(
      "[('名前', '<i4'), ('range', '<f4', (2,))]",
      "(1,)",
      [],
      false,
      3
    )
    const object = npy("'|O'", "(2,)", [42])
    expect(readNpy(record, record.length)).toMatchObject({
      shape: [1],
      dtype: "[('名前', '<i4'), ('range', '<f4', (2,))]",
      structured: true,
      samples: [],
    })
    expect(readNpy(object, object.length)).toMatchObject({
      shape: [2],
      dtype: "|O",
      samples: [],
    })
  })

  it("rejects a short numeric payload and an unsupported file version", () => {
    const short = npy("'<i4'", "(2,)", [0, 0, 0, 0])
    const newer = npy("'<i4'", "(0,)", [], false, 9)
    expect(() => readNpy(short, short.length)).toThrow("does not match")
    expect(() => readNpy(newer, newer.length)).toThrow(
      "Unsupported NPY version"
    )
  })
})
