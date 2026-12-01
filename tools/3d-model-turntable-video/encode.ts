import {
  BufferTarget,
  CanvasSource,
  Mp4OutputFormat,
  Output,
  QUALITY_HIGH,
  WebMOutputFormat,
  canEncodeVideo,
} from "mediabunny"
import { fitDownloadName } from "@workspace/ui/lib/fit-download-name"
import { frameRate, frameTime } from "./core/orbit"
import type { Dimensions } from "./settings"

export type Encoding =
  | { format: "mp4"; codec: "avc" }
  | {
      format: "webm"
      codec: "vp9" | "vp8"
    }

export async function availableEncodings(dimensions: Dimensions) {
  const options = { ...dimensions, frameRate, quality: QUALITY_HIGH }
  const [avc, vp9, vp8] = await Promise.all(
    (["avc", "vp9", "vp8"] as const).map((codec) =>
      canEncodeVideo(codec, options).catch(() => false)
    )
  )
  const result: Encoding[] = []
  if (avc) result.push({ format: "mp4", codec: "avc" })
  if (vp9 || vp8) result.push({ format: "webm", codec: vp9 ? "vp9" : "vp8" })
  return result
}

export async function encodeTurntable({
  canvas,
  render,
  encoding,
  duration,
  name,
  signal,
  onProgress,
}: {
  canvas: HTMLCanvasElement
  render: (turn: number) => void
  encoding: Encoding
  duration: number
  name: string
  signal: AbortSignal
  onProgress: (fraction: number) => void
}) {
  const format =
    encoding.format === "mp4" ? new Mp4OutputFormat() : new WebMOutputFormat()
  const target = new BufferTarget()
  const output = new Output({ format, target })
  const source = new CanvasSource(canvas, {
    codec: encoding.codec,
    bitrate: QUALITY_HIGH,
  })
  output.addVideoTrack(source, { frameRate })
  try {
    signal.throwIfAborted()
    await output.start()
    const count = duration * frameRate
    for (let index = 0; index < count; index++) {
      signal.throwIfAborted()
      const { timestamp, turn } = frameTime(index, duration)
      render(turn)
      await source.add(timestamp, 1 / frameRate)
      if ((index + 1) % 6 === 0) {
        onProgress((index + 1) / (count + 1))
        await new Promise((resolve) => setTimeout(resolve, 0))
      }
    }
    signal.throwIfAborted()
    source.close()
    await output.finalize()
    signal.throwIfAborted()
    const suffix = `-turntable.${encoding.format}`
    const stem = name.replace(/\.[^.]+$/, "")
    return new File(
      [target.buffer!],
      fitDownloadName(stem || "model", suffix.length) + suffix,
      { type: format.mimeType }
    )
  } catch (error) {
    await output.cancel().catch(() => undefined)
    throw error
  }
}
