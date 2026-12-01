import { makeGlb } from "@workspace/model-mesh/glb-container"
import { expect, test } from "vitest"
import { unpackGlb } from "./unpack"

const asset = { version: "2.0" }
const bytes = Uint8Array.of(8, 1, 2, 3, 9, 4, 5, 6, 7, 10, 11, 12)

function model(
  document: Record<string, unknown>,
  data: Uint8Array<ArrayBuffer> = new Uint8Array(),
  name = "model.glb"
) {
  return new File([makeGlb({ asset, ...document }, [data], data.length)], name)
}

async function data(blob: Blob) {
  return [...new Uint8Array(await blob.arrayBuffer())]
}

test("extracts embedded textures in order and trims their unused binary tail", async () => {
  const { zipName, gltf, bin, textures, external } = await unpackGlb(
    model(
      {
        buffers: [{ byteLength: 12 }],
        bufferViews: [
          { buffer: 0, byteLength: 4 },
          { buffer: 0, byteOffset: 4, byteLength: 4 },
          { buffer: 0, byteOffset: 8, byteLength: 4 },
        ],
        accessors: [{ bufferView: 0 }],
        images: [
          { name: "../sheet.png", bufferView: 1, mimeType: "image/png" },
          { name: "../sheet.png", bufferView: 2, mimeType: "image/jpeg" },
        ],
        materials: [{ name: "Paint" }],
        animations: [{ name: "Move" }],
      },
      bytes,
      "Paint #2.GLB"
    )
  )
  expect(zipName).toBe("Paint #2-gltf.zip")
  expect(external).toEqual([])
  expect(await data(bin!)).toEqual([8, 1, 2, 3])
  expect(textures.map(({ path }) => path)).toEqual([
    "textures/01-_sheet.png",
    "textures/02-_sheet.jpg",
  ])
  expect(await data(textures[0]!.file)).toEqual([9, 4, 5, 6])
  expect(await data(textures[1]!.file)).toEqual([7, 10, 11, 12])
  const document = JSON.parse(await gltf.text())
  expect(document.buffers).toEqual([{ byteLength: 4, uri: "Paint%20%232.bin" }])
  expect(document.bufferViews).toHaveLength(1)
  expect(document.images[0]).toEqual({
    name: "../sheet.png",
    mimeType: "image/png",
    uri: "textures/01-_sheet.png",
  })
  expect(document.accessors).toEqual([{ bufferView: 0 }])
  expect(document.materials).toEqual([{ name: "Paint" }])
  expect(document.animations).toEqual([{ name: "Move" }])
})

test.each(["extensionsUsed", "extensionsRequired"])(
  "retains binary offsets when %s contains an extension",
  async (key) => {
    const result = await unpackGlb(
      model(
        {
          [key]: ["KHR_texture_basisu"],
          buffers: [{ byteLength: 12 }],
          bufferViews: [
            { buffer: 0, byteLength: 4 },
            { buffer: 0, byteOffset: 4, byteLength: 4 },
            { buffer: 0, byteOffset: 8, byteLength: 4 },
          ],
          images: [
            { bufferView: 1, mimeType: "image/ktx2" },
            { bufferView: 2, mimeType: "image/webp" },
          ],
          textures: [{ extensions: { KHR_texture_basisu: { source: 0 } } }],
        },
        bytes
      )
    )
    expect(await data(result.bin!)).toEqual([...bytes])
    expect(result.textures.map(({ file }) => file.name)).toEqual([
      "01-texture.ktx2",
      "02-texture.webp",
    ])
    const document = JSON.parse(await result.gltf.text())
    expect(document.textures).toEqual([
      { extensions: { KHR_texture_basisu: { source: 0 } } },
    ])
  }
)

test("keeps a trailing image view when it also belongs to an accessor", async () => {
  const result = await unpackGlb(
    model(
      {
        buffers: [{ byteLength: 12 }],
        bufferViews: [
          { buffer: 0, byteOffset: 0, byteLength: 4 },
          { buffer: 0, byteOffset: 4, byteLength: 4 },
          { buffer: 0, byteOffset: 8, byteLength: 4 },
        ],
        accessors: [
          { sparse: { indices: { bufferView: 0 }, values: { bufferView: 2 } } },
        ],
        images: [{ bufferView: 2, mimeType: "image/png" }],
      },
      bytes
    )
  )
  expect(await data(result.bin!)).toEqual([...bytes])
  expect(JSON.parse(await result.gltf.text()).bufferViews).toHaveLength(3)
})

test("extracts data URI images and images in a shared data URI buffer", async () => {
  const result = await unpackGlb(
    model({
      buffers: [
        { byteLength: 2, uri: "data:application/octet-stream;base64,AAE=" },
      ],
      bufferViews: [{ buffer: 0, byteLength: 2 }],
      images: [
        { uri: "data:image/png;charset=utf-8;base64,AAE=" },
        { bufferView: 0, mimeType: "image/avif" },
        { bufferView: 0, mimeType: "image/custom" },
      ],
    })
  )
  expect(result.bin).toBeUndefined()
  expect(result.textures.map(({ file }) => file.name)).toEqual([
    "01-texture.png",
    "02-texture.avif",
    "03-texture.bin",
  ])
  expect(await data(result.textures[1]!.file)).toEqual([0, 1])
  expect(await data(result.textures[2]!.file)).toEqual([0, 1])
})

test("preserves original external paths and can export an untextured scene", async () => {
  const result = await unpackGlb(
    model(
      {
        buffers: [{ byteLength: 12, uri: "shared/data.bin" }],
        bufferViews: [{ buffer: 0, byteLength: 2 }],
        images: [
          { uri: "../albedo.png" },
          { uri: "../albedo.png" },
          { bufferView: 0, mimeType: "image/png" },
        ],
      },
      undefined,
      ".glb"
    )
  )
  expect(result.zipName).toBe("model-gltf.zip")
  expect(result.external).toEqual(["shared/data.bin", "../albedo.png"])
  expect(result.textures).toEqual([])
  expect(result.bin).toBeUndefined()
  const scene = await unpackGlb(
    model({ scenes: [{ nodes: [0] }], nodes: [{}] })
  )
  expect(scene.textures).toEqual([])
  expect(scene.bin).toBeUndefined()
  const binOnly = await unpackGlb(
    model({ buffers: [{ byteLength: 12 }] }, bytes)
  )
  expect(await data(binOnly.bin!)).toEqual([...bytes])
})

test("retains the buffer when embedded images are the only binary data", async () => {
  const result = await unpackGlb(
    model(
      {
        buffers: [{ byteLength: 12 }, { byteLength: 4, uri: "other.bin" }],
        bufferViews: [
          { buffer: 1, byteLength: 4 },
          { buffer: 0, byteLength: 12 },
        ],
        images: [{ bufferView: 1, mimeType: "image/png" }],
      },
      bytes
    )
  )
  expect(await data(result.bin!)).toEqual([...bytes])
  expect(result.textures).toHaveLength(1)
})

test("rejects malformed containers, missing data, and invalid image ranges", async () => {
  await expect(unpackGlb(model({ asset: { version: "1.0" } }))).rejects.toThrow(
    "Expected GLB 2.0"
  )
  for (const length of [0, 13, 1.5]) {
    await expect(
      unpackGlb(model({ buffers: [{ byteLength: length }] }, bytes))
    ).rejects.toThrow("buffer length")
  }
  await expect(
    unpackGlb(model({ images: [{ bufferView: 0 }] }))
  ).rejects.toThrow("image buffer view")
  for (const view of [
    { buffer: 1, byteLength: 4 },
    { buffer: 0, byteLength: 4, byteOffset: 0.5 },
    { buffer: 0, byteLength: 1.5 },
    { buffer: 0, byteLength: 4, byteOffset: -1 },
    { buffer: 0, byteLength: 0 },
    { buffer: 0, byteLength: 13 },
  ]) {
    await expect(
      unpackGlb(
        model(
          {
            buffers: [{ byteLength: 12 }],
            bufferViews: [view],
            images: [{ bufferView: 0 }],
          },
          bytes
        )
      )
    ).rejects.toThrow("image range")
  }
  await expect(
    unpackGlb(
      model({
        buffers: [
          { byteLength: 2, uri: "data:application/octet-stream;base64,AA==" },
        ],
        bufferViews: [{ buffer: 0, byteLength: 2 }],
        images: [{ bufferView: 0 }],
      })
    )
  ).rejects.toThrow("data buffer length")
})

test("keeps generated paths separate from existing external references", async () => {
  const result = await unpackGlb(
    model(
      {
        buffers: [{ byteLength: 12 }, { byteLength: 4, uri: "MODEL.BIN" }],
        bufferViews: [{ buffer: 0, byteLength: 12 }],
        images: [
          { bufferView: 0, mimeType: "image/png" },
          { uri: "textures/%30%31-texture.png?version=2" },
          { uri: "https://assets.example/model.gltf" },
          { uri: "%invalid.png" },
        ],
      },
      bytes
    )
  )
  expect(result.bin?.name).toBe("model-2.bin")
  expect(result.gltf.name).toBe("model.gltf")
  expect(result.textures[0]?.path).toBe("textures/01-texture-2.png")
  expect(result.external).toEqual([
    "MODEL.BIN",
    "textures/%30%31-texture.png?version=2",
    "https://assets.example/model.gltf",
    "%invalid.png",
  ])
})

test("does not generate a file over an external directory or a directory over an external file", async () => {
  const result = await unpackGlb(
    model(
      {
        buffers: [{ byteLength: 12 }, { byteLength: 4, uri: "textures" }],
        bufferViews: [{ buffer: 0, byteLength: 12 }],
        images: [
          { bufferView: 0, mimeType: "image/png" },
          { uri: "textures/../textures-2" },
          { uri: "model.gltf/paint.png" },
        ],
      },
      bytes
    )
  )
  expect(result.gltf.name).toBe("model-2.gltf")
  expect(result.textures[0]?.path).toBe("textures-3/01-texture.png")
  expect(JSON.parse(await result.gltf.text()).images[0].uri).toBe(
    "textures-3/01-texture.png"
  )
})

test("reports additional binary chunks that have no separate glTF representation", async () => {
  const source = await model({
    extensionsUsed: ["VENDOR_other_chunk"],
    extensionsRequired: ["VENDOR_other_chunk"],
    extensions: { VENDOR_other_chunk: { chunkType: 0x11111111 } },
  }).arrayBuffer()
  const contents = new Uint8Array(source.byteLength + 12)
  contents.set(new Uint8Array(source))
  const view = new DataView(contents.buffer)
  view.setUint32(8, contents.byteLength, true)
  view.setUint32(source.byteLength, 4, true)
  view.setUint32(source.byteLength + 4, 0x11111111, true)
  view.setUint32(source.byteLength + 8, 0x1234, true)
  await expect(
    unpackGlb(new File([contents], "custom.glb"))
  ).rejects.toMatchObject({
    cause: "extraChunks",
  })
})
