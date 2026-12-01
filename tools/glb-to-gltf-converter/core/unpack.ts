import { readGlb } from "@workspace/model-mesh/glb-container"

type Buffer = { byteLength: number; uri?: string }
type BufferView = { buffer: number; byteOffset?: number; byteLength: number }
type Image = {
  name?: string
  bufferView?: number
  mimeType?: string
  uri?: string
}
type Accessor = {
  bufferView?: number
  sparse?: {
    indices: { bufferView: number }
    values: { bufferView: number }
  }
}
type Document = {
  asset?: { version?: string }
  buffers?: Buffer[]
  bufferViews?: BufferView[]
  accessors?: Accessor[]
  images?: Image[]
  extensionsRequired?: string[]
  extensionsUsed?: string[]
}
type Texture = { file: File; path: string }

const imageExtensions: Readonly<Record<string, string>> = {
  "image/png": "png",
  "image/jpeg": "jpg",
  "image/webp": "webp",
  "image/ktx2": "ktx2",
  "image/avif": "avif",
  "image/vnd-ms.dds": "dds",
}

const isDataUri = (uri: string) => /^data:/i.test(uri)

function safeStem(name: string, fallback: string) {
  const stem = name
    .replace(/[<>:"/\\|?*\p{Cc}\p{Cs}]/gu, "_")
    .replace(/^[. ]+|[. ]+$/g, "")
  return stem || fallback
}

function allocatePaths(externals: string[]) {
  const base = "https://model.invalid/"
  const paths = new Set<string>()
  for (const uri of externals) {
    try {
      const url = new URL(uri, base)
      if (url.href.startsWith(base)) {
        paths.add(decodeURIComponent(url.pathname.slice(1)).toLowerCase())
      }
    } catch {
      // Preserve unmatched references verbatim in the exported JSON.
    }
  }
  let textureDirectory = "textures"
  for (let index = 2; paths.has(textureDirectory); index++) {
    textureDirectory = `textures-${index}`
  }
  function conflicts(name: string) {
    const key = name.toLowerCase()
    return (
      paths.has(key) || [...paths].some((path) => path.startsWith(key + "/"))
    )
  }
  function allocateFile(path: string) {
    const dot = path.lastIndexOf(".")
    let name = path
    for (let index = 2; conflicts(name); index++) {
      name = path.slice(0, dot) + "-" + index + path.slice(dot)
    }
    paths.add(name.toLowerCase())
    return name
  }
  return { allocateFile, textureDirectory }
}

function trimImageTail(
  document: Document,
  binary: Uint8Array<ArrayBuffer>,
  imageViews: Set<number>
) {
  const views = document.bufferViews ?? []
  if (document.extensionsUsed?.length || document.extensionsRequired?.length)
    return binary

  const geometryViews = new Set<number>()
  for (const { bufferView, sparse } of document.accessors ?? []) {
    if (bufferView !== undefined) geometryViews.add(bufferView)
    if (sparse) {
      geometryViews.add(sparse.indices.bufferView)
      geometryViews.add(sparse.values.bufferView)
    }
  }

  let count = views.length
  while (imageViews.has(count - 1) && !geometryViews.has(count - 1)) count--
  if (count === views.length) return binary
  const kept = views.slice(0, count)
  const end = kept.reduce(
    (end, view) =>
      view.buffer === 0
        ? Math.max(end, (view.byteOffset ?? 0) + view.byteLength)
        : end,
    0
  )
  // Keep the original buffer when there is no remaining binary data.
  if (end <= 0 || end > binary.byteLength) return binary
  document.bufferViews = kept
  return binary.subarray(0, end)
}

export async function unpackGlb(file: File) {
  const result = readGlb(await file.arrayBuffer())
  if (result.extraChunks)
    throw new Error("Unsupported additional GLB chunks", {
      cause: "extraChunks",
    })
  const document = result.document as Document | null
  if (document?.asset?.version !== "2.0") throw new Error("Expected GLB 2.0")

  const buffers = document.buffers ?? []
  const views = document.bufferViews ?? []
  const base = safeStem(file.name.replace(/\.glb$/i, ""), "model")
  const binaryBuffer = buffers[0]?.uri === undefined ? buffers[0] : undefined
  const byteLength = binaryBuffer?.byteLength ?? 0
  if (
    binaryBuffer &&
    (!Number.isSafeInteger(byteLength) ||
      byteLength <= 0 ||
      byteLength > result.binary.length)
  )
    throw new Error("Invalid GLB buffer length")

  const glbBinary = result.binary.subarray(0, byteLength)
  const images = document.images ?? []
  const external = [
    ...new Set(
      [...buffers, ...images].flatMap(({ uri }) =>
        uri && !isDataUri(uri) ? [uri] : []
      )
    ),
  ]
  const { allocateFile, textureDirectory } = allocatePaths(external)
  const dataBuffers = new Map<number, Promise<Blob>>()
  const imageViews = new Set<number>()
  const textures: Texture[] = []
  async function imageBytes(image: Image) {
    if (image.uri) {
      if (isDataUri(image.uri)) return (await fetch(image.uri)).blob()
      return
    }
    const view = views[image.bufferView!]
    if (!view) throw new Error("Invalid GLB image buffer view")

    const offset = view.byteOffset ?? 0
    const end = offset + view.byteLength
    const buffer = buffers[view.buffer]
    if (
      !buffer ||
      !Number.isSafeInteger(offset) ||
      !Number.isSafeInteger(view.byteLength) ||
      offset < 0 ||
      view.byteLength <= 0 ||
      end > buffer.byteLength
    )
      throw new Error("Invalid GLB image range")

    if (view.buffer === 0 && binaryBuffer) {
      imageViews.add(image.bufferView!)
      return new Blob([glbBinary.subarray(offset, end)], {
        type: image.mimeType,
      })
    }
    const uri = buffer.uri
    if (!uri || !isDataUri(uri)) return
    let data = dataBuffers.get(view.buffer)
    if (!data) {
      data = fetch(uri).then((response) => response.blob())
      dataBuffers.set(view.buffer, data)
    }
    const bytes = await data
    if (end > bytes.size) throw new Error("Invalid glTF data buffer length")
    return bytes.slice(offset, end, image.mimeType)
  }

  for (const [index, image] of images.entries()) {
    const blob = await imageBytes(image)
    if (!blob) continue
    const mime = (image.mimeType ?? blob.type)
      .split(";", 1)[0]!
      .trim()
      .toLowerCase()
    const extension = imageExtensions[mime] ?? "bin"
    const stem = safeStem(
      (image.name ?? "").replace(/\.(png|jpe?g|webp|ktx2|avif|dds)$/i, ""),
      "texture"
    )
    const path = allocateFile(
      `${textureDirectory}/${String(index + 1).padStart(2, "0")}-${stem}.${extension}`
    )
    const name = path.slice(textureDirectory.length + 1)
    image.uri = `${textureDirectory}/${encodeURIComponent(name)}`
    if (image.mimeType) image.mimeType = mime
    delete image.bufferView
    textures.push({ file: new File([blob], name, { type: mime }), path })
  }

  let bin: File | undefined
  if (binaryBuffer) {
    const bytes = trimImageTail(document, glbBinary, imageViews)
    const name = allocateFile(`${base}.bin`)
    binaryBuffer.uri = encodeURIComponent(name)
    binaryBuffer.byteLength = bytes.byteLength
    bin = new File([bytes], name, { type: "application/octet-stream" })
  }

  return {
    zipName: `${base}-gltf.zip`,
    gltf: new File(
      [JSON.stringify(document, null, 2) + "\n"],
      allocateFile(`${base}.gltf`),
      {
        type: "model/gltf+json",
      }
    ),
    bin,
    textures,
    external,
  }
}
