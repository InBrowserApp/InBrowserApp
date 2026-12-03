import { openLocalMedia } from "@workspace/local-media"
import { readAudioInfo } from "./core/audio"
import { trackArgs, trackFilename } from "./core/output"
import type { AudioInfo } from "./core/audio"
import type { CueAlbum, TrackRange } from "./core/cue"

export async function probeAudio(file: File, signal: AbortSignal) {
  const { ffmpeg, input, close } = await openLocalMedia(file, signal)
  try {
    const probe = "probe.json"
    await ffmpeg.ffprobe([
      "-v",
      "error",
      "-select_streams",
      "a:0",
      "-show_entries",
      "format=format_name:stream=codec_name,bits_per_sample,bits_per_raw_sample,sample_rate,time_base,duration_ts",
      "-of",
      "json",
      input,
      "-o",
      probe,
    ])
    return readAudioInfo((await ffmpeg.readFile(probe, "utf8")) as string)
  } finally {
    close()
  }
}

export async function splitAudio(
  file: File,
  audio: AudioInfo,
  album: CueAlbum,
  tracks: TrackRange[],
  signal: AbortSignal,
  onTrack: (index: number) => void
) {
  const { ffmpeg, input, close } = await openLocalMedia(file, signal)
  const pieces: File[] = []
  const output = `track.${audio.format}`
  try {
    for (const [index, track] of tracks.entries()) {
      signal.throwIfAborted()
      onTrack(index + 1)
      const args = trackArgs(audio, album, track)
      const status = await ffmpeg.exec([
        "-v",
        "error",
        "-xerror",
        ...args.input,
        "-i",
        input,
        ...args.output,
        output,
      ])
      if (status !== 0) throw new Error("Audio splitting failed")
      const bytes = (await ffmpeg.readFile(output)) as Uint8Array<ArrayBuffer>
      await ffmpeg.deleteFile(output)
      pieces.push(
        new File([bytes], trackFilename(track, audio.format), {
          type: `audio/${audio.format}`,
        })
      )
    }
    return pieces
  } finally {
    close()
  }
}
