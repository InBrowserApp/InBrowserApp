import { useEffect, useRef, useState } from "react"

export function useFullscreen() {
  const ref = useRef<HTMLDivElement>(null)
  const [native, setNative] = useState(false)
  const [fallback, setFallback] = useState(false)

  useEffect(() => {
    function changed() {
      setNative(
        document.fullscreenElement === ref.current && ref.current !== null
      )
    }
    document.addEventListener("fullscreenchange", changed)
    return () => document.removeEventListener("fullscreenchange", changed)
  }, [])

  useEffect(() => {
    if (!fallback) return
    const overflow = document.body.style.overflow
    const key = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !event.defaultPrevented) setFallback(false)
    }
    document.body.style.overflow = "hidden"
    document.addEventListener("keydown", key)
    return () => {
      document.body.style.overflow = overflow
      document.removeEventListener("keydown", key)
    }
  }, [fallback])

  async function toggle() {
    if (native) {
      await document.exitFullscreen()
      return
    }
    if (fallback) {
      setFallback(false)
      return
    }
    const element = ref.current
    if (element?.requestFullscreen) {
      try {
        await element.requestFullscreen()
        return
      } catch {
        // Expand within the viewport when the browser declines fullscreen.
      }
    }
    setFallback(true)
  }

  return { ref, active: native || fallback, fallback, toggle }
}
