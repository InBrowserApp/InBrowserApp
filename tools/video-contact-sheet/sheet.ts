import { canvasBlob } from "@workspace/raster-image/browser-canvas"
import {
  BlobSource,
  CanvasSink,
  Input,
  MATROSKA,
  MP4,
  QTFF,
  WEBM,
} from "mediabunny"
import { sampleTimes, sheetLayout, timestamp } from "./layout"
import type { Settings } from "./layout"

export type Sheet = { blob: Blob; width: number; height: number }

export async function renderContactSheet(
  file: File,
  settings: Settings,
  signal: AbortSignal,
  onFrame: (done: number) => void
): Promise<Sheet> {
  signal.throwIfAborted()
  const input = new Input({
    source: new BlobSource(file),
    formats: [MP4, WEBM, QTFF, MATROSKA],
  })
  const dispose = () => input.dispose()
  signal.addEventListener("abort", dispose, { once: true })
  const canvas = document.createElement("canvas")

  try {
    const track = await input.getPrimaryVideoTrack()
    if (!track || !(await track.canDecode()))
      throw new Error("A playable video track is required")
    const [firstTimestamp, end, videoWidth, videoHeight] = await Promise.all([
      track.getFirstTimestamp(),
      track.computeDuration(),
      track.getDisplayWidth(),
      track.getDisplayHeight(),
    ])
    const start = Math.max(0, firstTimestamp)
    if (!(end > start) || !Number.isFinite(end))
      throw new Error("The video track has no usable duration")

    const { width, height, frameWidth, frameHeight, cells } = sheetLayout(
      videoWidth,
      videoHeight,
      settings
    )
    canvas.width = width
    canvas.height = height
    const context = canvas.getContext("2d", { alpha: false })
    if (!context) throw new Error("Canvas unavailable")
    context.imageSmoothingQuality = "high"
    context.fillStyle = "#18181b"
    context.fillRect(0, 0, width, height)
    context.fillStyle = "#f4f4f5"
    context.font = "16px ui-monospace, monospace"
    context.direction = "ltr"
    context.textAlign = "left"
    context.textBaseline = "middle"

    const times = sampleTimes(end - start, cells.length).map(
      (time) => start + time
    )
    const frames = new CanvasSink(track, {
      width: frameWidth,
      height: frameHeight,
      fit: "fill",
      poolSize: 1,
    })
    let index = 0
    for await (const frame of frames.canvasesAtTimestamps(times)) {
      signal.throwIfAborted()
      if (!frame) throw new Error("Could not read a video frame")
      const cell = cells[index]!
      context.drawImage(frame.canvas, cell.frameLeft, cell.top)
      if (settings.timestamps)
        context.fillText(
          timestamp(times[index]!),
          cell.left,
          cell.top + frameHeight + 12
        )
      onFrame(++index)
    }
    const blob = await canvasBlob(canvas, "image/png", 1)
    signal.throwIfAborted()
    if (!blob) throw new Error("PNG encoding failed")
    return { blob, width, height }
  } finally {
    signal.removeEventListener("abort", dispose)
    dispose()
    canvas.width = canvas.height = 0
  }
}
