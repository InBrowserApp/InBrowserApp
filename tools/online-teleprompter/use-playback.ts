import { useEffect, useRef, useState } from "react"

function distance(view: HTMLElement) {
  return view.scrollHeight - view.clientHeight
}

export function usePlayback(speed: number, size: number) {
  const viewport = useRef<HTMLDivElement>(null)
  const text = useRef<HTMLDivElement>(null)
  const progress = useRef(0)
  const extent = useRef(0)
  const [playing, setPlaying] = useState(false)

  function pause() {
    setPlaying(false)
  }

  function restart() {
    pause()
    progress.current = 0
    viewport.current!.scrollTop = 0
  }

  function toggle() {
    const view = viewport.current!
    if (!playing && view.scrollTop >= distance(view) - 1) restart()
    setPlaying(!playing)
  }

  function rememberPosition() {
    const view = viewport.current!
    const length = distance(view)
    // A narrower scroll range can trigger a scroll event before ResizeObserver runs.
    if (!playing && length && length === extent.current)
      progress.current = view.scrollTop / length
  }

  useEffect(() => {
    const view = viewport.current!
    // Reflow changes the number of lines. Keep the reader near the same passage.
    const observer = new ResizeObserver(() => {
      extent.current = distance(view)
      view.scrollTop = progress.current * extent.current
    })
    observer.observe(view)
    observer.observe(text.current!)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!playing) return
    // Keep the screen on during a hands-free take. Battery saver can deny this.
    const request = navigator.wakeLock?.request("screen").catch(() => undefined)
    return () => {
      void request?.then((lock) => lock?.release())
    }
  }, [playing])

  useEffect(() => {
    if (!playing) return
    const view = viewport.current!
    // At speed 5 a line takes two seconds. Retain subpixel motion across frames.
    const pixelsPerSecond = (speed * size * 1.5) / 10
    let last: number | undefined
    let frame: number
    function advance(time: number) {
      const elapsed = time - (last ?? time)
      last = time
      const length = distance(view)
      if (!length) return pause()
      progress.current = Math.min(
        1,
        progress.current + (elapsed * pixelsPerSecond) / 1000 / length
      )
      view.scrollTop = progress.current * length
      if (progress.current === 1) pause()
      else frame = requestAnimationFrame(advance)
    }

    function visibilityChanged() {
      if (document.hidden) pause()
    }

    frame = requestAnimationFrame(advance)
    document.addEventListener("visibilitychange", visibilityChanged)
    return () => {
      cancelAnimationFrame(frame)
      document.removeEventListener("visibilitychange", visibilityChanged)
    }
  }, [playing, speed, size])

  return { viewport, text, playing, toggle, pause, restart, rememberPosition }
}
