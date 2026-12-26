import { loadStillPhotoSource } from "@workspace/raster-image/browser-canvas"
import { sizes } from "./core/cursor"

export async function readPng(file: File) {
  const source = await loadStillPhotoSource(
    file,
    ["PNG"],
    ({ width, height }) => width * height <= 32_000_000
  )
  try {
    const frames = sizes.map((size) => {
      const canvas = document.createElement("canvas")
      canvas.width = canvas.height = size
      const ctx = canvas.getContext("2d")
      if (!ctx) throw new Error("Canvas unavailable")
      const scale = size / Math.max(source.width, source.height)
      const width = Math.max(1, Math.round(source.width * scale))
      const height = Math.max(1, Math.round(source.height * scale))
      ctx.imageSmoothingQuality = "high"
      ctx.drawImage(
        source.image,
        Math.floor((size - width) / 2),
        Math.floor((size - height) / 2),
        width,
        height
      )
      return {
        size,
        url: canvas.toDataURL(),
        pixels: ctx.getImageData(0, 0, size, size).data,
      }
    })
    return { name: file.name, frames }
  } finally {
    source.cleanup?.()
  }
}
