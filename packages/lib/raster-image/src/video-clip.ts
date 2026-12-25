import { seekVideo, waitForVideo } from "./video"
import { MAX_EDGE } from "./animation-size"

const MAX_FRAMES = 300
const MAX_TOTAL_PIXELS = 120_000_000

export type Settings = {
  start: string
  end: string
  fps: number
  width: string
}

export type VideoInfo = {
  duration: number
  width: number
  height: number
  maxWidth: number
}

export function milliseconds(seconds: string) {
  return seconds.trim() === "" ? NaN : Math.round(Number(seconds) * 1000)
}

export type ClipPlan = {
  width: number
  height: number
  frames: { time: number; delay: number }[]
  duration: number
}

export function planClip(
  settings: Settings,
  video: VideoInfo,
  format: "gif" | "webp"
): ClipPlan | { error: "rangeError" | "widthError" | "workLimit" } {
  const start = milliseconds(settings.start)
  const end = milliseconds(settings.end)
  if (!(start >= 0 && end > start && end <= video.duration)) {
    return { error: "rangeError" }
  }
  const width = Number(settings.width)
  if (!Number.isInteger(width) || width < 1 || width > video.maxWidth) {
    return { error: "widthError" }
  }
  const height = Math.min(
    MAX_EDGE,
    Math.max(1, Math.round((width / video.width) * video.height))
  )
  const duration = end - start
  const interval = 1000 / settings.fps
  // Browsers may stretch delays of 10 ms or less. Fold a short WebP tail
  // into the preceding frame rather than slowing down the loop.
  let count = Math.ceil((duration * settings.fps) / 1000)
  if (
    format === "webp" &&
    count > 1 &&
    duration - Math.round((count - 1) * interval) <= 10
  )
    count--
  if (count > MAX_FRAMES || count * width * height > MAX_TOTAL_PIXELS) {
    return { error: "workLimit" }
  }

  const frames = Array.from({ length: count }, (_, index) => {
    const offset = index * interval
    if (format === "webp") {
      const boundary =
        index === count - 1 ? duration : Math.round((index + 1) * interval)
      return {
        time: (start + offset) / 1000,
        delay: boundary - Math.round(offset),
      }
    }
    // GIF delays are whole centiseconds. Round boundaries so fractional
    // frame rates do not accumulate a timing error over the clip.
    const delay =
      10 *
      (Math.round(Math.min(duration, offset + interval) / 10) -
        Math.round(offset / 10))
    return { time: (start + offset) / 1000, delay: Math.max(20, delay) }
  })

  return { width, height, frames, duration }
}

function makePoster(canvas: HTMLCanvasElement) {
  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((blob) =>
      blob ? resolve(blob) : reject(new Error("Unable to encode poster"))
    )
  })
}

export async function renderVideoClip(
  url: string,
  { width, height, frames }: ClipPlan,
  signal: AbortSignal,
  onProgress: (done: number) => void,
  addFrame: (context: CanvasRenderingContext2D, delay: number) => Promise<void>
): Promise<Blob> {
  const video = document.createElement("video")
  video.preload = "auto"
  video.muted = true
  const canvas = document.createElement("canvas")
  canvas.width = width
  canvas.height = height
  const context = canvas.getContext("2d", { willReadFrequently: true })
  if (!context) throw new Error("Canvas context unavailable")
  try {
    const metadata = waitForVideo(video, "loadedmetadata", signal)
    video.src = url
    await metadata
    let poster: Blob | undefined
    for (const [index, frame] of frames.entries()) {
      await seekVideo(video, frame.time, signal)
      context.clearRect(0, 0, width, height)
      context.drawImage(video, 0, 0, width, height)
      poster ??= await makePoster(canvas)
      await addFrame(context, frame.delay)
      onProgress(index + 1)
    }
    return poster!
  } finally {
    video.removeAttribute("src")
    video.load()
    canvas.width = canvas.height = 0
  }
}
