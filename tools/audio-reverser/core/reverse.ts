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
      "stream=sample_rate,channels,codec_name,duration_ts,time_base",
      "-of",
      "json",
      ...source,
      "-o",
      "info.json",
    ])
    const { streams } = JSON.parse(
      String(await ffmpeg.readFile("info.json", "utf8"))
    )
    const stream = streams[0]
    const rate = Number(stream?.sample_rate)
    const channels = Number(stream?.channels)
    if (!Number.isInteger(rate) || rate <= 0) return "error"
    if (rate > 48000 || ![1, 2].includes(channels)) return "unsupported"

    // Include one AAC packet beyond the limit so padding can be distinguished from overflow.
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
      `aformat=sample_fmts=s16,atrim=end_sample=${limit + 1024},areverse`,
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
    if (bytes.length <= 44) return "error"
    const header = new DataView(bytes.buffer, bytes.byteOffset, 44)
    if (header.getUint32(36) !== 0x64617461) return "error"
    const frameBytes = channels * 2
    const decoded = (bytes.length - 44) / frameBytes
    const duration = Number(stream.duration_ts)
    // AAC in MP4 can decode to whole 1024-sample packets. Only remove the
    // leading padding of the reversed WAV when the track length explains it.
    const padded =
      stream.codec_name === "aac" &&
      stream.time_base === `1/${rate}` &&
      duration > 0 &&
      decoded === Math.ceil(duration / 1024) * 1024
    const frames = padded ? duration : decoded
    if (frames > limit) return "tooLong"
    const size = frames * frameBytes
    header.setUint32(4, 36 + size, true)
    header.setUint32(40, size, true)
    return new Blob([bytes.subarray(0, 44), bytes.subarray(-size)], {
      type: "audio/wav",
    })
  } finally {
    close()
  }
}
