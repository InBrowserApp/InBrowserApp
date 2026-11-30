import { align4, makeGlb, readGlb } from "@workspace/model-mesh/glb-container"
import { unsupportedExtension } from "@workspace/model-mesh/gltf-pack"
import { geometryLayouts } from "./geometry"
import { compressColors, webpExtension } from "./textures"
import type {
  BufferRange,
  CompressionResult,
  GlbDocument,
  Settings,
} from "./types"

const meshoptExtension = "EXT_meshopt_compression"
const meshoptExtensions = [meshoptExtension, "KHR_meshopt_compression"]

function external(url: string | undefined) {
  return Boolean(url && !/^data:/i.test(url))
}

export async function compressGlb(
  file: File,
  settings: Settings,
  encodeImage?: Parameters<typeof compressColors>[3]
): Promise<CompressionResult> {
  let container: ReturnType<typeof readGlb>
  try {
    container = readGlb(await file.arrayBuffer())
  } catch {
    return { kind: "invalid" }
  }
  const document = container.document as GlbDocument | null
  if (document?.asset?.version !== "2.0") return { kind: "invalid" }
  const buffers = document.buffers ?? []
  const views = document.bufferViews ?? []
  if (
    buffers.some(({ uri }) => external(uri)) ||
    document.images?.some(({ uri }) => external(uri))
  ) {
    return { kind: "external" }
  }
  if (container.extraChunks || unsupportedExtension(document))
    return { kind: "unmapped" }
  const embedded = buffers[0]
  if (!embedded || embedded.uri || !container.binary.byteLength)
    return { kind: "unchanged" }
  const available = embedded.byteLength
  if (
    !Number.isSafeInteger(available) ||
    available <= 0 ||
    available > container.binary.byteLength ||
    container.binary.byteLength - available > 3
  ) {
    return { kind: "invalid" }
  }

  function read(range: BufferRange) {
    const offset = range.byteOffset ?? 0
    const length = range.byteLength
    if (
      !Number.isSafeInteger(offset) ||
      !Number.isSafeInteger(length) ||
      offset < 0 ||
      length <= 0 ||
      offset + length > available
    ) {
      throw new Error("Invalid GLB buffer view")
    }
    return container.binary.subarray(offset, offset + length)
  }

  const colors = settings.textures
    ? await compressColors(document, read, settings, encodeImage)
    : new Map<number, Blob>()
  const layouts = settings.geometry ? geometryLayouts(document) : new Map()
  const encoder = layouts.size
    ? (await import("meshoptimizer/encoder")).MeshoptEncoder
    : undefined
  if (encoder?.supported) await encoder.ready

  const parts: BlobPart[] = []
  let length = 0
  function append(chunk: Uint8Array<ArrayBuffer> | Blob) {
    const offset = align4(length)
    if (offset > length) parts.push(new Uint8Array(offset - length))
    parts.push(chunk)
    length = offset + (chunk instanceof Blob ? chunk.size : chunk.byteLength)
    return offset
  }

  const fallback = buffers.length
  let fallbackSize = 0
  let geometry = 0
  views.forEach((view, index) => {
    // Pre-existing compressed streams refer directly to their raw buffer range.
    for (const extension of meshoptExtensions) {
      const packed = view.extensions?.[extension] as BufferRange | undefined
      if (packed?.buffer === 0) packed.byteOffset = append(read(packed))
    }
    if (view.buffer !== 0) return
    const image = colors.get(index)
    if (image) {
      view.byteOffset = append(image)
      view.byteLength = image.size
      return
    }
    const raw = read(view)
    const layout = layouts.get(index)
    if (layout && !view.extensions && encoder?.supported) {
      const packed = encoder.encodeGltfBuffer(
        raw,
        layout.count,
        layout.byteStride,
        layout.mode,
        0
      ) as Uint8Array<ArrayBuffer>
      if (packed.byteLength + 160 < raw.byteLength) {
        view.extensions = {
          [meshoptExtension]: {
            buffer: 0,
            byteOffset: append(packed),
            byteLength: packed.byteLength,
            ...layout,
          },
        }
        view.buffer = fallback
        view.byteOffset = align4(fallbackSize)
        fallbackSize = view.byteOffset + view.byteLength
        geometry++
        return
      }
    }
    view.byteOffset = append(raw)
  })

  const extensions: string[] = []
  if (geometry) {
    buffers.push({
      byteLength: fallbackSize,
      extensions: { [meshoptExtension]: { fallback: true } },
    })
    extensions.push(meshoptExtension)
  }
  if (colors.size) extensions.push(webpExtension)
  if (!extensions.length) return { kind: "unchanged" }
  document.extensionsUsed = [
    ...new Set([...(document.extensionsUsed ?? []), ...extensions]),
  ]
  document.extensionsRequired = [
    ...new Set([...(document.extensionsRequired ?? []), ...extensions]),
  ]
  embedded.byteLength = length
  const blob = makeGlb(document, parts, length)
  if (blob.size >= file.size) return { kind: "unchanged" }
  return { kind: "ready", blob, geometry, textures: colors.size, extensions }
}
