import { useEffect, useRef, useState, type RefObject } from "react"

export function usePreviewTime(source: RefObject<HTMLVideoElement | null>) {
  const [time, setTime] = useState(0)
  const [requestedTime, setRequestedTime] = useState(0)
  const [seeking, setSeeking] = useState(false)
  const callback = useRef<number>(undefined)
  const paint = useRef<number>(undefined)

  useEffect(() => {
    const video = source.current
    return () => {
      if (callback.current !== undefined)
        video?.cancelVideoFrameCallback(callback.current)
      if (paint.current !== undefined) cancelAnimationFrame(paint.current)
    }
  }, [source])

  function watchFrame(video: HTMLVideoElement) {
    if (!video.requestVideoFrameCallback) return
    if (callback.current !== undefined)
      video.cancelVideoFrameCallback(callback.current)
    callback.current = video.requestVideoFrameCallback((_, { mediaTime }) => {
      callback.current = undefined
      if (video.seeking) {
        watchFrame(video)
      } else {
        setTime(mediaTime)
        setSeeking(false)
      }
    })
  }

  function seek(next: number) {
    const video = source.current
    if (!video || video.currentTime === next) return
    if (paint.current !== undefined) cancelAnimationFrame(paint.current)
    setRequestedTime(next)
    setSeeking(true)
    watchFrame(video)
    video.currentTime = next
  }

  function seeked(video: HTMLVideoElement) {
    setRequestedTime(video.currentTime)
    if (!video.requestVideoFrameCallback) {
      setTime(video.currentTime)
      setSeeking(false)
      return
    }

    // Seeking within the same displayed frame can complete without a new
    // frame callback. Keep its known timestamp and let any later paint update it.
    if (paint.current !== undefined) cancelAnimationFrame(paint.current)
    paint.current = requestAnimationFrame(() => {
      paint.current = undefined
      if (!video.seeking) setSeeking(false)
    })
  }

  return { time, requestedTime, seeking, seek, seeked, watchFrame }
}
