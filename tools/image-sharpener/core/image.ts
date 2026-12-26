import { loadStillPhotoSource } from "@workspace/raster-image/browser-canvas"

// Default example: NASA, Apollo 11. https://images-assets.nasa.gov/image/as11-40-5903/as11-40-5903~medium.jpg
export async function openImage(
  file?: File,
  sample = new URL("../assets/sample.jpg", import.meta.url)
) {
  if (!file) {
    const response = await fetch(sample)
    file = new File([await response.blob()], "sample.jpg", {
      type: "image/jpeg",
    })
  }
  if (file.size > 64 * 1024 * 1024) throw new Error("File too large")
  const fits = ({ width, height }: { width: number; height: number }) =>
    width * height <= 12_000_000 && Math.max(width, height) <= 8192
  const source = await loadStillPhotoSource(file, undefined, fits)
  const canvas = document.createElement("canvas")
  try {
    const { width, height } = source
    if (!fits(source)) throw new Error("Image too large")
    canvas.width = width
    canvas.height = height
    const ctx = canvas.getContext("2d", { willReadFrequently: true })
    if (!ctx) throw new Error("Canvas unavailable")
    ctx.fillRect(0, 0, 1, 1)
    if (ctx.getImageData(0, 0, 1, 1).data[3] !== 255)
      throw new Error("Canvas allocation failed")
    ctx.clearRect(0, 0, 1, 1)
    ctx.drawImage(source.image, 0, 0, width, height)
    return {
      pixels: ctx.getImageData(0, 0, width, height),
      filename: file.name.replace(/\.[^.]+$/, "") || "image",
    }
  } finally {
    canvas.width = 0
    source.cleanup?.()
  }
}
