import { openLocalMedia } from "@workspace/local-media"

type AudioTrack = {
  index: number
  codec_name?: string
  channels?: number
  disposition?: { default: number }
}

type Probe = { streams: AudioTrack[]; format?: { format_name?: string } }

export type AudioResult =
  | { status: "ready"; blob: Blob }
  | { status: "noAudio" }

export async function convertMp4ToMp3(
  file: File,
  signal: AbortSignal
): Promise<AudioResult> {
  const { ffmpeg, input, close } = await openLocalMedia(file, signal)
  try {
    const probeFile = "audio.json"
    // Read the report because this WASM build can return -1 on success.
    await ffmpeg.ffprobe([
      "-v",
      "error",
      "-select_streams",
      "a",
      "-show_entries",
      "stream=index,codec_name,channels:stream_disposition=default:format=format_name",
      "-of",
      "json",
      input,
      "-o",
      probeFile,
    ])
    const { streams, format } = JSON.parse(
      (await ffmpeg.readFile(probeFile, "utf8")) as string
    ) as Probe
    if (!format?.format_name?.split(",").includes("mp4"))
      throw new Error("Could not read MP4")

    const audio =
      streams.find((track) => track.disposition?.default) ?? streams[0]
    if (!audio) return { status: "noAudio" }

    const codec =
      audio.codec_name === "mp3"
        ? ["-c:a", "copy"]
        : [
            "-c:a",
            "libmp3lame",
            "-b:a",
            "192k",
            ...((audio.channels ?? 2) > 2 ? ["-ac", "2"] : []),
          ]
    const output = "audio.mp3"
    const result = await ffmpeg.exec([
      "-abort_on",
      "empty_output",
      "-i",
      input,
      "-map",
      `0:${audio.index}`,
      ...codec,
      output,
    ])
    if (result !== 0) throw new Error("Could not write MP3")
    const bytes = (await ffmpeg.readFile(
      output,
      "binary"
    )) as Uint8Array<ArrayBuffer>
    return { status: "ready", blob: new Blob([bytes], { type: "audio/mpeg" }) }
  } finally {
    close()
  }
}
