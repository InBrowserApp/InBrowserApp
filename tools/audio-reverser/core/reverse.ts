import { openLocalMedia } from "@workspace/local-media"

export async function reverseAudio(file: File, signal: AbortSignal) {
  const { ffmpeg, input, close } = await openLocalMedia(file, signal)
  try {
    const source = ["-protocol_whitelist", "file", "-i", input]
    // The WASM probe can return -1 on success. Validate the stream it wrote.
    await ffmpeg.ffprobe([
      "-v",
      "error",
      "-select_streams",
      "a:0",
      "-show_entries",
      "stream=sample_rate,channels",
      "-of",
      "json",
      ...source,
      "-o",
      "info.json",
    ])
    const { streams } = JSON.parse(
      String(await ffmpeg.readFile("info.json", "utf8"))
    )
    const rate = Number(streams[0]?.sample_rate)
    const channels = Number(streams[0]?.channels)
    if (!Number.isInteger(rate) || rate <= 0) return "error"
    if (rate > 48000 || ![1, 2].includes(channels)) return "unsupported"

    // Buffer at most one extra sample frame to detect overflow even without duration metadata.
    const limit = rate * 300
    const output = "reversed.wav"
    const status = await ffmpeg.exec([
      "-xerror",
      ...source,
      "-map",
      "0:a:0",
      "-map_metadata",
      "-1",
      "-map_chapters",
      "-1",
      "-af",
      `aformat=sample_fmts=s16,atrim=end_sample=${limit + 1},areverse`,
      "-fflags",
      "+bitexact",
      "-c:a",
      "pcm_s16le",
      output,
    ])
    if (status !== 0) return "error"
    const bytes = (await ffmpeg.readFile(
      output,
      "binary"
    )) as Uint8Array<ArrayBuffer>
    // Bitexact mono/stereo PCM uses a 44-byte WAV header without encoder tags.
    if (
      bytes.length <= 44 ||
      new DataView(bytes.buffer, bytes.byteOffset).getUint32(36) !== 0x64617461
    )
      return "error"
    if (bytes.length > 44 + limit * channels * 2) return "tooLong"
    return new Blob([bytes], { type: "audio/wav" })
  } finally {
    close()
  }
}
