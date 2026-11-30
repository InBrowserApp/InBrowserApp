import { storedRaster } from "./texture-metadata"
import type { BufferRange, GlbDocument, Settings } from "./types"

export const webpExtension = "EXT_texture_webp"
const colorSlots = new Set([
  "baseColorTexture",
  "emissiveTexture",
  "diffuseTexture",
])

function record(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value)
}

function eligibleTextures(document: GlbDocument) {
  const used = new Map<number, boolean>()
  const ignoresAlpha = new Set<number>()
  function visit(value: unknown, alphaMode: unknown) {
    if (!record(value)) return
    for (const [name, child] of Object.entries(value)) {
      if (name === "extras" || !record(child)) continue
      if (name.endsWith("Texture") && typeof child.index === "number") {
        const safe =
          colorSlots.has(name) &&
          (alphaMode !== "MASK" || name === "emissiveTexture")
        used.set(child.index, safe && used.get(child.index) !== false)
        if (safe && (alphaMode !== "BLEND" || name === "emissiveTexture")) {
          ignoresAlpha.add(child.index)
        }
      }
      visit(child, alphaMode)
    }
  }
  for (const material of document.materials ?? [])
    visit(material, material.alphaMode)
  return { used, ignoresAlpha }
}

function resourceReferences(document: GlbDocument) {
  const references = new Map<number, number>()
  const extensionTextures = new Set<number>()
  function visit(value: unknown, inExtension = false) {
    if (Array.isArray(value)) {
      for (const child of value) visit(child, inExtension)
    } else if (record(value)) {
      for (const [key, child] of Object.entries(value)) {
        if (key === "extras") continue
        if (key === "bufferView" && typeof child === "number") {
          references.set(child, (references.get(child) ?? 0) + 1)
        } else if (key === "extensions" && record(child)) {
          for (const [extension, parameters] of Object.entries(child)) {
            visit(
              parameters,
              extension !== "KHR_materials_pbrSpecularGlossiness"
            )
          }
        } else if (
          inExtension &&
          key === "index" &&
          typeof child === "number"
        ) {
          // Extensions can also use regular textures as numerical data, such
          // as per-pixel feature IDs or structural metadata channels.
          extensionTextures.add(child)
        } else visit(child, inExtension)
      }
    }
  }
  visit(document)
  return { references, extensionTextures }
}

function opaque(image: ImageBitmap) {
  const rows = Math.min(image.height, 64)
  const canvas = new OffscreenCanvas(image.width, rows)
  const context = canvas.getContext("2d", { willReadFrequently: true })
  if (!context) return false
  context.globalCompositeOperation = "copy"
  for (let y = 0; y < image.height; y += rows) {
    const height = Math.min(rows, image.height - y)
    context.drawImage(
      image,
      0,
      y,
      image.width,
      height,
      0,
      0,
      image.width,
      height
    )
    const rgba = context.getImageData(0, 0, image.width, height).data
    for (let i = 3; i < rgba.length; i += 4) if (rgba[i] !== 255) return false
  }
  return true
}

async function webpImage(
  input: Blob,
  { quality, maxSize }: Settings,
  requireOpaque: boolean
) {
  const image = await createImageBitmap(input, { colorSpaceConversion: "none" })
  try {
    // Canvas premultiplies input pixels. Keep the source image if a slot ignores
    // alpha and its RGB could become visible even where alpha is zero.
    if (requireOpaque && !opaque(image)) return undefined
    const scale = maxSize
      ? Math.min(1, maxSize / Math.max(image.width, image.height))
      : 1
    const canvas = new OffscreenCanvas(
      Math.max(1, Math.round(image.width * scale)),
      Math.max(1, Math.round(image.height * scale))
    )
    const context = canvas.getContext("2d")
    if (!context) return undefined
    context.imageSmoothingQuality = "high"
    context.drawImage(image, 0, 0, canvas.width, canvas.height)
    const output = await canvas.convertToBlob({
      type: "image/webp",
      quality: quality / 100,
    })
    return output.type === "image/webp" ? output : undefined
  } finally {
    image.close()
  }
}

export async function compressColors(
  document: GlbDocument,
  read: (range: BufferRange) => Uint8Array<ArrayBuffer>,
  settings: Settings,
  convert = webpImage
) {
  const replacements = new Map<number, Blob>()
  const textures = document.textures ?? []
  if (!textures.length) return replacements
  const { used, ignoresAlpha } = eligibleTextures(document)
  const { references, extensionTextures } = resourceReferences(document)
  const usedByExtensions = new Set<number>()
  for (const texture of textures) {
    for (const ext of Object.values(texture.extensions ?? {})) {
      if (record(ext) && typeof ext.source === "number")
        usedByExtensions.add(ext.source)
    }
  }
  const byImage = new Map<number, number[]>()
  textures.forEach(({ source }, index) => {
    if (source === undefined) return
    const uses = byImage.get(source) ?? []
    uses.push(index)
    byImage.set(source, uses)
  })

  for (const [index, aliases] of byImage) {
    if (
      usedByExtensions.has(index) ||
      aliases.some(
        (alias) =>
          !used.get(alias) ||
          extensionTextures.has(alias) ||
          textures[alias]!.extensions
      )
    )
      continue
    const image = document.images?.[index]
    const viewIndex = image?.bufferView
    if (viewIndex === undefined || references.get(viewIndex) !== 1) continue
    const view = document.bufferViews?.[viewIndex]
    if (
      view?.buffer !== 0 ||
      view.extensions ||
      !["image/png", "image/jpeg"].includes(image?.mimeType ?? "")
    )
      continue
    const { blob, hasAlpha } = storedRaster(read(view), image!.mimeType!)
    let converted: Blob | undefined
    try {
      converted = await convert(
        blob,
        settings,
        hasAlpha && aliases.some((alias) => ignoresAlpha.has(alias))
      )
    } catch {
      continue
    }
    if (
      !converted ||
      converted.size + 70 * (aliases.length + 1) >= view.byteLength
    )
      continue
    image!.mimeType = "image/webp"
    replacements.set(viewIndex, converted)
    for (const alias of aliases) {
      const texture = textures[alias]!
      texture.extensions = { [webpExtension]: { source: index } }
      delete texture.source
    }
  }
  return replacements
}
