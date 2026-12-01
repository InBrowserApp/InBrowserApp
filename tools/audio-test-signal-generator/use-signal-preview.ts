import { useCallback, useEffect, useRef, useState } from "react"

function useSignalPreview() {
  const active = useRef<{ player: HTMLAudioElement; url: string } | null>(null)
  const [status, setStatus] = useState<"idle" | "playing" | "error">("idle")

  const dispose = useCallback(() => {
    const session = active.current
    if (!session) return
    active.current = null
    const { player, url } = session
    player.onplaying = player.onpause = player.onended = null
    player.pause()
    player.removeAttribute("src")
    player.load()
    URL.revokeObjectURL(url)
  }, [])

  useEffect(() => dispose, [dispose])

  function stop() {
    dispose()
    setStatus("idle")
  }

  function toggle(blob: Blob) {
    if (active.current) {
      stop()
      return
    }

    setStatus("idle")
    const url = URL.createObjectURL(blob)
    const player = new Audio(url)
    active.current = { player, url }
    player.onplaying = () => setStatus("playing")
    player.onpause = player.onended = stop

    void player.play().catch(() => {
      if (active.current?.player !== player) return
      dispose()
      setStatus("error")
    })
  }

  return { status, stop, toggle }
}

export { useSignalPreview }
