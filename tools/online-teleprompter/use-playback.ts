import { useEffect, useRef, useState } from "react"

function distance(view: HTMLElement) {
  return view.scrollHeight - view.clientHeight
}

export function usePlayback(speed: number, size: number) {
  const viewport = useRef<HTMLDivElement>(null)
  const text = useRef<HTMLDivElement>(null)
  const marker = useRef<HTMLDivElement>(null)
  const anchor = useRef<{ line: number; offset: number } | null>(null)
  const progress = useRef(0)
  const extent = useRef(0)
  const [playing, setPlaying] = useState(false)

  function pause() {
    setPlaying(false)
  }

  function restart() {
    pause()
    progress.current = 0
    anchor.current = null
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
    if (!length || length !== extent.current) return
    if (!playing) progress.current = view.scrollTop / length

    // Hit-test once per line. A percentage alone can lose the sentence on rotation.
    const line = Math.round(view.scrollTop / (size * 1.5))
    if (anchor.current?.line === line) return
    const cue = marker.current!.getBoundingClientRect()
    const caret = document.caretPositionFromPoint?.(
      cue.left + cue.width / 2,
      cue.top + cue.height / 2
    )
    anchor.current =
      caret && caret.offsetNode === text.current!.firstChild
        ? { line, offset: caret.offset }
        : null
  }

  useEffect(() => {
    const view = viewport.current!
    const observer = new ResizeObserver(() => {
      const length = distance(view)
      extent.current = length
      const node = text.current!.firstChild
      if (
        length &&
        node &&
        anchor.current &&
        progress.current > 0 &&
        progress.current < 1
      ) {
        // Include the character so a blank line has a measurable rectangle too.
        const range = document.createRange()
        const offset = anchor.current.offset
        range.setStart(node, offset)
        range.setEnd(node, Math.min(offset + 1, node.textContent!.length))
        const rect = range.getBoundingClientRect()
        if (rect.height) {
          const cue = marker.current!.getBoundingClientRect()
          view.scrollTop +=
            rect.top + rect.height / 2 - (cue.top + cue.height / 2)
          progress.current = view.scrollTop / length
          return
        }
      }
      view.scrollTop = progress.current * length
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

  return {
    viewport,
    text,
    marker,
    playing,
    toggle,
    pause,
    restart,
    rememberPosition,
  }
}
