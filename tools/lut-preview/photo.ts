import { loadStillPhotoSource } from "@workspace/raster-image/browser-canvas"

export const photoAccept =
  "image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp"

export async function readPhoto(file: File) {
  const source = await loadStillPhotoSource(file)
  try {
    const scale = Math.min(1, 1280 / Math.max(source.width, source.height))
    const canvas = document.createElement("canvas")
    canvas.width = Math.max(1, Math.round(source.width * scale))
    canvas.height = Math.max(1, Math.round(source.height * scale))
    const context = canvas.getContext("2d", { colorSpace: "srgb" })
    if (!context) throw new Error("Could not initialize photo preview")
    context.drawImage(source.image, 0, 0, canvas.width, canvas.height)
    return context.getImageData(0, 0, canvas.width, canvas.height)
  } finally {
    source.cleanup?.()
  }
}
