import { loadStillPhotoSource } from "@workspace/raster-image/browser-canvas"
import { encodeBmp, type Depth } from "./core/bmp"
export type Request = { file?: File; depth: Depth; threshold: number }
export type Reply =
  | { blob: Blob; width: number; height: number }
  | "failed"
  | "saveError"

function sample(ctx: OffscreenCanvasRenderingContext2D) {
  const sky = ctx.createLinearGradient(0, 0, 0, 400)
  sky.addColorStop(0, "#4d4089")
  sky.addColorStop(0.6, "#ec7462")
  sky.addColorStop(1, "#ffcf72")
  ctx.fillStyle = sky
  ctx.fillRect(0, 0, 960, 540)
  ctx.fillStyle = "#ffefab"
  ctx.beginPath()
  ctx.arc(600, 232, 126, 0, 2 * Math.PI)
  ctx.fill()
  for (const [color, path] of [
    [
      "#ad4460",
      "M0 330L180 185L385 333L481 265L600 346L810 158L960 279V540H0Z",
    ],
    ["#4d3263", "M0 232L350 356L650 400L960 244V540H0Z"],
    ["#202342", "M0 306Q385 531 960 362V540H0Z"],
  ] as const) {
    ctx.fillStyle = color
    ctx.fill(new Path2D(path))
  }
}
function fits({ width, height }: { width: number; height: number }) {
  return width <= 8192 && height <= 8192 && width * height <= 16000000
}
async function convert({ file, depth, threshold }: Request): Promise<Reply> {
  if (file && file.size > 64 * 1024 ** 2) return "failed"
  const source = file
    ? await loadStillPhotoSource(file, undefined, fits).catch(() => null)
    : undefined
  if (source === null) return "failed"
  try {
    const { width, height } = source ?? { width: 960, height: 540 }
    if (!fits({ width, height })) return "failed"
    const canvas = new OffscreenCanvas(width, height)
    const ctx = canvas.getContext("2d", { willReadFrequently: true })!
    if (source) {
      ctx.fillStyle = "white"
      ctx.fillRect(0, 0, width, height)
      ctx.drawImage(source.image, 0, 0)
    } else sample(ctx)
    const bytes = encodeBmp(width, height, depth, threshold, (y, rows) => {
      const data = ctx.getImageData(0, y, width, rows).data
      if (data[3] !== 255) throw Error("Canvas unavailable")
      return data
    })
    return { blob: new Blob([bytes], { type: "image/bmp" }), width, height }
  } finally {
    source?.cleanup?.()
  }
}
self.onmessage = async ({ data }: MessageEvent<Request>) =>
  self.postMessage(await convert(data).catch(() => "saveError"))
