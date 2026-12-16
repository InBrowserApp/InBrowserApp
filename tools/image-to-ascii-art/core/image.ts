import { loadStillPhotoSource } from "@workspace/raster-image/browser-canvas"

export async function readImage(file?: File) {
  if (!file) {
    // NPS / Alessandra Puig-Santana, public domain.
    // https://commons.wikimedia.org/wiki/File:Sunsets_in_Joshua_Tree_(49867901701).jpg
    const response = await fetch(
      new URL("../assets/sample.jpg", import.meta.url)
    )
    file = new File([await response.blob()], "sample.jpg", {
      type: "image/jpeg",
    })
  }
  const source = await loadStillPhotoSource(file)
  try {
    // Keep only a bounded working copy after decoding.
    const scale = Math.min(1, 1280 / Math.max(source.width, source.height))
    const canvas = document.createElement("canvas")
    canvas.width = Math.max(1, Math.round(source.width * scale))
    canvas.height = Math.max(1, Math.round(source.height * scale))
    const ctx = canvas.getContext("2d")!
    ctx.imageSmoothingQuality = "high"
    ctx.drawImage(source.image, 0, 0, canvas.width, canvas.height)
    return canvas
  } finally {
    source.cleanup?.()
  }
}
