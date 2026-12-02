import { useEffect, useState } from "react"
import type { RefObject } from "react"

import {
  analyzeFrame,
  drawTrace,
  sampleDimensions,
  vectorSize,
  waveformHeight,
  waveformWidth,
} from "./scopes"

export type VideoSource = { name: string; url: string; local: boolean }

type Analysis =
  | {
      source: VideoSource
      state: "frame"
      position: number
      range: ReturnType<typeof analyzeFrame>["range"]
    }
  | { source: VideoSource; state: "videoError" | "analysisError" }

export function useVideoScopes(
  source: VideoSource | null,
  player: RefObject<HTMLVideoElement | null>,
  waveform: RefObject<HTMLCanvasElement | null>,
  vectorscope: RefObject<HTMLCanvasElement | null>
) {
  const [analysis, setAnalysis] = useState<Analysis | null>(null)

  useEffect(() => {
    const wave = waveform.current?.getContext("2d")
    const vector = vectorscope.current?.getContext("2d")
    function clear() {
      wave?.clearRect(0, 0, waveformWidth, waveformHeight)
      vector?.clearRect(0, 0, vectorSize, vectorSize)
    }
    clear()

    const video = player.current
    if (!source || !video || !wave || !vector) return

    const input = document.createElement("canvas")
    const context = input.getContext("2d", {
      willReadFrequently: true,
      colorSpace: "srgb",
    })
    if (!context) {
      setAnalysis({ source, state: "analysisError" })
      return
    }

    const waveTrace = wave.createImageData(waveformWidth, waveformHeight)
    const vectorTrace = vector.createImageData(vectorSize, vectorSize)
    const nativeFrames = typeof video.requestVideoFrameCallback === "function"
    let frameRequest: number | null = null
    let lastDraw = -Infinity

    const draw = (now: number, position: number, force = false) => {
      if (
        (!force && now - lastDraw < 100) ||
        video.readyState < HTMLMediaElement.HAVE_CURRENT_DATA ||
        video.seeking ||
        !video.videoWidth ||
        !video.videoHeight ||
        video.error
      )
        return

      lastDraw = now
      try {
        const size = sampleDimensions(video.videoWidth, video.videoHeight)
        if (input.width !== size.width || input.height !== size.height) {
          input.width = size.width
          input.height = size.height
        }
        context.imageSmoothingEnabled = false
        context.drawImage(video, 0, 0, size.width, size.height)
        const pixels = context.getImageData(0, 0, size.width, size.height).data
        const frame = analyzeFrame(pixels, size.width, size.height)
        drawTrace(wave, waveTrace, frame.waveform, [138, 247, 182])
        drawTrace(vector, vectorTrace, frame.vectorscope, [192, 239, 255])
        setAnalysis({
          source: source,
          state: "frame",
          position,
          range: frame.range,
        })
      } catch {
        clear()
        setAnalysis({ source: source, state: "analysisError" })
      }
    }

    const tick = (now: number, position: number) => {
      frameRequest = null
      if (video.paused || video.ended || video.error) return
      draw(now, position)
      schedule()
    }

    const schedule = () => {
      if (frameRequest !== null || video.paused || video.ended) return
      frameRequest = nativeFrames
        ? video.requestVideoFrameCallback((time, { mediaTime }) =>
            tick(time, mediaTime)
          )
        : requestAnimationFrame((time) => tick(time, video.currentTime))
    }

    const stop = () => {
      if (frameRequest === null) return
      if (nativeFrames) video.cancelVideoFrameCallback(frameRequest)
      else cancelAnimationFrame(frameRequest)
      frameRequest = null
    }

    const update = () => {
      draw(performance.now(), video.currentTime, true)
    }

    const stopAndUpdate = () => {
      stop()
      update()
    }

    const onVideoError = () => {
      stop()
      clear()
      setAnalysis({ source: source, state: "videoError" })
    }

    video.addEventListener("loadeddata", update)
    video.addEventListener("seeked", update)
    video.addEventListener("play", schedule)
    video.addEventListener("pause", stopAndUpdate)
    video.addEventListener("ended", stopAndUpdate)
    video.addEventListener("error", onVideoError)
    if (video.error) onVideoError()
    else {
      update()
      schedule()
    }

    return () => {
      stop()
      video.removeEventListener("loadeddata", update)
      video.removeEventListener("seeked", update)
      video.removeEventListener("play", schedule)
      video.removeEventListener("pause", stopAndUpdate)
      video.removeEventListener("ended", stopAndUpdate)
      video.removeEventListener("error", onVideoError)
    }
  }, [source, player, waveform, vectorscope])

  return analysis?.source === source ? analysis : null
}
