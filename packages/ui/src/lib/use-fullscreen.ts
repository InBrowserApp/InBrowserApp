import { useCallback, useEffect, useRef, useState } from "react"

type FullscreenMode = "inline" | "viewport" | "native"

export function useFullscreen() {
  const ref = useRef<HTMLDivElement>(null)
  const requested = useRef(false)
  const [mode, setMode] = useState<FullscreenMode>("inline")

  const close = useCallback(() => {
    requested.current = false
    if (ref.current && document.fullscreenElement === ref.current) {
      void document.exitFullscreen()
    } else {
      setMode("inline")
    }
  }, [])

  useEffect(() => {
    let wasNative = false
    function changed() {
      if (ref.current && document.fullscreenElement === ref.current) {
        wasNative = true
        if (requested.current) setMode("native")
        else close()
      } else if (wasNative) {
        wasNative = false
        close()
      }
    }
    document.addEventListener("fullscreenchange", changed)
    return () => document.removeEventListener("fullscreenchange", changed)
  }, [close])

  useEffect(() => {
    if (mode !== "viewport") return
    const overflow = document.body.style.overflow
    const key = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !event.defaultPrevented) close()
    }
    document.body.style.overflow = "hidden"
    document.addEventListener("keydown", key)
    return () => {
      document.body.style.overflow = overflow
      document.removeEventListener("keydown", key)
    }
  }, [close, mode])

  function toggle() {
    if (mode !== "inline") {
      close()
      return
    }
    requested.current = true
    setMode("viewport")
    // Keep the viewport usable while the browser processes the native request.
    void ref.current?.requestFullscreen?.().catch(() => {})
  }

  return {
    ref,
    active: mode !== "inline",
    fallback: mode === "viewport",
    toggle,
  }
}
