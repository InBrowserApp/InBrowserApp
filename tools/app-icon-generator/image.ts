import {
  canvasBlob,
  type LoadedImageSource,
} from "@workspace/raster-image/browser-canvas"
import { strToU8, zipSync } from "fflate"
import {
  artworkPlacement,
  assetMetadata,
  iconAssets,
  type IconMode,
} from "./core/assets"
import { encodeStorePng } from "./core/png"

export function paintIcon(
  canvas: HTMLCanvasElement,
  source: LoadedImageSource,
  background: string,
  percentage: number,
  mode: IconMode
) {
  const context = canvas.getContext("2d")
  if (!context) throw new Error("Canvas unavailable")
  const size = canvas.width

  context.clearRect(0, 0, size, size)
  context.save()
  if (mode === "round") {
    context.beginPath()
    context.arc(size / 2, size / 2, size / 2, 0, 2 * Math.PI)
    context.clip()
  }
  if (mode !== "adaptive") {
    context.fillStyle = background
    context.fillRect(0, 0, size, size)
  }
  context.imageSmoothingQuality = "high"
  const bounds = artworkPlacement(
    source.width,
    source.height,
    size,
    percentage,
    mode
  )
  context.drawImage(
    source.image,
    bounds.x,
    bounds.y,
    bounds.width,
    bounds.height
  )
  context.restore()
  return context
}

export async function exportIconZip(
  source: LoadedImageSource,
  background: string,
  percentage: number
) {
  const files = await Promise.all(
    iconAssets.map(async ({ path, size, mode }) => {
      const canvas = document.createElement("canvas")
      canvas.width = canvas.height = size
      try {
        const context = paintIcon(canvas, source, background, percentage, mode)
        const png =
          mode === "ios" || mode === "play"
            ? await encodeStorePng(
                context.getImageData(0, 0, size, size).data,
                size,
                mode === "ios" ? 3 : 4
              )
            : await canvasBlob(canvas, "image/png", 1)
        if (!png) throw new Error("PNG encoding failed")
        return [path, new Uint8Array(await png.arrayBuffer())] as const
      } finally {
        canvas.width = canvas.height = 0
      }
    })
  )

  const entries = Object.fromEntries(files)
  for (const [path, content] of Object.entries(assetMetadata(background))) {
    entries[path] = strToU8(content)
  }

  return new Blob([zipSync(entries, { level: 0 })], { type: "application/zip" })
}
