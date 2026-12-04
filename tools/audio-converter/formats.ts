export const formats = {
  mp3: {
    label: "MP3",
    mime: "audio/mpeg",
    encoder: "libmp3lame",
    lossy: true,
  },
  m4a: {
    label: "M4A (AAC)",
    mime: "audio/mp4",
    encoder: "aac",
    lossy: true,
  },
  opus: {
    label: "Opus",
    mime: "audio/ogg",
    encoder: "libopus",
    lossy: true,
  },
  wav: {
    label: "WAV (16-bit PCM)",
    mime: "audio/wav",
    encoder: "pcm_s16le",
    lossy: false,
  },
  flac: {
    label: "FLAC",
    mime: "audio/flac",
    encoder: "flac",
    lossy: false,
  },
} as const

export type Format = keyof typeof formats
export function availableBitrates(format: Format) {
  return format === "opus"
    ? [64, 96, 128, 192, 256]
    : [64, 96, 128, 192, 256, 320]
}

export function encodingArguments(format: Format, bitrate: number) {
  const { encoder, lossy } = formats[format]
  const args = ["-c:a", encoder]
  if (lossy) args.push("-b:a", `${bitrate}k`)
  if (format === "mp3" || format === "opus") {
    args.push("-af", "aformat=channel_layouts=mono|stereo")
  }
  if (format === "opus") {
    // The packaged WASM encoder needs 10 ms frames for reliable stereo output.
    args.push("-ar", "48000", "-frame_duration", "10")
  }
  return args
}

function portableStem(name: string) {
  const dot = name.lastIndexOf(".")
  const base = dot > 0 ? name.slice(0, dot) : name
  const stem =
    Array.from(base, (character) =>
      character.charCodeAt(0) < 32 || '<>:"/\\|?*'.includes(character)
        ? "-"
        : character
    )
      .join("")
      .trim() || "audio"
  return /^(?:con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\.|$)/i.test(stem)
    ? `_${stem}`
    : stem
}

export function outputNames(files: File[], format: Format) {
  const used = new Set<string>()
  const key = (name: string) => name.normalize("NFC").toLowerCase()
  return files.map((file) => {
    const stem = portableStem(file.name)
    let name = `${stem}.${format}`
    for (let copy = 2; used.has(key(name)); copy++) {
      name = `${stem} (${copy}).${format}`
    }
    used.add(key(name))
    return name
  })
}
