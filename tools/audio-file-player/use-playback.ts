import { useEffect, useRef, useState } from "react"

type Source = {
  track: { file: File }
  url: string
  controller: AbortController
  autoplay: boolean
  stage: "native" | "preparing" | "compatible" | "failed"
}

function release(source: Source | null) {
  if (!source) return
  source.controller.abort()
  URL.revokeObjectURL(source.url)
}

export function usePlayback() {
  const audio = useRef<HTMLAudioElement>(null)
  const current = useRef<Source | null>(null)
  const [status, setStatus] = useState<"preparing" | "failed" | null>(null)

  useEffect(() => {
    const media = audio.current!
    return () => {
      const source = current.current
      current.current = null
      if (source) {
        media.removeAttribute("src")
        media.load()
        release(source)
      }
    }
  }, [])

  function play() {
    // Native controls remain available if the browser requires a fresh gesture.
    void audio.current!.play().catch(() => {})
  }

  function open(track: Source["track"], autoplay: boolean) {
    const media = audio.current!
    const previous = current.current
    if (previous?.track === track && previous.stage !== "failed") {
      if (autoplay) {
        previous.autoplay = true
        if (previous.stage !== "preparing") play()
      }
      return
    }
    const url = URL.createObjectURL(track.file)
    current.current = {
      track,
      url,
      autoplay,
      controller: new AbortController(),
      stage: "native",
    }
    setStatus(null)
    media.src = url
    release(previous)
    if (autoplay) play()
  }

  function clear() {
    const media = audio.current!
    const previous = current.current
    current.current = null
    media.removeAttribute("src")
    media.load()
    release(previous)
    setStatus(null)
  }

  function setPlaybackIntent(playing: boolean) {
    const source = current.current
    const media = audio.current!
    if (
      source?.stage === "native" &&
      (playing || (!media.error && media.paused))
    ) {
      source.autoplay = playing
    }
  }

  async function onError() {
    const source = current.current
    const media = audio.current!
    if (!source || !media.error) return
    if (source.stage === "compatible") {
      source.stage = "failed"
      setStatus("failed")
      return
    }
    if (source.stage !== "native") return
    // A native Play click can be the first attempt to decode the file.
    source.autoplay ||= !media.paused
    source.stage = "preparing"
    setStatus("preparing")
    const { signal } = source.controller
    try {
      const { preparePlayback } = await import("./compatibility")
      signal.throwIfAborted()
      const blob = await preparePlayback(source.track.file, signal)
      if (signal.aborted) return
      const oldUrl = source.url
      source.url = URL.createObjectURL(blob)
      source.stage = "compatible"
      media.src = source.url
      URL.revokeObjectURL(oldUrl)
      setStatus(null)
      if (source.autoplay) play()
    } catch {
      if (signal.aborted) return
      source.stage = "failed"
      setStatus("failed")
    }
  }

  return { audio, status, open, clear, onError, setPlaybackIntent }
}
