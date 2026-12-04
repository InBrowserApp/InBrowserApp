import { openLocalMedia } from "@workspace/local-media"

export async function preparePlayback(file: File, signal: AbortSignal) {
  const { ffmpeg, input, close } = await openLocalMedia(file, signal)
  try {
    const output = "playback.mp3"
    const status = await ffmpeg.exec([
      "-protocol_whitelist",
      "file",
      "-i",
      input,
      "-map",
      "0:a:0",
      "-map_metadata",
      "-1",
      "-c:a",
      "libmp3lame",
      "-q:a",
      "2",
      "-ac",
      "2",
      output,
    ])
    if (status !== 0) throw new Error("Could not prepare audio for playback")
    const bytes = (await ffmpeg.readFile(
      output,
      "binary"
    )) as Uint8Array<ArrayBuffer>
    return new Blob([bytes], { type: "audio/mpeg" })
  } finally {
    close()
  }
}
