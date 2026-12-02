import { openLocalMedia } from "@workspace/local-media"

type Stream = {
  codec_type: string
  codec_name?: string
  pix_fmt?: string
  disposition?: { attached_pic: number }
}

type Probe = {
  streams: Stream[]
  format: { duration?: string; tags?: { major_brand?: string } }
}

export type CompressionResult =
  | { status: "ready"; blob: Blob; unchanged: boolean }
  | { status: "tooSmall" }

export async function compressVideo(
  file: File,
  maximumBytes: number,
  signal: AbortSignal
): Promise<CompressionResult> {
  const { ffmpeg, input, close } = await openLocalMedia(file, signal)
  try {
    const probe = "source.json"
    // This FFmpeg WebAssembly build can return -1 even after writing the probe.
    await ffmpeg.ffprobe([
      "-v",
      "error",
      "-show_entries",
      "stream=codec_type,codec_name,pix_fmt:stream_disposition=attached_pic:format=duration:format_tags=major_brand",
      "-of",
      "json",
      input,
      "-o",
      probe,
    ])
    const { streams, format } = JSON.parse(
      (await ffmpeg.readFile(probe, "utf8")) as string
    ) as Probe
    const video = streams.find(
      (stream) =>
        stream.codec_type === "video" && !stream.disposition?.attached_pic
    )
    const audio = streams.find((stream) => stream.codec_type === "audio")
    if (!video) throw new Error("Missing video track")

    const brand = format.tags?.major_brand?.trim()
    if (
      file.size <= maximumBytes &&
      /\.mp4$/i.test(file.name) &&
      brand &&
      brand !== "qt" &&
      video.codec_name === "h264" &&
      video.pix_fmt === "yuv420p" &&
      (!audio || audio.codec_name === "aac")
    ) {
      return {
        status: "ready",
        blob: file.slice(0, file.size, "video/mp4"),
        unchanged: true,
      }
    }

    // Recorders can produce WebM without a duration. Scan packets without decoding.
    const duration =
      Number(format.duration) || (await scanDuration(ffmpeg, input))
    if (!Number.isFinite(duration) || duration <= 0)
      throw new Error("Missing video duration")

    // Leave space for MP4 indexes and avoid inflating small non-MP4 sources.
    const budgetPerByte = (8 * 0.95) / duration
    let budget = Math.min(
      16_000_000,
      maximumBytes * budgetPerByte,
      Math.max(64_000, file.size * budgetPerByte)
    )
    const output = "compressed.mp4"
    for (let attempt = 0; attempt < 2; attempt++) {
      const audioRate = audio
        ? Math.min(128_000, Math.max(24_000, Math.floor(budget * 0.2)))
        : 0
      const videoRate = Math.floor(budget - audioRate)
      if (videoRate < 20_000) return { status: "tooSmall" }

      const edge = resolutionLimit(videoRate)
      const videoArgs = [
        "-i",
        input,
        "-map",
        "0:V:0",
        "-vf",
        `scale=w='min(iw,${edge})':h='min(ih,${edge})':force_original_aspect_ratio=decrease:force_divisible_by=2`,
        "-c:v",
        "libx264",
        "-preset",
        "veryfast",
        "-pix_fmt",
        "yuv420p",
        // The null and MP4 muxers otherwise choose different frame sync for VFR.
        "-fps_mode",
        "vfr",
        "-b:v",
        String(videoRate),
      ]
      const analyzed = await ffmpeg.exec([
        ...videoArgs,
        "-pass",
        "1",
        "-an",
        "-f",
        "null",
        "-",
      ])
      if (analyzed !== 0) throw new Error("Could not analyze video")

      const audioArgs = audio
        ? [
            "-map",
            "0:a:0",
            "-c:a",
            "aac",
            "-b:a",
            String(audioRate),
            ...(audioRate < 48_000 ? ["-ac", "1"] : []),
          ]
        : []
      const encoded = await ffmpeg.exec([
        ...videoArgs,
        ...audioArgs,
        "-pass",
        "2",
        "-map_metadata",
        "-1",
        "-movflags",
        "+faststart",
        output,
      ])
      if (encoded !== 0) throw new Error("Could not encode video")

      const bytes = (await ffmpeg.readFile(
        output,
        "binary"
      )) as Uint8Array<ArrayBuffer>
      if (bytes.byteLength <= maximumBytes) {
        return {
          status: "ready",
          blob: new Blob([bytes], { type: "video/mp4" }),
          unchanged: false,
        }
      }
      // The measured overrun gives the next attempt a better bitrate budget.
      budget *= (maximumBytes / bytes.byteLength) * 0.9
      await ffmpeg.deleteFile(output)
    }
    return { status: "tooSmall" }
  } finally {
    close()
  }
}

async function scanDuration(
  ffmpeg: Awaited<ReturnType<typeof openLocalMedia>>["ffmpeg"],
  input: string
) {
  const report = "duration.txt"
  const status = await ffmpeg.exec([
    "-i",
    input,
    "-map",
    "0:V:0",
    "-map",
    "0:a:0?",
    "-c",
    "copy",
    "-progress",
    report,
    "-f",
    "null",
    "-",
  ])
  if (status !== 0) throw new Error("Could not read video duration")
  const progress = (await ffmpeg.readFile(report, "utf8")) as string
  const lastTime = [...progress.matchAll(/^out_time_us=(\d+)$/gm)].at(-1)
  return Number(lastTime?.[1]) / 1_000_000
}

function resolutionLimit(bitrate: number) {
  if (bitrate < 90_000) return 320
  if (bitrate < 250_000) return 480
  if (bitrate < 600_000) return 640
  if (bitrate < 1_200_000) return 854
  if (bitrate < 2_500_000) return 1280
  return 1920
}
