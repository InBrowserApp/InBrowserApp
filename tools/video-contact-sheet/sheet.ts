import { canvasBlob } from "@workspace/raster-image/browser-canvas"
import { seekVideo, waitForVideo } from "@workspace/raster-image/video"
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
  const video = document.createElement("video")
  video.preload = "auto"
  video.muted = true
  video.playsInline = true
  const canvas = document.createElement("canvas")
  const source = URL.createObjectURL(file)

  try {
    video.src = source
    await waitForVideo(video, "loadedmetadata", signal)
    const { duration, videoWidth, videoHeight } = video
    if (
      !Number.isFinite(duration) ||
      duration <= 0 ||
      !videoWidth ||
      !videoHeight
    )
      throw new Error("A playable video track is required")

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

    const times = sampleTimes(duration, cells.length)
    for (const [index, cell] of cells.entries()) {
      const time = times[index]!
      await seekVideo(video, time, signal)
      signal.throwIfAborted()
      context.drawImage(
        video,
        cell.frameLeft,
        cell.top,
        frameWidth,
        frameHeight
      )
      if (settings.timestamps)
        context.fillText(
          timestamp(time),
          cell.left,
          cell.top + frameHeight + 12
        )
      onFrame(index + 1)
    }
    const blob = await canvasBlob(canvas, "image/png", 1)
    signal.throwIfAborted()
    if (!blob) throw new Error("PNG encoding failed")
    return { blob, width, height }
  } finally {
    video.removeAttribute("src")
    video.load()
    URL.revokeObjectURL(source)
    canvas.width = canvas.height = 0
  }
}
