import { openLocalMedia } from "@workspace/local-media"

type Engine = Awaited<ReturnType<typeof openLocalMedia>>["ffmpeg"]
type Track = {
  index: number
  codec_name?: string
  pix_fmt?: string
  start_time?: string
  duration?: string
  disposition?: { default?: number }
}

type Format = { format_name?: string; start_time?: string }
type Probe = { streams: Track[]; format?: Format }

export type AudioEditResult =
  | { status: "ready"; blob: Blob }
  | { status: "invalidVideo" | "invalidAudio" }

async function inspect(ffmpeg: Engine, input: string, kind: "V" | "a") {
  const report = `${kind}.json`
  await ffmpeg.ffprobe([
    "-v",
    "error",
    "-select_streams",
    kind,
    "-show_entries",
    "format=format_name,start_time:stream=index,codec_name,pix_fmt,start_time,duration:stream_disposition=default",
    "-of",
    "json",
    input,
    "-o",
    report,
  ])
  const { streams, format } = JSON.parse(
    (await ffmpeg.readFile(report, "utf8")) as string
  ) as Probe
  const track = streams.find((item) => item.disposition?.default) ?? streams[0]
  return track?.codec_name ? { track, format } : undefined
}

async function videoEnd(
  ffmpeg: Engine,
  input: string,
  { track, format }: { track: Track; format?: Format }
) {
  const origin = Number(format?.start_time)
  const duration = Number(track.duration)
  const container = format?.format_name?.split(",") ?? []
  // Matroska can report the entire container's duration for a selected track.
  if (
    Number.isFinite(duration) &&
    duration > 0 &&
    !container.includes("matroska") &&
    !container.includes("webm")
  ) {
    const offset = Number(track.start_time) - origin
    return Math.max(0, Number.isFinite(offset) ? offset : 0) + duration
  }

  const report = "video-packets.csv"
  await ffmpeg.ffprobe([
    "-v",
    "error",
    "-select_streams",
    String(track.index),
    "-show_entries",
    "packet=pts_time,duration_time",
    "-of",
    "csv=p=0",
    input,
    "-o",
    report,
  ])
  const packets = (await ffmpeg.readFile(report, "utf8")) as string
  await ffmpeg.deleteFile(report)
  let first = Infinity
  let last = -Infinity
  let end = -Infinity
  for (const packet of packets.split("\n")) {
    const [timestamp, length] = packet.split(",")
    const pts = Number.parseFloat(timestamp ?? "")
    const span = Number.parseFloat(length ?? "")
    if (!Number.isFinite(pts)) continue
    first = Math.min(first, pts)
    last = Math.max(last, pts)
    if (Number.isFinite(span) && span > 0) end = Math.max(end, pts + span)
  }
  const start = Number.isFinite(origin) ? origin : first
  return end > last && end > start ? end - start : undefined
}

export async function editAudio(
  video: File,
  replacement: File | undefined,
  signal: AbortSignal
): Promise<AudioEditResult> {
  const { ffmpeg, input, inputs, close } = await openLocalMedia(
    replacement ? [video, replacement] : video,
    signal
  )
  try {
    const source = await inspect(ffmpeg, input, "V").catch(() => undefined)
    signal.throwIfAborted()
    if (!source) return { status: "invalidVideo" }

    const track = source.track
    const copy =
      track.codec_name === "hevc" ||
      (track.codec_name === "h264" &&
        (track.pix_fmt === "yuv420p" || track.pix_fmt === "yuvj420p"))
    const videoArgs = copy
      ? ["-c:v", "copy"]
      : [
          "-c:v",
          "libx264",
          "-preset",
          "veryfast",
          "-crf",
          "20",
          "-vf",
          "pad=ceil(iw/2)*2:ceil(ih/2)*2",
          "-pix_fmt",
          "yuv420p",
          "-fps_mode",
          "vfr",
        ]

    const audioInput = inputs[1]
    const audioArgs: string[] = []
    if (audioInput) {
      const sound = await inspect(ffmpeg, audioInput, "a").catch(
        () => undefined
      )
      signal.throwIfAborted()
      if (!sound) return { status: "invalidAudio" }

      const end = await videoEnd(ffmpeg, input, source).catch(() => undefined)
      signal.throwIfAborted()
      const filter = end
        ? `asetpts=PTS-STARTPTS,apad,atrim=end=${end.toFixed(6)}`
        : "asetpts=PTS-STARTPTS,apad"
      audioArgs.push(
        "-map",
        `1:${sound.track.index}`,
        "-c:a",
        "aac",
        "-b:a",
        "192k",
        "-af",
        filter
      )
      if (!end) audioArgs.push("-shortest")
    }

    const output = "edited.mp4"
    const status = await ffmpeg.exec([
      "-abort_on",
      "empty_output_stream",
      "-i",
      input,
      ...(audioInput ? ["-i", audioInput] : []),
      "-map",
      `0:${track.index}`,
      ...videoArgs,
      ...audioArgs,
      "-movflags",
      "+faststart",
      output,
    ])
    if (status !== 0) throw new Error("Could not export the MP4")
    const bytes = (await ffmpeg.readFile(
      output,
      "binary"
    )) as Uint8Array<ArrayBuffer>
    return { status: "ready", blob: new Blob([bytes], { type: "video/mp4" }) }
  } finally {
    close()
  }
}
