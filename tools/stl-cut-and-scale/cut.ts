import type { ManifoldToplevel } from "manifold-3d"
import { axisIndexes, exportPart } from "./geometry"
import type { Axis, Operation, Triple, openStl } from "./geometry"

export function cutStl(
  kernel: ManifoldToplevel,
  {
    coordinates,
    center,
    min,
    max,
    binary,
  }: Awaited<ReturnType<typeof openStl>>,
  axis: Axis,
  plane: number
): Operation {
  if (!(plane > min[axis] && plane < max[axis])) return { kind: "noSplit" }
  const extent = Math.max(
    ...axisIndexes.map((index) => max[index] - min[index])
  )
  // Power-of-two normalization avoids rounding coordinates during conversion.
  const span = 2 ** Math.ceil(Math.log2(extent))
  const mesh = new kernel.Mesh({
    numProp: 3,
    vertProperties: Float32Array.from(
      coordinates,
      (value, i) => (value - center[i % 3]!) / span
    ),
    triVerts: Uint32Array.from(
      { length: coordinates.length / 3 },
      (_, index) => index
    ),
  })
  mesh.merge()
  let solid: InstanceType<ManifoldToplevel["Manifold"]>
  try {
    solid = new kernel.Manifold(mesh)
  } catch (error) {
    if (
      error instanceof Error &&
      "code" in error &&
      error.code === "NotManifold"
    ) {
      return { kind: "notSolid" }
    }
    throw error
  }
  try {
    if (solid.status() !== "NoError" || solid.volume() <= 0)
      return { kind: "notSolid" }
    const normal: Triple = [0, 0, 0]
    normal[axis] = 1
    const [positive, negative] = solid.splitByPlane(
      normal,
      (plane - center[axis]) / span
    )
    try {
      if (
        positive.isEmpty() ||
        negative.isEmpty() ||
        positive.volume() <= 0 ||
        negative.volume() <= 0
      ) {
        return { kind: "noSplit" }
      }
      return {
        kind: "cut",
        positive: exportPart(positive.getMesh(), center, span, binary),
        negative: exportPart(negative.getMesh(), center, span, binary),
      }
    } finally {
      positive.delete()
      negative.delete()
    }
  } finally {
    solid.delete()
  }
}
