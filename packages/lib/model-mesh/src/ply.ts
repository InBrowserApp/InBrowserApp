import {
  BufferAttribute,
  BufferGeometry,
  DoubleSide,
  Mesh,
  MeshStandardMaterial,
} from "three"

import { createPointCloud, defaultPointSize } from "./point-cloud"
import { readPointFile } from "./read-point-file"
import type { PlyData } from "./ply-data"

export type PlySummary = {
  vertices: number
  triangles: number
  pointSize?: number
}

function readPly(file: File, signal: AbortSignal) {
  signal.throwIfAborted()
  const worker = new Worker(new URL("./ply.worker.ts", import.meta.url), {
    type: "module",
  })
  return readPointFile<PlyData>(worker, file, signal)
}

export async function loadPly(file: File, signal: AbortSignal) {
  const { positions, normals, colors, indices } = await readPly(file, signal)
  signal.throwIfAborted()
  const geometry = new BufferGeometry()
  geometry.setAttribute("position", new BufferAttribute(positions, 3))
  if (colors) geometry.setAttribute("color", new BufferAttribute(colors, 3))
  const material = {
    color: colors ? 0xffffff : 0x659ce8,
    vertexColors: Boolean(colors),
  }
  const ply: PlySummary = {
    vertices: positions.length / 3,
    triangles: (indices?.length ?? 0) / 3,
  }
  if (!indices) {
    return {
      object: createPointCloud(geometry),
      ply: { ...ply, pointSize: defaultPointSize },
    }
  }
  geometry.setIndex(new BufferAttribute(indices, 1))
  if (normals) geometry.setAttribute("normal", new BufferAttribute(normals, 3))
  else geometry.computeVertexNormals()
  return {
    object: new Mesh(
      geometry,
      new MeshStandardMaterial({ ...material, side: DoubleSide })
    ),
    ply,
  }
}
