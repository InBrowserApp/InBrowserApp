import { loadStillPhotoSource } from "@workspace/raster-image/browser-canvas"
import { groupPhotos, sampleSize, type Photo } from "./compare"

export type ScanMessage =
  | { kind: "progress"; current: number }
  | { kind: "done"; groups: Photo[][]; skipped: number }
  | { kind: "failed" }

// Real-browser tests exercise actual decoding and canvas downsampling.
/* v8 ignore start */
self.onmessage = async ({ data }: MessageEvent<File[]>) => {
  const send = (message: ScanMessage) => self.postMessage(message)
  try {
    const canvas = new OffscreenCanvas(sampleSize, sampleSize)
    const context = canvas.getContext("2d", { willReadFrequently: true })!
    context.imageSmoothingQuality = "high"
    const samples: (Photo & { pixels: Uint8ClampedArray })[] = []
    let skipped = 0

    for (const [index, file] of data.entries()) {
      try {
        const photo = await loadStillPhotoSource(file, [
          "JPEG",
          "PNG",
          "WEBP",
          "AVIF",
        ])
        try {
          context.fillStyle = "#fff"
          context.fillRect(0, 0, sampleSize, sampleSize)
          context.drawImage(photo.image, 0, 0, sampleSize, sampleSize)
          samples.push({
            index,
            width: photo.width,
            height: photo.height,
            size: file.size,
            pixels: context.getImageData(0, 0, sampleSize, sampleSize).data,
          })
        } finally {
          photo.cleanup?.()
        }
      } catch {
        skipped++
      }
      send({ kind: "progress", current: index + 1 })
    }
    send({ kind: "done", groups: groupPhotos(samples), skipped })
  } catch {
    send({ kind: "failed" })
  }
}
/* v8 ignore stop */
