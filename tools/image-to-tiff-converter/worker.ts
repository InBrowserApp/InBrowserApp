import { loadStillPhotoSource } from "@workspace/raster-image/browser-canvas"
import { zlibSync } from "fflate"
import { fits, type Page } from "./core/tiff"

export type Prepared = Page & { name: string; preview: Blob }
export type Request = { files: File[]; pixels: number }
export type Reply = Prepared[] | "failed" | "limit" | { invalid: string }

function sample(n: number) {
  const canvas = new OffscreenCanvas(600, 800)
  const ctx = canvas.getContext("2d")!
  ctx.fillStyle = "white"
  ctx.fillRect(0, 0, 600, 800)
  ctx.fillStyle = n === 1 ? "#315c99" : "#0d766e"
  ctx.fillRect(48, 56, 504, 110)
  ctx.fillStyle = "white"
  ctx.font = "bold 64px sans-serif"
  ctx.fillText("0" + n, 75, 133)
  ctx.fillStyle = "#bac7d6"
  for (let i = 0; i < 6; i++)
    ctx.fillRect(48, 220 + i * 43, i === 5 ? 290 : 504, 14)
  ctx.fillStyle = n === 1 ? "#315c99" : "#0d766e"
  for (let i = 0; i < 6; i++) {
    const h = 60 + (((i + n) * 47) % 160)
    ctx.fillRect(48 + i * 86, 730 - h, 64, h)
  }
  return canvas
}

async function prepare(
  image: CanvasImageSource,
  width: number,
  height: number,
  name: string
): Promise<Prepared> {
  const canvas = new OffscreenCanvas(width, height)
  const ctx = canvas.getContext("2d", { willReadFrequently: true })!
  ctx.fillStyle = "white"
  ctx.fillRect(0, 0, width, height)
  ctx.drawImage(image, 0, 0)
  const ratio = Math.min(1, 180 / Math.max(width, height))
  const thumbnail = new OffscreenCanvas(
    Math.max(1, Math.round(width * ratio)),
    Math.max(1, Math.round(height * ratio))
  )
  thumbnail
    .getContext("2d")!
    .drawImage(canvas, 0, 0, thumbnail.width, thumbnail.height)
  const preview = await thumbnail.convertToBlob()
  const rgb = new Uint8Array(width * height * 3)
  const rows = Math.max(1, Math.floor(500000 / width))
  let at = 0
  for (let y = 0; y < height; y += rows) {
    const { data } = ctx.getImageData(0, y, width, Math.min(rows, height - y))
    if (data[3] !== 255) throw new Error("Canvas unavailable")
    for (let i = 0; i < data.length; i += 4) {
      rgb[at++] = data[i]!
      rgb[at++] = data[i + 1]!
      rgb[at++] = data[i + 2]!
    }
  }
  const strip = new Blob([zlibSync(rgb, { level: 4 })])
  return { name, width, height, strip, preview }
}

async function work({ files, pixels }: Request): Promise<Reply> {
  const pages: Prepared[] = []
  if (!files.length) {
    for (const n of [1, 2])
      pages.push(await prepare(sample(n), 600, 800, "page-" + n + ".png"))
  }
  for (const file of files) {
    const source = await loadStillPhotoSource(
      file,
      undefined,
      ({ width, height }) => fits(width, height)
    ).catch(() => null)
    if (!source) return { invalid: file.name }
    try {
      const { image, width, height } = source
      if (!fits(width, height)) return { invalid: file.name }
      pixels += width * height
      if (pixels > 48000000) return "limit"
      pages.push(await prepare(image, width, height, file.name))
    } finally {
      source.cleanup?.()
    }
  }
  return pages
}
self.onmessage = async ({ data }: MessageEvent<Request>) =>
  self.postMessage(await work(data).catch(() => "failed"))
