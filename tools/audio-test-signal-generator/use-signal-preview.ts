import { useEffect, useRef, useState } from "react"

type Session = {
  blob: Blob
  player: HTMLAudioElement
  dispose: () => void
}

function useSignalPreview() {
  const active = useRef<Session | null>(null)
  const [status, setStatus] = useState<"idle" | "playing" | "error">("idle")

  useEffect(
    () => () => {
      active.current?.dispose()
      active.current = null
    },
    []
  )

  function stop() {
    active.current?.player.pause()
    setStatus("idle")
  }

  function toggle(blob: Blob) {
    if (active.current?.blob !== blob) {
      active.current?.dispose()
      const url = URL.createObjectURL(blob)
      const player = new Audio(url)
      player.onplaying = () => setStatus("playing")
      player.onpause = player.onended = () => setStatus("idle")
      active.current = {
        blob,
        player,
        dispose() {
          player.onplaying = player.onpause = player.onended = null
          player.pause()
          player.removeAttribute("src")
          URL.revokeObjectURL(url)
        },
      }
    }
    const { player } = active.current
    if (!player.paused) {
      stop()
      return
    }

    setStatus("idle")
    player.currentTime = 0
    void player.play().catch((error: unknown) => {
      if (
        active.current?.player === player &&
        !(error instanceof DOMException && error.name === "AbortError")
      ) {
        setStatus("error")
      }
    })
  }

  return { status, stop, toggle }
}

export { useSignalPreview }
