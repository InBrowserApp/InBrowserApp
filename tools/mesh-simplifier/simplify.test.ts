import { analyzeMesh } from "@workspace/model-mesh/inspect"
import { readMeshFile } from "@workspace/model-mesh/mesh-file"
import { isBinaryStl } from "@workspace/model-mesh/stl"
import { exportAsciiStl } from "@workspace/model-mesh/stl-export"
import {
  BoxGeometry,
  Group,
  IcosahedronGeometry,
  Mesh,
  PlaneGeometry,
} from "three"
import { OBJExporter } from "three/addons/exporters/OBJExporter.js"
import { expect, test } from "vitest"
import { example } from "./example"
import { triangleTarget } from "./model"
import { readSource, simplifyMesh } from "./simplify"
import { reduceTriangles } from "./topology"

async function inspect(file: File, format: "stl" | "obj") {
  return analyzeMesh(await readMeshFile(file, format))
}

test("simplifies the sample binary STL to fewer faces without opening the shell", async () => {
  const file = example()
  const input = await readSource(file)
  const original = await inspect(file, "stl")
  const result = await simplifyMesh(input, 40)
  if (!result.indices) throw new Error("Expected a simplified mesh")
  const after = await inspect(new File([result.blob], "result.stl"), "stl")
  expect(isBinaryStl(await result.blob.arrayBuffer())).toBe(true)
  expect(after.triangles).toBe(result.indices.length / 3)
  expect(after.triangles).toBeLessThan(original.triangles)
  expect(after.boundaryEdges).toBe(0)
  expect(after.inconsistentEdges).toBe(0)
})

test("preserves an open OBJ boundary, dimensions and offsets while reducing its interior", async () => {
  const plane = new Mesh(
    new PlaneGeometry(40, 20, 20, 10).translate(20, 10, 15)
  )
  const file = new File(
    ["mtllib unused.mtl\n", new OBJExporter().parse(plane)],
    "plane.obj"
  )
  const input = await readSource(file)
  const result = await simplifyMesh(input, 5)
  if (!result.indices) throw new Error("Expected a simplified plane")
  const text = await result.blob.text()
  expect(text).not.toMatch(/^(?:vn|vt|mtllib|usemtl)\b/m)
  const out = new File([text], "smaller.obj")
  const details = await inspect(out, "obj")
  const original = await inspect(file, "obj")
  expect(details.boundaryEdges).toBe(original.boundaryEdges)
  expect(details.surfaceArea).toBeCloseTo(800, 5)
  expect(details.triangles).toBeLessThan(original.triangles)
  expect(details.triangles).toBeGreaterThan(
    triangleTarget(original.triangles, 5)
  )
  const resultSource = await readSource(out)
  expect(
    Math.min(...resultSource.coordinates.filter((_, i) => i % 3 === 0))
  ).toBe(0)
  expect(
    Math.max(...resultSource.coordinates.filter((_, i) => i % 3 === 0))
  ).toBe(40)
  expect(resultSource.coordinates.filter((_, i) => i % 3 === 2)).toEqual(
    expect.arrayContaining([15])
  )
})

test("keeps ASCII STL coordinates in the original coordinate system", async () => {
  const plane = new Mesh(new PlaneGeometry(10, 10, 8, 8).translate(120, -5, 7))
  const file = new File([exportAsciiStl(plane)], "plate.stl")
  const input = await readSource(file)
  const result = await simplifyMesh(input, 50)
  if (!result.indices) throw new Error("Expected a simplified plate")
  const resultSource = await readSource(new File([result.blob], "smaller.stl"))
  expect(resultSource.binary).toBe(false)
  expect(resultSource.source.size).toEqual(input.source.size)
  expect(resultSource.coordinates[2]).toBe(7)
  expect(result.indices.length).toBeLessThan(input.source.indices.length)
})

test("does not manufacture a reduced result when all edges are already on the boundary", async () => {
  const triangle = new File(
    ["v 0 0 0\nv 1 0 0\nv 0 1 0\nf 1 2 3\n"],
    "triangle.obj"
  )
  const input = await readSource(triangle)
  expect(triangleTarget(100, 20)).toBe(20)
  expect(triangleTarget(1, 1)).toBe(1)
  expect(await simplifyMesh(input, 5)).toEqual({ indices: null })
})

test("locks the surrounding vertices and rejects a collapse that opens a closed mesh", () => {
  const coordinates = [0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1]
  const indices = new Uint32Array([0, 2, 1, 0, 1, 3, 1, 2, 3, 2, 0, 3])
  const source = {
    coordinates,
    indices,
    positions: new Float32Array(coordinates),
    size: [1, 1, 1],
    format: "stl",
  } as const
  const exposed: Uint8Array[] = []
  const result = reduceTriangles(
    {
      simplifyWithAttributes(
        _indices,
        _positions,
        _stride,
        _attrs,
        _attrStride,
        _weights,
        lock
      ) {
        exposed.push(lock!.slice())
        return [indices.slice(0, 9), 0]
      },
    },
    { ...source, size: [1, 1, 1] },
    coordinates,
    9
  )
  expect(result).toEqual(indices)
  expect(exposed[0]).toEqual(new Uint8Array(4))
  expect(exposed[1]).toEqual(new Uint8Array([1, 1, 1, 1]))
})

test("keeps a narrow distant OBJ surface through triangulation and export", async () => {
  const plane = new Mesh(new PlaneGeometry(8, 8, 8, 8))
  const outer = new OBJExporter()
    .parse(plane)
    .replace(/^v (\S+) /gm, (_, x: string) => `v ${2500000 + Number(x)} `)
  const strip =
    "\nv 2500005.02 -1 0\nv 2500005.09 -1 0\nv 2500005.09 1 0\nv 2500005.02 1 0\nf -4 -3 -2 -1\n"
  const input = await readSource(new File([outer, strip], "panels.obj"))
  const result = await simplifyMesh(input, 50)
  if (!result.indices) throw new Error("Expected to simplify the larger panel")
  const text = await result.blob.text()
  expect(text).toContain("v 2500005.02 ")
  expect(text).toContain("v 2500005.09 ")
  expect(result.indices.length).toBeLessThan(input.source.indices.length)
})

test("keeps a separate closed part smaller than the mesh-wide error limit", async () => {
  const model = new Group()
  model.add(new Mesh(new IcosahedronGeometry(100, 8)))
  model.add(new Mesh(new BoxGeometry(1, 1, 1).translate(0, 0, 120)))
  const input = await readSource(new File([exportAsciiStl(model)], "parts.stl"))
  const result = await simplifyMesh(input, 50)
  if (!result.indices) throw new Error("Expected to simplify the larger part")
  const output = new File([result.blob], "reduced.stl")
  const after = await inspect(output, "stl")
  expect(after).toMatchObject({
    shells: 2,
    boundaryEdges: 0,
    nonManifoldEdges: 0,
  })
  expect(after.triangles).toBeLessThan(input.source.indices.length / 3)
  expect(await result.blob.text()).toContain("120.5")
})
