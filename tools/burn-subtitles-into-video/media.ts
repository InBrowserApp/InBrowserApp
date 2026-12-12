import {
  BlobSource,
  BufferTarget,
  Conversion,
  Input,
  MP4,
  Mp4OutputFormat,
  Output,
  WEBM,
  WebMOutputFormat,
  VideoSample,
} from "mediabunny"
import { drawCaption, type Style } from "./draw"
import type { Track } from "./core/captions"

function open(file: File) {
  return new Input({ formats: [MP4, WEBM], source: new BlobSource(file) })
}

export async function getDuration(file: File, playbackDuration: number) {
  using input = open(file)
  await input.getFormat()
  const duration = Number.isFinite(playbackDuration)
    ? playbackDuration
    : await input.computeDuration()
  if (!(duration > 0)) throw new Error("Missing duration")
  return duration
}

export async function burnCaptions(
  file: File,
  track: Track,
  style: Style,
  signal: AbortSignal,
  onProgress: (progress: number) => void
) {
  signal.throwIfAborted()
  using input = open(file)
  const mp4 = (await input.getFormat()) === MP4
  const target = new BufferTarget()
  const output = new Output({
    format: mp4 ? new Mp4OutputFormat() : new WebMOutputFormat(),
    target,
  })
  const canvas = document.createElement("canvas")
  const ctx = canvas.getContext("2d")!
  let rendered = false
  function paint(sample: VideoSample, text: string) {
    if (
      canvas.width !== sample.displayWidth ||
      canvas.height !== sample.displayHeight
    ) {
      canvas.width = sample.displayWidth
      canvas.height = sample.displayHeight
    }
    ctx.fillStyle = "black"
    ctx.fillRect(0, 0, canvas.width, canvas.height)
    sample.draw(ctx, 0, 0)
    if (text) {
      drawCaption(ctx, text, style)
      rendered = true
    }
    return canvas
  }

  function process(sample: VideoSample) {
    let time = sample.timestamp
    const end = Math.round((time + sample.duration) * 1e6) / 1e6
    let cue = track.at(time)
    if (cue.until >= end) return cue.text ? paint(sample, cue.text) : sample

    // A held frame can span several cues. Give each transition its own timestamp.
    const frames: VideoSample[] = []
    while (time < end) {
      const next = Math.min(cue.until, end)
      frames.push(
        new VideoSample(paint(sample, cue.text), {
          timestamp: time,
          duration: next - time,
        })
      )
      time = next
      cue = track.at(time)
    }
    return frames
  }
  const conversion = await Conversion.init({
    input,
    output,
    video: {
      allowTransformationMetadata: false,
      process,
    },
    showWarnings: false,
  })
  signal.throwIfAborted()
  if (
    !conversion.isValid ||
    conversion.discardedTracks.some(
      ({ track }) => track.isVideoTrack() || track.isAudioTrack()
    )
  ) {
    throw new Error("Cannot preserve video and audio")
  }
  let cancellation: Promise<void> | undefined
  function cancel() {
    cancellation = conversion.cancel()
  }
  signal.addEventListener("abort", cancel, { once: true })
  conversion.onProgress = onProgress
  try {
    await conversion.execute()
    if (!rendered) throw new Error("No frame contains a caption")
    const format = mp4 ? "mp4" : "webm"
    const blob = new Blob([target.buffer!], { type: "video/" + format })
    return {
      blob,
      name: file.name.replace(/\.[^.]+$/, "") + "-captioned." + format,
    }
  } finally {
    signal.removeEventListener("abort", cancel)
    await cancellation
  }
}
