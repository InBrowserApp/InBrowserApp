import { expect, test } from "vitest"
import { parseObj } from "./obj"
import { convertPly } from "./ply-convert"

const position = "property float x\nproperty float y\nproperty float z"
const face = "element face 1\nproperty list uchar int vertex_indices"
const ascii = (text: string) => new TextEncoder().encode(text).buffer

function binaryQuad(little: boolean) {
  const header = new TextEncoder().encode(
    `ply\nformat binary_${little ? "little" : "big"}_endian 1.0\nelement vertex 4\n${position}\n${face}\nend_header\n`
  )
  const bytes = new Uint8Array(header.length + 65)
  bytes.set(header)
  const data = new DataView(bytes.buffer)
  const vertices = [12, 20, 30, 52, 20, 30, 52, 45, 30, 12, 45, 30]
  vertices.forEach((value, index) =>
    data.setFloat32(header.length + index * 4, value, little)
  )
  bytes[header.length + 48] = 4
  for (let i = 0; i < 4; i++)
    data.setInt32(header.length + 49 + i * 4, i, little)
  return bytes.buffer
}

test.each([true, false])(
  "exports both binary PLY byte orders to positioned STL triangles, little-endian=%s",
  async (little) => {
    const result = convertPly(binaryQuad(little), "stl")
    if (result.kind !== "ready")
      throw new Error("Conversion did not produce STL")
    expect(result.blob.type).toBe("model/stl")
    const data = new DataView(await result.blob.arrayBuffer())
    expect(data.getUint32(80, true)).toBe(2)
    const coordinates: number[][] = []
    for (let face = 0; face < 2; face++) {
      for (let i = 0; i < 3; i++) {
        const offset = 96 + face * 50 + i * 12
        coordinates.push(
          [0, 4, 8].map((axis) => data.getFloat32(offset + axis, true))
        )
      }
    }
    expect(coordinates).toContainEqual([12, 20, 30])
    expect(coordinates).toContainEqual([52, 45, 30])
  }
)

test("writes indexed OBJ faces with source coordinates and supplied normals", async () => {
  const input = ascii(
    `ply\nformat ascii 1.0\nelement vertex 3\n${position}\nproperty float nx\nproperty float ny\nproperty float nz\n${face}\nend_header\n4 9 11 0 0 1\n6 9 11 0 0 1\n6 11 11 0 0 1\n3 0 1 2\n`
  )
  const result = convertPly(input, "obj")
  if (result.kind !== "ready") throw new Error("Conversion did not produce OBJ")
  const obj = await result.blob.text()
  expect(obj).toContain("v 4 9 11")
  expect(obj).toContain("vn 0 0 1")
  expect(obj).toContain("f 1//1 2//2 3//3")
})

test("exports a point cloud as OBJ points and leaves STL for surfaces", async () => {
  const input = ascii(
    `ply\nformat ascii 1.0\nelement vertex 2\n${position}\nend_header\n100 8 9\n101 10 11\n`
  )
  expect(convertPly(input, "stl")).toEqual({ kind: "pointCloud" })
  const result = convertPly(input, "obj")
  if (result.kind !== "ready") throw new Error("Conversion did not produce OBJ")
  const obj = await result.blob.text()
  expect(parseObj(obj).children[0]?.type).toBe("Points")
  expect(obj).toMatch(/v 100 8 9\nv 101 10 11\np 1 2/)
})

const doublePosition = position.replaceAll("float", "double")

test("keeps distinct double-precision OBJ coordinates across a wide extent", async () => {
  const input = ascii(
    `ply\nformat ascii 1.0\nelement vertex 3\n${doublePosition}\n${face}\nend_header\n0 0 0\n100000000 1 0\n100000001 1 0\n3 0 1 2\n`
  )
  const result = convertPly(input, "obj")
  if (result.kind !== "ready") throw new Error("Conversion did not produce OBJ")
  expect(await result.blob.text()).toMatch(/v 100000000 1 0\nv 100000001 1 0/)
})

test("suggests OBJ when finite source coordinates exceed the STL range", async () => {
  const input = ascii(
    `ply\nformat ascii 1.0\nelement vertex 3\n${doublePosition}\n${face}\nend_header\n1e40 0 0\n1e40 1 0\n1e40 0 1\n3 0 1 2\n`
  )
  expect(convertPly(input, "stl")).toEqual({ kind: "stlRange" })
  const result = convertPly(input, "obj")
  if (result.kind !== "ready") throw new Error("Conversion did not produce OBJ")
  expect(await result.blob.text()).toContain("v 1e+40 0 1")
})

test("ignores an unused out-of-range vertex when writing STL faces", () => {
  const input = ascii(
    `ply\nformat ascii 1.0\nelement vertex 4\n${doublePosition}\n${face}\nend_header\n0 0 0\n1 0 0\n0 1 0\n1e40 0 1\n3 0 1 2\n`
  )
  expect(convertPly(input, "stl").kind).toBe("ready")
})

test("triangulates a small quadrilateral far from the source origin", async () => {
  const input = ascii(
    `ply\nformat ascii 1.0\nelement vertex 4\n${doublePosition}\n${face}\nend_header\n1000000000000000 1000000000000000 0\n1000000000000001 1000000000000000 0\n1000000000000001 1000000000000001 0\n1000000000000000 1000000000000001 0\n4 0 1 2 3\n`
  )
  const result = convertPly(input, "obj")
  if (result.kind !== "ready") throw new Error("Conversion did not produce OBJ")
  expect((await result.blob.text()).match(/^f /gm)).toHaveLength(2)
})
