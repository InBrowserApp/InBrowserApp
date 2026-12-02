import { openLocalMedia } from "@workspace/local-media"

type Format = "mp4" | "mov"
type Tags = Record<string, string>
type Stream = {
  index: number
  codec_type: string
  disposition?: { attached_pic?: number }
  tags?: Tags
}
type Probe = {
  streams: Stream[]
  chapters: { id: number }[]
  format: { format_name: string; tags?: Tags }
}

const tagLabels = {
  location: ["location", "location.iso6709", "gpscoordinates"],
  date: ["creation_time", "creationdate", "date"],
  deviceMake: ["make", "manufacturer"],
  deviceModel: ["model", "camera.model", "camera_model"],
  title: ["title"],
  creator: ["artist", "author", "creator"],
  comment: ["comment", "description"],
  trackName: ["handler_name"],
  software: ["software", "encoder"],
} as const

type Label = keyof typeof tagLabels
const labels = Object.keys(tagLabels) as Label[]
const keysToLabels = new Map<string, Label>(
  labels.flatMap((label) => tagLabels[label].map((key) => [key, label]))
)
const playbackTags = new Set([
  "major_brand",
  "minor_version",
  "compatible_brands",
  "vendor_id",
  "language",
])
const defaultTrackNames = new Set([
  "VideoHandler",
  "SoundHandler",
  "SubtitleHandler",
  "DataHandler",
])

export type DescriptiveTag = { key: string; value: string; label?: Label }
export type VideoMetadata = {
  format: Format
  tracks: { index: number; language?: string }[]
  tags: DescriptiveTag[]
  chapters: number
  extraTracks: number
}

function descriptiveTags(groups: (Tags | undefined)[]) {
  const tags = new Map<string, DescriptiveTag>()
  for (const group of groups) {
    for (const [key, raw] of Object.entries(group ?? {})) {
      const tag = key
        .toLowerCase()
        .replace(/^com\.(apple\.quicktime|android)\./, "")
      const value = raw.trim()
      if (!value || playbackTags.has(tag)) continue
      if (tag === "handler_name" && defaultTrackNames.has(value)) continue
      const label = keysToLabels.get(
        tag.replace(/^location-[a-z]{3}$/, "location")
      )
      const instant = label === "date" ? Date.parse(value) : NaN
      const identity = `${label ?? key}\n${Number.isFinite(instant) ? instant : value}`
      if (!tags.has(identity) || tag === "creationdate") {
        tags.set(identity, { key, value, label })
      }
    }
  }
  const rank = (tag: DescriptiveTag) =>
    tag.label ? labels.indexOf(tag.label) : labels.length
  return [...tags.values()].sort((first, second) => rank(first) - rank(second))
}

function isPicture(track: Stream) {
  return track.codec_type === "video" && !track.disposition?.attached_pic
}

export async function readMetadata(
  file: File,
  signal: AbortSignal
): Promise<VideoMetadata> {
  const { ffmpeg, input, close } = await openLocalMedia(file, signal)
  try {
    const report = "metadata.json"
    await ffmpeg.ffprobe([
      "-v",
      "error",
      "-show_entries",
      "format=format_name:format_tags:stream=index,codec_type:stream_disposition=attached_pic:stream_tags:chapter=id",
      "-of",
      "json",
      input,
      "-o",
      report,
    ])
    const { format, streams, chapters } = JSON.parse(
      (await ffmpeg.readFile(report, "utf8")) as string
    ) as Probe
    if (
      !format?.format_name.split(",").includes("mp4") ||
      !streams.some(isPicture)
    ) {
      throw new Error("An MP4 or MOV video track is required")
    }
    const brand = format.tags?.major_brand?.trim()
    // An editable metadata tag can shadow the real file type reported by FFprobe.
    const signature = await file.slice(4, 12).text()
    const quickTime =
      signature === "ftypqt  " ||
      (!signature.startsWith("ftyp") &&
        (brand === "qt" || /\.mov$/i.test(file.name)))
    const tracks = streams.filter(
      (track) =>
        isPicture(track) ||
        track.codec_type === "audio" ||
        track.codec_type === "subtitle"
    )
    return {
      format: quickTime ? "mov" : "mp4",
      tracks: tracks.map(({ index, tags }) => ({
        index,
        language: tags?.language,
      })),
      tags: descriptiveTags([
        format.tags,
        ...streams.map((stream) => stream.tags),
      ]),
      chapters: chapters.length,
      extraTracks: streams.length - tracks.length,
    }
  } finally {
    close()
  }
}

export async function cleanVideo(
  file: File,
  metadata: VideoMetadata,
  signal: AbortSignal
) {
  const { ffmpeg, input, close } = await openLocalMedia(file, signal)
  try {
    const { format, tracks } = metadata
    const output = `cleaned.${format}`
    const mapping = tracks.flatMap(({ index }) => ["-map", `0:${index}`])
    const languages = tracks.flatMap(({ language }, index) =>
      language ? [`-metadata:s:${index}`, `language=${language}`] : []
    )
    const code = await ffmpeg.exec([
      "-abort_on",
      "empty_output_stream",
      "-i",
      input,
      ...mapping,
      "-c",
      "copy",
      // The bundled MP4 muxer still gates copying valid FLAC audio behind this option.
      "-strict",
      "experimental",
      "-map_metadata",
      "-1",
      "-map_metadata:s",
      "-1",
      "-map_chapters",
      "-1",
      "-write_tmcd",
      "0",
      "-fflags",
      "+bitexact",
      ...languages,
      "-movflags",
      "+faststart",
      output,
    ])
    if (code !== 0) throw new Error("Could not remove video metadata")
    const bytes = (await ffmpeg.readFile(
      output,
      "binary"
    )) as Uint8Array<ArrayBuffer>
    return new Blob([bytes], {
      type: format === "mov" ? "video/quicktime" : "video/mp4",
    })
  } finally {
    close()
  }
}
