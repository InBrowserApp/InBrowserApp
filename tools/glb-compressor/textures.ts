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
  function visit(value: unknown, masked: boolean) {
    if (!record(value)) return
    for (const [name, child] of Object.entries(value)) {
      if (name === "extras" || !record(child)) continue
      if (name.endsWith("Texture") && typeof child.index === "number") {
        const safe =
          colorSlots.has(name) && (!masked || name === "emissiveTexture")
        used.set(child.index, safe && used.get(child.index) !== false)
      }
      visit(child, masked)
    }
  }
  for (const material of document.materials ?? [])
    visit(material, material.alphaMode === "MASK")
  return used
}

function viewReferences(document: GlbDocument) {
  const references = new Map<number, number>()
  function visit(value: unknown) {
    if (Array.isArray(value)) {
      value.forEach(visit)
    } else if (record(value)) {
      for (const [key, child] of Object.entries(value)) {
        if (key === "extras") continue
        if (key === "bufferView" && typeof child === "number") {
          references.set(child, (references.get(child) ?? 0) + 1)
        } else visit(child)
      }
    }
  }
  visit(document)
  return references
}

export async function webpImage(input: Blob, { quality, maxSize }: Settings) {
  const image = await createImageBitmap(input)
  try {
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
  const allowed = eligibleTextures(document)
  const references = viewReferences(document)
  const textures = document.textures ?? []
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
        (alias) => !allowed.get(alias) || textures[alias]!.extensions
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
    const blob = new Blob([read(view)], { type: image!.mimeType })
    let converted: Blob | undefined
    try {
      converted = await convert(blob, settings)
    } catch {
      continue
    }
    if (!converted || converted.size + 70 * (aliases.length + 1) >= blob.size)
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
