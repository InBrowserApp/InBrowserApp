import createKernel from "manifold-3d"
import { analyzeMesh } from "@workspace/model-mesh/inspect"
import { readMeshFile } from "@workspace/model-mesh/mesh-file"
import { exportAsciiStl, exportStl } from "@workspace/model-mesh/stl-export"
import {
  BoxGeometry,
  BufferGeometry,
  ExtrudeGeometry,
  Float32BufferAttribute,
  Mesh,
  Path,
  Shape,
} from "three"
import { beforeAll, expect, test } from "vitest"
import { cutStl } from "./cut"
import { openStl, previewSource, scaleStl } from "./geometry"
import type { ManifoldToplevel } from "manifold-3d"

let kernel: ManifoldToplevel
beforeAll(async () => {
  kernel = await createKernel()
  kernel.setup()
})

function model(binary = true) {
  const box = new Mesh(new BoxGeometry(40, 24, 16).translate(20, -5, 13))
  return new File([binary ? exportStl(box) : exportAsciiStl(box)], "model.stl")
}

async function inspect(blob: Blob) {
  const file = new File([blob], "piece.stl")
  return {
    report: analyzeMesh(await readMeshFile(file, "stl")),
    box: await openStl(file),
  }
}

test("caps both halves at the original nonzero axis plane", async () => {
  const input = await openStl(model())
  const result = cutStl(kernel, input, 0, 10)
  expect(result.kind).toBe("cut")
  if (result.kind !== "cut") throw new Error("Missing cut")
  const positive = await inspect(result.positive.blob)
  const negative = await inspect(result.negative.blob)
  expect(positive.box.min).toEqual([10, -17, 5])
  expect(positive.box.max).toEqual([40, 7, 21])
  expect(negative.box.min).toEqual([0, -17, 5])
  expect(negative.box.max).toEqual([10, 7, 21])
  expect(positive.report).toMatchObject({
    boundaryEdges: 0,
    nonManifoldEdges: 0,
    inconsistentEdges: 0,
    volume: 11520,
  })
  expect(negative.report).toMatchObject({
    boundaryEdges: 0,
    nonManifoldEdges: 0,
    inconsistentEdges: 0,
    volume: 3840,
  })
})

test("keeps the through-hole on an annular cut and recovers original total volume", async () => {
  const ring = new Shape()
    .moveTo(-10, -10)
    .lineTo(10, -10)
    .lineTo(10, 10)
    .lineTo(-10, 10)
    .closePath()
  ring.holes.push(
    new Path()
      .moveTo(-4, -4)
      .lineTo(-4, 4)
      .lineTo(4, 4)
      .lineTo(4, -4)
      .closePath()
  )
  const model = new Mesh(
    new ExtrudeGeometry(ring, { depth: 10, bevelEnabled: false })
  )
  const input = await openStl(new File([exportAsciiStl(model)], "ring.stl"))
  const result = cutStl(kernel, input, 2, 5)
  if (result.kind !== "cut") throw new Error("Missing cut")
  for (const part of [result.positive, result.negative]) {
    const { report } = await inspect(part.blob)
    expect(report).toMatchObject({
      boundaryEdges: 0,
      nonManifoldEdges: 0,
      inconsistentEdges: 0,
    })
    expect(report.volume).toBeCloseTo((20 * 20 - 8 * 8) * 5, 3)
  }
})

test("leaves a surface editable when its boundary makes a solid cut impossible", async () => {
  const triangle = new File(
    [
      "solid test\nfacet normal 0 0 1\nouter loop\nvertex 0 0 0\nvertex 2 0 0\nvertex 0 2 0\nendloop\nendfacet\nendsolid test",
    ],
    "open.stl"
  )
  const input = await openStl(triangle)
  expect(cutStl(kernel, input, 0, 1)).toEqual({ kind: "notSolid" })
  expect(cutStl(kernel, input, 0, 2)).toEqual({ kind: "noSplit" })
  const result = scaleStl(input, 2)
  if (result.kind !== "scale") throw new Error("Missing scale")
  const scaled = await openStl(new File([result.blob], "scaled.stl"))
  expect(scaled.max).toEqual([4, 4, 0])
})

test.each([true, false])(
  "scales by percentage about the file origin (binary=%s)",
  async (binary) => {
    const input = await openStl(model(binary))
    const preview = previewSource(input)
    expect(preview.positions.slice(0, 3)).toEqual(new Float32Array([20, 12, 8]))
    const result = scaleStl(input, 0.5)
    if (result.kind !== "scale") throw new Error("Missing scale")
    const scaled = await openStl(new File([result.blob], "scaled.stl"))
    expect(scaled.min).toEqual([0, -8.5, 2.5])
    expect(scaled.max).toEqual([20, 3.5, 10.5])
    expect(scaled.binary).toBe(binary)
    expect(() => scaleStl(input, -1)).toThrow("Invalid STL scale")
  }
)

test("the built-in mounting bracket splits at its default cut position", async () => {
  const { example } = await import("./worker")
  const input = await openStl(await example())
  const result = cutStl(kernel, input, 2, input.center[2])
  if (result.kind !== "cut")
    throw new Error("The example must be a cuttable solid")
  for (const part of [result.positive, result.negative]) {
    const { report } = await inspect(part.blob)
    expect(report.boundaryEdges).toBe(0)
    expect(report.nonManifoldEdges).toBe(0)
  }
})

test("exports a thin off-origin binary STL cut in ASCII when float32 would collapse it", async () => {
  const box = new Mesh(new BoxGeometry(1, 1, 1).translate(5000.5, 0.5, 0.5))
  const input = await openStl(new File([exportStl(box)], "offset.stl"))
  const result = cutStl(kernel, input, 0, 5000.0001)
  if (result.kind !== "cut") throw new Error("Missing thin cut")
  const thin = await inspect(result.negative.blob)
  expect(thin.box.binary).toBe(false)
  expect(thin.box.max[0]).toBeCloseTo(5000.0001, 7)
  expect(thin.report).toMatchObject({
    boundaryEdges: 0,
    nonManifoldEdges: 0,
    degenerateFaces: 0,
  })
})

test("keeps both faces of a distant thin wall when scaling would round them together", async () => {
  const box = new Mesh(
    new BoxGeometry(0.0078125, 1, 1).translate(100000.01171875, 0.5, 0.5)
  )
  const input = await openStl(new File([exportStl(box)], "wall.stl"))
  const result = scaleStl(input, 0.7)
  if (result.kind !== "scale") throw new Error("Missing scale")
  const scaled = await inspect(result.blob)
  expect(scaled.box.binary).toBe(false)
  expect(scaled.box.max[0] - scaled.box.min[0]).toBeCloseTo(0.0078125 * 0.7, 8)
  expect(scaled.report.degenerateFaces).toBe(0)
})

test("keeps the winding of a narrow face when float32 rounding would flip it", async () => {
  const coordinates = [
    5000, 5000, 0, 5000.0009765625, 5000.00146484375, 0, 5000.00146484375,
    5000.00244140625, 0,
  ]
  const mesh = new Mesh(
    new BufferGeometry().setAttribute(
      "position",
      new Float32BufferAttribute(coordinates, 3)
    )
  )
  const result = scaleStl(
    await openStl(new File([exportStl(mesh)], "face.stl")),
    0.9
  )
  if (result.kind !== "scale") throw new Error("Missing scale")
  const stl = await result.blob.text()
  expect(stl).toContain("facet normal 0 0 1")
  expect(stl).toContain("vertex 4500 4500 0")
})
