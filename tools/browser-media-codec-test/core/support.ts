type BrowserProbe = {
  playback: (mime: string) => CanPlayTypeResult
  recording?: (mime: string) => boolean
}

type SupportStatus =
  | "probably"
  | "maybe"
  | "supported"
  | "unsupported"
  | "unavailable"

function checkSupport(probe: BrowserProbe, mime: string) {
  const playback = probe.playback(mime) || "unsupported"
  const recording = probe.recording?.(mime)
  return {
    playback,
    recording:
      recording === undefined
        ? "unavailable"
        : recording
          ? "supported"
          : "unsupported",
  } satisfies Record<"playback" | "recording", SupportStatus>
}

export { checkSupport }
export type { BrowserProbe, SupportStatus }
