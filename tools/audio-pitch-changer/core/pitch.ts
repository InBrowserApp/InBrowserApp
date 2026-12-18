const rate = 48000
const limit = rate * 600

export function pitchRatio(semitones: number) {
  return 2 ** (semitones / 12)
}

export async function changePitch(
  file: File,
  semitones: number,
  signal: AbortSignal
) {
  const { openLocalMedia } = await import("@workspace/local-media")
  const { ffmpeg, input, close } = await openLocalMedia(file, signal)
  try {
    const shifted = Math.round(rate * pitchRatio(semitones))
    const output = "shifted.wav"
    // Compensate for the actual integer sample rate used by asetrate.
    const filters = [
      `aresample=${rate}`,
      `asetrate=${shifted}`,
      `aresample=${rate}`,
      `atempo=${rate / shifted}`,
      "aformat=channel_layouts=mono|stereo",
      `atrim=end_sample=${limit + 1}`,
    ]
    const status = await ffmpeg.exec([
      "-xerror",
      "-abort_on",
      "empty_output_stream",
      "-protocol_whitelist",
      "file",
      "-i",
      input,
      "-map",
      "0:a:0",
      "-map_metadata",
      "-1",
      "-map_chapters",
      "-1",
      "-af",
      filters.join(","),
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
    if (bytes.length <= 44) return "error"
    const header = new DataView(bytes.buffer, bytes.byteOffset, 44)
    if (header.getUint32(36) !== 0x64617461) return "error"
    const channels = header.getUint16(22, true)
    const frames = (bytes.length - 44) / (channels * 2)
    if (frames > limit) return "tooLong"
    return {
      audio: new Blob([bytes], { type: "audio/wav" }),
      short: frames < rate,
    }
  } finally {
    close()
  }
}
