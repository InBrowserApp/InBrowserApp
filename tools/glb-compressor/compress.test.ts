import { align4, makeGlb, readGlb } from "@workspace/model-mesh/glb-container"
import { MeshoptDecoder } from "meshoptimizer/decoder"
import { expect, test, vi } from "vitest"
import { compressGlb } from "./compress"
import { storedRaster } from "./texture-metadata"
import type { BufferRange, GlbDocument, Settings } from "./types"

const settings: Settings = {
  geometry: true,
  textures: true,
  quality: 80,
  maxSize: 256,
}
const meshopt = "EXT_meshopt_compression"
const webp = "EXT_texture_webp"

type Compressed = BufferRange & {
  count: number
  byteStride: number
  mode: string
}

function fixture(additional: object = {}) {
  const parts: BlobPart[] = []
  const views: BufferRange[] = []
  let length = 0
  function add(part: Uint8Array<ArrayBuffer>) {
    const offset = align4(length)
    parts.push(new Uint8Array(offset - length), part)
    length = offset + part.length
    return (
      views.push({ buffer: 0, byteOffset: offset, byteLength: part.length }) - 1
    )
  }
  const vertices = add(
    new Uint8Array(Float32Array.from({ length: 1536 }, (_, i) => i % 3).buffer)
  )
  const indices = add(
    new Uint8Array(Uint16Array.from({ length: 1536 }, (_, i) => i % 510).buffer)
  )
  const animation = add(
    new Uint8Array(new Float32Array([0, 0.25, 0.5, 1]).buffer)
  )
  const images = Array.from({ length: 4 }, (_, index) => ({
    mimeType: "image/png",
    bufferView: add(new Uint8Array(4096).fill(index + 1)),
  }))
  return new File(
    [
      makeGlb(
        {
          asset: { version: "2.0" },
          bufferViews: views,
          buffers: [{ byteLength: length }],
          accessors: [
            {
              bufferView: vertices,
              componentType: 5126,
              type: "VEC3",
              count: 512,
            },
            {
              bufferView: indices,
              componentType: 5123,
              type: "SCALAR",
              count: 1536,
            },
            {
              bufferView: animation,
              componentType: 5126,
              type: "SCALAR",
              count: 4,
            },
          ],
          nodes: [{ mesh: 0 }],
          meshes: [
            {
              primitives: [
                { attributes: { POSITION: 0 }, indices: 1, material: 0 },
              ],
            },
          ],
          textures: images.map((_, source) => ({ source })),
          images,
          materials: [
            {
              pbrMetallicRoughness: {
                baseColorTexture: { index: 0 },
                metallicRoughnessTexture: { index: 1 },
              },
              normalTexture: { index: 2 },
            },
            {
              alphaMode: "MASK",
              pbrMetallicRoughness: { baseColorTexture: { index: 3 } },
            },
            { emissiveTexture: { index: 1 } },
          ],
          animations: [
            { name: "Turn", samplers: [{ input: 2, output: 2 }], channels: [] },
          ],
          ...additional,
        },
        parts,
        length
      ),
    ],
    "sample.glb"
  )
}

function bytes(source: ReturnType<typeof readGlb>, range: BufferRange) {
  const start = range.byteOffset ?? 0
  return source.binary.subarray(start, start + range.byteLength)
}

const renderImage = () =>
  new Blob([new Uint8Array(100)], { type: "image/webp" })

test("round trips vertex and index bytes and keeps animation and data textures", async () => {
  const file = fixture()
  const encoder = vi.fn(async () => renderImage())
  const output = await compressGlb(file, settings, encoder)
  if (output.kind !== "ready") throw new Error("Expected compression result")
  expect(output).toMatchObject({
    geometry: 2,
    textures: 1,
    extensions: [meshopt, webp],
  })
  expect(output.blob.size).toBeLessThan(file.size)
  expect(encoder).toHaveBeenCalledTimes(1)
  expect(encoder).toHaveBeenCalledWith(expect.any(Blob), settings, false)
  const source = readGlb(await file.arrayBuffer())
  const result = readGlb(await output.blob.arrayBuffer())
  const sourceJson = source.document as GlbDocument & { animations: unknown }
  const resultJson = result.document as GlbDocument & { animations: unknown }
  expect(resultJson.extensionsRequired).toEqual([meshopt, webp])
  expect(resultJson.materials).toEqual(sourceJson.materials)
  expect(resultJson.animations).toEqual(sourceJson.animations)
  expect(resultJson.textures?.[0]).toEqual({
    extensions: { [webp]: { source: 0 } },
  })
  expect(resultJson.images?.map(({ mimeType }) => mimeType)).toEqual([
    "image/webp",
    "image/png",
    "image/png",
    "image/png",
  ])
  await MeshoptDecoder.ready
  for (const i of [0, 1]) {
    const view = resultJson.bufferViews![i]!
    const meta = view.extensions?.[meshopt] as Compressed
    expect(view.buffer).toBe(1)
    const decoded = new Uint8Array(view.byteLength)
    MeshoptDecoder.decodeGltfBuffer(
      decoded,
      meta.count,
      meta.byteStride,
      bytes(result, meta),
      meta.mode
    )
    expect(decoded).toEqual(bytes(source, sourceJson.bufferViews![i]!))
  }
  for (const i of [2, 4, 5, 6]) {
    expect(bytes(result, resultJson.bufferViews![i]!)).toEqual(
      bytes(source, sourceJson.bufferViews![i]!)
    )
  }
})

test("relocates an existing meshopt stream while converting its textures separately", async () => {
  const original = await compressGlb(fixture(), {
    ...settings,
    textures: false,
  })
  if (original.kind !== "ready") throw new Error("Expected meshopt result")
  const second = await compressGlb(
    new File([original.blob], "meshopt.glb"),
    { ...settings, geometry: false },
    async () => renderImage()
  )
  if (second.kind !== "ready") throw new Error("Expected texture result")
  expect(second).toMatchObject({ geometry: 0, textures: 1, extensions: [webp] })
  const before = readGlb(await original.blob.arrayBuffer())
  const after = readGlb(await second.blob.arrayBuffer())
  const view = (source: typeof before) =>
    (source.document as GlbDocument).bufferViews![0]!.extensions?.[
      meshopt
    ] as Compressed
  expect(bytes(before, view(before))).toEqual(bytes(after, view(after)))
})

test("returns no file if a valid GLB cannot be made smaller", async () => {
  const file = new File(
    [makeGlb({ asset: { version: "2.0" } }, [], 0)],
    "unchanged.glb"
  )
  expect(await compressGlb(file, settings)).toEqual({ kind: "unchanged" })
  expect(
    await compressGlb(
      fixture(),
      { ...settings, geometry: false },
      async () => new Blob([new Uint8Array(8192)], { type: "image/webp" })
    )
  ).toEqual({ kind: "unchanged" })
})

test("distinguishes malformed files, external resources and unmapped extensions", async () => {
  const packed = (json: object) =>
    new File(
      [makeGlb({ asset: { version: "2.0" }, ...json }, [], 0)],
      "test.glb"
    )
  expect(
    await compressGlb(new File(["not a glb"], "bad.glb"), settings)
  ).toEqual({ kind: "invalid" })
  expect(
    await compressGlb(
      packed({ buffers: [{ byteLength: 10, uri: "mesh.bin" }] }),
      settings
    )
  ).toEqual({ kind: "external" })
  expect(
    await compressGlb(
      packed({ extensions: { XYZ_stream: { buffer: 0, byteOffset: 12 } } }),
      settings
    )
  ).toEqual({ kind: "unmapped" })
})

test("does not encode a color texture also referenced by extension data", async () => {
  const model = fixture({
    extensions: {
      EXT_structural_metadata: {
        propertyTextures: [{ properties: { Id: { index: 0, channels: [0] } } }],
      },
    },
  })
  const encode = vi.fn(async () => renderImage())
  const result = await compressGlb(model, settings, encode)
  expect(result).toMatchObject({
    kind: "ready",
    textures: 0,
    extensions: [meshopt],
  })
  expect(encode).not.toHaveBeenCalled()
})

test("removes JPEG Exif metadata without altering the stored raster stream", async () => {
  const jpeg = new Uint8Array([
    0xff, 0xd8, 0xff, 0xe1, 0, 10, 69, 120, 105, 102, 0, 0, 10, 20, 0xff, 0xda,
    30, 40, 0xff, 0xd9,
  ])
  const decoded = storedRaster(jpeg, "image/jpeg")
  expect(decoded.hasAlpha).toBe(false)
  expect(new Uint8Array(await decoded.blob.arrayBuffer())).toEqual(
    new Uint8Array([0xff, 0xd8, 0xff, 0xda, 30, 40, 0xff, 0xd9])
  )
})

test("removes PNG eXIf while detecting a transparent palette", async () => {
  const signature = new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10])
  const exif = new Uint8Array([0, 0, 0, 0, 101, 88, 73, 102, 0, 0, 0, 0])
  const alpha = new Uint8Array([0, 0, 0, 1, 116, 82, 78, 83, 0, 0, 0, 0, 0])
  const png = new Uint8Array([...signature, ...exif, ...alpha])
  const decoded = storedRaster(png, "image/png")
  expect(decoded.hasAlpha).toBe(true)
  expect(new Uint8Array(await decoded.blob.arrayBuffer())).toEqual(
    new Uint8Array([...signature, ...alpha])
  )
})
