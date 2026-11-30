import { describe, expect, it } from "vitest"
import { parsePly } from "./ply-data"

const ascii = (text: string) => new TextEncoder().encode(text).buffer
const positions = "property float x\nproperty float y\nproperty float z"
const faces = "property list uchar int vertex_indices"

function binaryMesh(littleEndian: boolean) {
  const encoding = littleEndian ? "binary_little_endian" : "binary_big_endian"
  const header = new TextEncoder().encode(
    `ply\r\nformat ${encoding} 1.0\r\nelement vertex 4\r\n${positions.replaceAll("\n", "\r\n")}\r\nproperty uchar red\r\nproperty uchar green\r\nproperty uchar blue\r\nelement face 1\r\n${faces}\r\nend_header\r\n`
  )
  const result = new Uint8Array(header.length + 4 * 15 + 17)
  const data = new DataView(result.buffer)
  result.set(header)
  const vertices = [
    [0, 0, 0],
    [10, 0, 0],
    [10, 10, 0],
    [0, 10, 0],
  ]
  for (const [index, vertex] of vertices.entries()) {
    for (const [axis, value] of vertex.entries())
      data.setFloat32(
        header.length + index * 15 + axis * 4,
        value,
        littleEndian
      )
    result.set([0, 128, 255], header.length + index * 15 + 12)
  }
  data.setUint8(header.length + 60, 4)
  for (let index = 0; index < 4; index++)
    data.setInt32(header.length + 61 + index * 4, index, littleEndian)
  return result.buffer
}

describe("PLY data", () => {
  it("reads colored double-precision point coordinates relative to a local origin", () => {
    const result = parsePly(
      ascii(`ply
format ascii 1.0
element vertex 2
property double x
property double y
property double z
property ushort red
property ushort green
property ushort blue
end_header
5000000.01 8 9 65535 0 0
5000000.02 8 9 0 65535 0
`)
    )
    expect(result.positions[3]).toBeCloseTo(0.01, 7)
    expect(result.indices).toBeUndefined()
    expect(Array.from(result.colors!)).toEqual([1, 0, 0, 0, 1, 0])
  })

  it("triangulates a concave polygon recorded before its vertices", () => {
    const model = parsePly(
      ascii(`ply
format ascii 1.0
element face 1
${faces}
element vertex 5
${positions}
end_header
5 0 1 2 3 4
0 0 0
2 0 0
2 2 0
1 1 0
0 2 0
`)
    )
    expect(model.indices).toHaveLength(9)
    const area = Array.from(model.indices!).reduce(
      (sum, index, corner, indices) => {
        if (corner % 3) return sum
        const [a, b, c] = [
          index,
          indices[corner + 1]!,
          indices[corner + 2]!,
        ].map((i) => Array.from(model.positions.slice(i * 3, i * 3 + 2)))
        const twiceArea =
          (b![0]! - a![0]!) * (c![1]! - a![1]!) -
          (b![1]! - a![1]!) * (c![0]! - a![0]!)
        expect(twiceArea).toBeGreaterThan(0)
        return sum + twiceArea / 2
      },
      0
    )
    expect(area).toBe(3)
  })

  it.each([true, false])(
    "reads colors and faces with littleEndian=%s",
    (littleEndian) => {
      const result = parsePly(binaryMesh(littleEndian))
      expect(Array.from(result.positions)).toEqual([
        0, 0, 0, 10, 0, 0, 10, 10, 0, 0, 10, 0,
      ])
      expect(result.indices).toHaveLength(6)
      expect(result.colors?.[1]).toBeCloseTo(0.21586, 4)
      expect(result.colors?.[2]).toBe(1)
    }
  )

  it("retains a line-feed byte at the start of a payload after a bare CR header", () => {
    const header = new Uint8Array(
      ascii(
        "ply\rformat binary_little_endian 1.0\relement vertex 2\rproperty uchar x\rproperty uchar y\rproperty uchar z\rend_header\r"
      )
    )
    const data = new Uint8Array(header.length + 6)
    data.set(header)
    data.set([10, 0, 0, 20, 0, 0], header.length)
    expect(Array.from(parsePly(data.buffer).positions)).toEqual([
      0, 0, 0, 10, 0, 0,
    ])
  })

  it("rejects incomplete point lists and invalid face references", () => {
    const incomplete = binaryMesh(true).slice(0, -1)
    expect(() => parsePly(incomplete)).toThrow(RangeError)
    expect(() =>
      parsePly(
        ascii(
          `ply\nformat ascii 1.0\nelement vertex 3\n${positions}\nelement face 1\n${faces}\nend_header\n0 0 0\n1 0 0\n0 1 0\n3 0 1 9\n`
        )
      )
    ).toThrow("Invalid PLY face index")
  })
})
