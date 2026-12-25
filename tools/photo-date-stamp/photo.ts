import { readChunkType } from "@workspace/raster-image/png-chunks"
import {
  canvasBlob,
  loadStillPhotoSource,
} from "@workspace/raster-image/browser-canvas"
import { createZip } from "@workspace/archive/write-zip"
import { caption, capture, filename, type Clock, type Style } from "./stamp"
export type Photo = {
  file: File
  original: Clock
  clock: Clock
  preview: HTMLCanvasElement
  jpeg: boolean
}
function fits({ width, height }: { width: number; height: number }) {
  return Math.max(width, height) <= 8192 && width * height <= 24000000
}
async function surface(file: File, preview: boolean) {
  const source = await loadStillPhotoSource(file, undefined, fits)
  try {
    if (!fits(source)) throw new Error("size")
    const scale = preview
      ? Math.min(1, 1000 / Math.max(source.width, source.height))
      : 1
    const canvas = document.createElement("canvas")
    canvas.width = Math.max(1, Math.round(source.width * scale))
    canvas.height = Math.max(1, Math.round(source.height * scale))
    const ctx = canvas.getContext("2d")!
    ctx.fillRect(0, 0, 1, 1)
    if (ctx.getImageData(0, 0, 1, 1).data[3] !== 255) throw new Error("size")
    ctx.clearRect(0, 0, 1, 1)
    ctx.drawImage(source.image, 0, 0, canvas.width, canvas.height)
    return canvas
  } finally {
    source.cleanup?.()
  }
}
// exifr accepts TIFF payloads, but does not parse WebP containers.
export function webpExif(buffer: ArrayBuffer) {
  const view = new DataView(buffer)
  for (let at = 12; at + 8 <= view.byteLength;) {
    const size = view.getUint32(at + 4, true)
    const start = at + 8
    const end = start + size
    if (end > view.byteLength) return
    if (readChunkType(view, at) === "EXIF") {
      const prefix =
        size >= 6 &&
        readChunkType(view, start) === "Exif" &&
        view.getUint16(start + 4) === 0
      return buffer.slice(start + (prefix ? 6 : 0), end)
    }
    at = end + (size % 2)
  }
  return undefined
}
export async function openPhoto(file: File): Promise<Photo> {
  const preview = await surface(file, true)
  const { parse } = await import("exifr")
  // Keep the wall clock recorded by the camera, even across time zones or DST gaps.
  const signature = new Uint8Array(await file.slice(0, 1).arrayBuffer())[0]
  const source = signature === 0x52 ? webpExif(await file.arrayBuffer()) : file
  const metadata =
    source &&
    (await parse(source, {
      pick: ["DateTimeOriginal"],
      reviveValues: false,
      translateValues: false,
    }).catch(() => undefined))
  const original = capture(metadata?.DateTimeOriginal)
  const jpeg = signature === 0xff
  return { file, preview, original, clock: original, jpeg }
}
export function draw(canvas: HTMLCanvasElement, label: string, style: Style) {
  if (!label) return
  const ctx = canvas.getContext("2d")!
  const { width, height } = canvas
  const side = Math.min(width, height)
  const margin = side * 0.035
  const right = style.position.endsWith("Right")
  const bottom = style.position.startsWith("bottom")
  const x = right ? width - margin : margin
  const y = bottom ? height - margin : margin
  ctx.font = "bold " + (side * style.size) / 100 + "px monospace"
  ctx.direction = "ltr"
  ctx.textAlign = right ? "right" : "left"
  ctx.textBaseline = bottom ? "bottom" : "top"
  ctx.lineJoin = "round"
  ctx.lineWidth = (side * style.size) / 1000
  ctx.strokeStyle = "rgba(0,0,0,0.9)"
  ctx.fillStyle = style.color === "amber" ? "#ffae44" : "#fff"
  ctx.strokeText(label, x, y, width - 2 * margin)
  ctx.fillText(label, x, y, width - 2 * margin)
}
export async function save(photos: Photo[], style: Style, signal: AbortSignal) {
  const entries: { file: File; path: string }[] = []
  let total = 0
  for (const [i, photo] of photos.entries()) {
    signal.throwIfAborted()
    const canvas = await surface(photo.file, false)
    try {
      signal.throwIfAborted()
      const text = caption(photo.clock, style)
      if (!text) throw new Error("date")
      draw(canvas, text, style)
      const blob = await canvasBlob(
        canvas,
        photo.jpeg ? "image/jpeg" : "image/png",
        0.95
      )
      if (!blob) throw new Error("encode")
      const name = filename(
        photo.file.name,
        photo.jpeg,
        photos.length === 1 ? undefined : i
      )
      if (photos.length === 1) return { blob, name }
      total += blob.size
      if (total > 180 * 1024 * 1024) throw new Error("size")
      entries.push({ file: new File([blob], name), path: name })
    } finally {
      canvas.width = 0
    }
  }
  const blob = await createZip(entries, 0, signal, () => {})
  return { blob, name: "dated-photos.zip" }
}
