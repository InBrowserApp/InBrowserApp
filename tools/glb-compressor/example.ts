import { align4, makeGlb } from "@workspace/model-mesh/glb-container"
import { TorusKnotGeometry } from "three"
import type { BufferView } from "./types"

async function exampleTexture() {
  const canvas = new OffscreenCanvas(512, 512)
  const context = canvas.getContext("2d")
  if (!context) throw new Error("Could not create example texture")
  const image = context.createImageData(512, 512)
  let seed = 1
  for (let y = 0; y < 512; y++) {
    for (let x = 0; x < 512; x++) {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
      const noise = (seed >>> 28) - 7
      const band = Math.sin((x * Math.PI) / 24 + Math.sin((y * Math.PI) / 36))
      const i = 4 * (512 * y + x)
      image.data[i] = 48 + 33 * band + noise
      image.data[i + 1] = 140 + 45 * band + noise
      image.data[i + 2] = 170 + 30 * band + noise
      image.data[i + 3] = 255
    }
  }
  context.putImageData(image, 0, 0)
  return canvas.convertToBlob({ type: "image/png" })
}

export async function example() {
  const mesh = new TorusKnotGeometry(1, 0.3, 256, 48)
  mesh.computeBoundingBox()
  const bounds = mesh.boundingBox!
  const position = mesh.getAttribute("position")
  const normal = mesh.getAttribute("normal")
  const uv = mesh.getAttribute("uv")
  const indices = mesh.index!
  const parts: BlobPart[] = []
  const bufferViews: BufferView[] = []
  let length = 0
  function append(data: ArrayBufferView | Blob) {
    const byteOffset = align4(length)
    if (byteOffset > length) parts.push(new Uint8Array(byteOffset - length))
    const payload =
      data instanceof Blob
        ? data
        : new Uint8Array(
            new Uint8Array(data.buffer, data.byteOffset, data.byteLength)
          )
    const byteLength =
      payload instanceof Blob ? payload.size : payload.byteLength
    parts.push(payload)
    length = byteOffset + byteLength
    return bufferViews.push({ buffer: 0, byteOffset, byteLength }) - 1
  }
  const texture = await exampleTexture()
  const glb = makeGlb(
    {
      asset: { version: "2.0" },
      scene: 0,
      scenes: [{ nodes: [0] }],
      nodes: [{ mesh: 0, name: "Patterned knot" }],
      meshes: [
        {
          primitives: [
            {
              attributes: { POSITION: 0, NORMAL: 1, TEXCOORD_0: 2 },
              indices: 3,
              material: 0,
            },
          ],
        },
      ],
      accessors: [
        {
          bufferView: append(position.array),
          componentType: 5126,
          type: "VEC3",
          count: position.count,
          min: bounds.min.toArray(),
          max: bounds.max.toArray(),
        },
        {
          bufferView: append(normal.array),
          componentType: 5126,
          type: "VEC3",
          count: normal.count,
        },
        {
          bufferView: append(uv.array),
          componentType: 5126,
          type: "VEC2",
          count: uv.count,
        },
        {
          bufferView: append(indices.array),
          componentType: 5123,
          type: "SCALAR",
          count: indices.count,
        },
        {
          bufferView: append(new Float32Array([0, 2, 4, 6])),
          componentType: 5126,
          type: "SCALAR",
          count: 4,
          min: [0],
          max: [6],
        },
        {
          bufferView: append(
            new Float32Array([
              0,
              0,
              0,
              1,
              0,
              Math.sqrt(0.5),
              0,
              Math.sqrt(0.5),
              0,
              Math.sqrt(0.5),
              0,
              -Math.sqrt(0.5),
              0,
              0,
              0,
              -1,
            ])
          ),
          componentType: 5126,
          type: "VEC4",
          count: 4,
        },
      ],
      animations: [
        {
          name: "Orbit",
          samplers: [{ input: 4, output: 5 }],
          channels: [{ sampler: 0, target: { node: 0, path: "rotation" } }],
        },
      ],
      textures: [{ source: 0 }],
      materials: [
        {
          pbrMetallicRoughness: {
            baseColorTexture: { index: 0 },
            metallicFactor: 0.05,
            roughnessFactor: 0.78,
          },
        },
      ],
      images: [{ bufferView: append(texture), mimeType: "image/png" }],
      buffers: [{ byteLength: length }],
      bufferViews,
    },
    parts,
    length
  )
  mesh.dispose()
  return new File([glb], "patterned-knot.glb", { type: "model/gltf-binary" })
}
