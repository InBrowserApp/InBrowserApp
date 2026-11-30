import {
  BufferAttribute,
  BufferGeometry,
  DoubleSide,
  Mesh,
  MeshStandardMaterial,
  Points,
  PointsMaterial,
} from "three"

import type { PlyData } from "./ply-data"

const defaultPlyPointSize = 3
export type PlySummary = {
  vertices: number
  triangles: number
  pointSize?: number
}

async function readPly(file: File, signal: AbortSignal) {
  signal.throwIfAborted()
  const buffer = await file.arrayBuffer()
  signal.throwIfAborted()
  const worker = new Worker(new URL("./ply.worker.ts", import.meta.url), {
    type: "module",
  })
  let abort: () => void
  return new Promise<PlyData>((resolve, reject) => {
    abort = () => reject(signal.reason)
    signal.addEventListener("abort", abort, { once: true })
    worker.onmessage = ({ data }: MessageEvent<PlyData | null>) => {
      if (data) resolve(data)
      else reject(new Error("Invalid PLY data"))
    }
    worker.onmessageerror = () =>
      reject(new Error("Invalid PLY reader response"))
    worker.onerror = (event) => {
      event.preventDefault()
      reject(event.error ?? new Error(event.message))
    }
    worker.postMessage(buffer, [buffer])
  }).finally(() => {
    signal.removeEventListener("abort", abort)
    worker.terminate()
  })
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
      object: new Points(
        geometry,
        new PointsMaterial({
          ...material,
          size: defaultPlyPointSize,
          sizeAttenuation: false,
        })
      ),
      ply: { ...ply, pointSize: defaultPlyPointSize },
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
