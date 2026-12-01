import { describe, expect, it, vi } from "vitest"

import { checkSupport } from "./support"

describe("media format support", () => {
  const mime = 'video/webm; codecs="vp9,opus"'

  it("passes the exact type to both probes", () => {
    const playback = vi.fn(() => "probably" as const)
    const recording = vi.fn(() => true)
    expect(checkSupport({ playback, recording }, mime)).toEqual({
      playback: "probably",
      recording: "supported",
    })
    expect(playback).toHaveBeenCalledWith(mime)
    expect(recording).toHaveBeenCalledWith(mime)
  })

  it("preserves uncertain playback and an explicit recording rejection", () => {
    expect(
      checkSupport({ playback: () => "maybe", recording: () => false }, mime)
    ).toEqual({ playback: "maybe", recording: "unsupported" })
  })

  it("distinguishes an absent recording API from a rejected format", () => {
    expect(checkSupport({ playback: () => "" }, mime)).toEqual({
      playback: "unsupported",
      recording: "unavailable",
    })
  })
})
