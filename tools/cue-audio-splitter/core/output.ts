import type { AudioInfo } from "./audio"
import type { CueAlbum, TrackRange } from "./cue"

export function trackArgs(
  audio: AudioInfo,
  album: CueAlbum,
  track: TrackRange
) {
  // Seek to a whole second before the cut, then trim exact decoded sample counts.
  const seek = Math.max(0, Math.floor(track.start / audio.rate) - 1)
  const offset = seek * audio.rate
  const codec =
    audio.format === "wav"
      ? ["-c:a", `pcm_s${audio.depth}le`]
      : ["-c:a", "flac", "-sample_fmt", audio.depth === 16 ? "s16" : "s32"]
  const metadata = [
    ["title", track.title],
    ["artist", track.artist ?? album.artist],
    ["album", album.title],
    ["album_artist", album.artist],
    ["track", track.number],
  ]
  return {
    input: ["-ss", String(seek)],
    output: [
      "-map",
      "0:a:0",
      "-map_metadata",
      "-1",
      "-af",
      `atrim=start_sample=${track.start - offset}:end_sample=${track.end - offset},asetpts=PTS-STARTPTS`,
      ...codec,
      ...metadata.flatMap(([key, value]) =>
        value ? ["-metadata", `${key}=${value}`] : []
      ),
    ],
  }
}

export function trackFilename(
  track: TrackRange,
  extension: AudioInfo["format"]
) {
  const number = String(track.number).padStart(2, "0")
  const title = Array.from(
    (track.title ?? "")
      .replace(/[<>:"/\\|?*\p{Cc}]/gu, "_")
      .replace(/^[. ]+|[. ]+$/g, "")
  )
    .slice(0, 55)
    .join("")
    .trimEnd()
  return `${number}${title ? ` - ${title}` : ""}.${extension}`
}

export function formatTime(samples: number, rate: number) {
  const hundredths = Math.round((samples * 100) / rate)
  const minutes = Math.floor(hundredths / 6000)
  const seconds = String(Math.floor(hundredths / 100) % 60).padStart(2, "0")
  const fraction = String(hundredths % 100).padStart(2, "0")
  return `${minutes}:${seconds}.${fraction}`
}
