import { loadStillPhotoSource } from "@workspace/raster-image/browser-canvas"

export async function openImage(file?: File) {
  const sample = !file
  if (!file) {
    const response = await fetch(
      new URL("../assets/balloons.png", import.meta.url)
    )
    file = new File([await response.blob()], "balloons.png", {
      type: "image/png",
    })
  }
  const source = await loadStillPhotoSource(file)
  const canvas = document.createElement("canvas")
  try {
    const { width, height } = source
    if (width * height > 12_000_000 || Math.max(width, height) > 8192)
      throw new Error("Image too large")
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
      sample,
      filename: file.name.replace(/\.[^.]+$/, "") || "image",
    }
  } finally {
    canvas.width = 0
    source.cleanup?.()
  }
}
