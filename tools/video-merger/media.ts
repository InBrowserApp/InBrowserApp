import { openLocalMedia } from "@workspace/local-media"

type Engine = Awaited<ReturnType<typeof openLocalMedia>>["ffmpeg"]
type Stream = {
  codec_type: string
  width?: number
  height?: number
  sample_aspect_ratio?: string
  disposition?: { attached_pic: number }
  side_data_list?: { rotation?: number }[]
}

export type MergeResult =
  | { status: "ready"; blob: Blob }
  | { status: "clipError"; index: number }

export async function mergeVideos(
  files: File[],
  signal: AbortSignal,
  onClip: (current: number) => void
): Promise<MergeResult> {
  const { ffmpeg, inputs, close } = await openLocalMedia(files, signal)
  try {
    const normalized: { name: string; duration: number }[] = []
    let filter: string | undefined
    for (const [index, input] of inputs.entries()) {
      onClip(index + 1)
      try {
        const { video, hasAudio } = await inspectClip(ffmpeg, input, index)
        filter ??= fitFilter(video)
        const name = `clip-${index}.mov`
        await normalizeClip(ffmpeg, input, name, filter, hasAudio)
        const duration = await videoDuration(ffmpeg, name)
        normalized.push({ name, duration })
      } catch {
        signal.throwIfAborted()
        return { status: "clipError", index }
      }
    }

    // Place video at frame boundaries and trim PCM to those same boundaries.
    const playlist = "clips.txt"
    await ffmpeg.writeFile(
      playlist,
      normalized
        .map(({ name, duration }) => `file '${name}'\nduration ${duration}`)
        .join("\n")
    )
    const audioInputs = normalized.flatMap(({ name }) => ["-i", name])
    const audioClips = normalized.map((_, index) => `[a${index}]`)
    const audioFilter = [
      ...normalized.map(
        ({ duration }, index) =>
          `[${index + 1}:a:0]atrim=end=${duration},asetpts=PTS-STARTPTS${audioClips[index]}`
      ),
      `${audioClips.join("")}concat=n=${normalized.length}:v=0:a=1[joined]`,
    ].join(";")
    const output = "merged.mp4"
    const status = await ffmpeg.exec([
      "-abort_on",
      "empty_output",
      "-f",
      "concat",
      "-i",
      playlist,
      ...audioInputs,
      "-filter_complex",
      audioFilter,
      "-map",
      "0:v:0",
      "-map",
      "[joined]",
      "-c:v",
      "copy",
      "-c:a",
      "aac",
      "-b:a",
      "160k",
      "-movflags",
      "+faststart",
      output,
    ])
    if (status !== 0) throw new Error("Could not join clips")
    const bytes = (await ffmpeg.readFile(
      output,
      "binary"
    )) as Uint8Array<ArrayBuffer>
    return { status: "ready", blob: new Blob([bytes], { type: "video/mp4" }) }
  } finally {
    close()
  }
}

async function videoDuration(ffmpeg: Engine, input: string) {
  const report = `${input}.duration`
  await ffmpeg.ffprobe([
    "-v",
    "error",
    "-select_streams",
    "v:0",
    "-show_entries",
    "stream=duration",
    "-of",
    "default=noprint_wrappers=1:nokey=1",
    input,
    "-o",
    report,
  ])
  const duration = Number(await ffmpeg.readFile(report, "utf8"))
  if (!Number.isFinite(duration) || duration <= 0)
    throw new Error("Missing clip duration")
  return duration
}

async function inspectClip(ffmpeg: Engine, input: string, index: number) {
  const report = `clip-${index}.json`
  // The bundled FFprobe can report -1 after a successful read.
  await ffmpeg.ffprobe([
    "-v",
    "error",
    "-show_entries",
    "stream=codec_type,width,height,sample_aspect_ratio:stream_disposition=attached_pic:stream_side_data=rotation",
    "-of",
    "json",
    input,
    "-o",
    report,
  ])
  const { streams } = JSON.parse(
    (await ffmpeg.readFile(report, "utf8")) as string
  ) as { streams: Stream[] }
  const video = streams.find(
    (track) => track.codec_type === "video" && !track.disposition?.attached_pic
  )
  if (!video?.width || !video.height) throw new Error("Missing video track")
  return {
    video: { ...video, width: video.width, height: video.height },
    hasAudio: streams.some((track) => track.codec_type === "audio"),
  }
}

function fitFilter(video: Stream & { width: number; height: number }) {
  const [numerator, denominator] = (video.sample_aspect_ratio ?? "1:1")
    .split(":")
    .map(Number)
  const ratio = (numerator ?? 1) / (denominator || 1)
  const displayWidth = video.width * (ratio > 0 ? ratio : 1)
  const rotation =
    video.side_data_list?.find(({ rotation }) => rotation !== undefined)
      ?.rotation ?? 0
  const sideways = Math.abs(rotation) % 180 === 90
  const [wide, high] = sideways
    ? [video.height, displayWidth]
    : [displayWidth, video.height]
  const scale = Math.min(1, 1920 / Math.max(wide, high))
  const width = Math.max(2, Math.round((wide * scale) / 2) * 2)
  const height = Math.max(2, Math.round((high * scale) / 2) * 2)
  const wider = `gte(dar,${width}/${height})`
  const w = `if(${wider},${width},max(2,trunc(${height}*dar/2)*2))`
  const h = `if(${wider},max(2,trunc(${width}/dar/2)*2),${height})`
  return `scale=w='${w}':h='${h}',setsar=1,pad=${width}:${height}:(ow-iw)/2:(oh-ih)/2,fps=30:eof_action=pass`
}

async function normalizeClip(
  ffmpeg: Engine,
  input: string,
  output: string,
  filter: string,
  hasAudio: boolean
) {
  const silence = hasAudio
    ? []
    : ["-f", "lavfi", "-i", "anullsrc=r=48000:cl=stereo"]
  const status = await ffmpeg.exec([
    "-abort_on",
    "empty_output_stream",
    "-i",
    input,
    ...silence,
    "-map",
    "0:V:0",
    "-map",
    hasAudio ? "0:a:0" : "1:a:0",
    "-vf",
    filter,
    "-c:v",
    "libx264",
    // Clips must share the same decode delay, even when a clip has one frame.
    "-bf",
    "0",
    "-preset",
    "veryfast",
    "-crf",
    "20",
    "-pix_fmt",
    "yuv420p",
    "-af",
    "aresample=48000:async=1:first_pts=0,apad",
    "-ac",
    "2",
    "-c:a",
    "pcm_s16le",
    "-shortest",
    output,
  ])
  if (status !== 0) throw new Error("Could not normalize clip")
}
