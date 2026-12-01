import {
  canvasBlob,
  type LoadedImageSource,
} from "@workspace/raster-image/browser-canvas"
import {
  selectionWindow,
  type Pixels,
  type Quad,
  type Rect,
  type Size,
} from "./core/perspective"

export type Format = "jpg" | "png"
export type WarpRequest = { input: Pixels; quad: Quad; size: Size }

function makeCanvas({ width, height }: Size) {
  const canvas = document.createElement("canvas")
  canvas.width = width
  canvas.height = height
  const context = canvas.getContext("2d", { willReadFrequently: true })
  if (!context) throw new Error("Canvas unavailable")
  // Some browsers return an empty backing store for unsupported dimensions.
  context.fillRect(width - 1, height - 1, 1, 1)
  if (context.getImageData(width - 1, height - 1, 1, 1).data[3] !== 255) {
    throw new Error("Canvas dimensions unavailable")
  }
  context.clearRect(width - 1, height - 1, 1, 1)
  return { canvas, context }
}

export function readPixels(
  source: LoadedImageSource,
  size: Size,
  area: Rect = { x: 0, y: 0, width: source.width, height: source.height }
): Pixels {
  const { context } = makeCanvas(size)
  context.imageSmoothingQuality = "high"
  context.drawImage(
    source.image,
    area.x,
    area.y,
    area.width,
    area.height,
    0,
    0,
    size.width,
    size.height
  )
  return context.getImageData(0, 0, size.width, size.height)
}

export function drawPixels(context: CanvasRenderingContext2D, pixels: Pixels) {
  context.putImageData(
    new ImageData(pixels.data, pixels.width, pixels.height),
    0,
    0
  )
}

function processInWorker(request: WarpRequest) {
  const worker = new Worker(new URL("./warp-worker.ts", import.meta.url), {
    type: "module",
  })
  return new Promise<Pixels>((resolve, reject) => {
    worker.onmessage = ({ data }: MessageEvent<Pixels>) => resolve(data)
    worker.onerror = (error) => reject(error)
    worker.postMessage(request, [request.input.data.buffer])
  }).finally(() => worker.terminate())
}

export async function exportImage(
  source: LoadedImageSource,
  quad: Quad,
  size: Size,
  format: Format
) {
  const { area, points } = selectionWindow(quad, source)
  const pixels = await processInWorker({
    input: readPixels(source, area, area),
    quad: points,
    size,
  })
  const { canvas, context } = makeCanvas(size)
  drawPixels(context, pixels)
  if (format === "jpg") {
    context.globalCompositeOperation = "destination-over"
    context.fillStyle = "#fff"
    context.fillRect(0, 0, size.width, size.height)
  }
  const mime = format === "jpg" ? "image/jpeg" : "image/png"
  const blob = await canvasBlob(canvas, mime, 0.93)
  if (blob?.type !== mime) throw new Error("Encoding unavailable")
  return blob
}
