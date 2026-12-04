import { useEffect, useRef, useState } from "react"
import { DocumentIconButton } from "@workspace/ui/components/tool/document-icon-button"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Slider } from "@workspace/ui/components/ui/slider"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import {
  Maximize2,
  Minimize2,
  Pause,
  Play,
  Volume2,
  VolumeX,
} from "@workspace/ui/icons"
import type JASSUB from "jassub"
import type { Messages } from "./types"

function clock(seconds: number) {
  const time = Math.floor(seconds)
  return `${Math.floor(time / 60)}:${String(time % 60).padStart(2, "0")}`
}

export function Player({
  video,
  subtitles,
  fontFiles,
  encoding,
  messages: m,
}: {
  video: File
  subtitles: File | null
  fontFiles: File[]
  encoding: string
  messages: Messages
}) {
  const element = useRef<HTMLVideoElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const [source, setSource] = useState<{ file: File; url: string }>()
  const [loaded, setLoaded] = useState("")
  const [videoError, setVideoError] = useState(false)
  const [status, setStatus] = useState<"loading" | "error">()
  const [fullscreen, setFullscreen] = useState(false)
  const [duration, setDuration] = useState(0)
  const [position, setPosition] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(false)
  const url = source?.file === video ? source.url : undefined

  useEffect(() => {
    const nextUrl = URL.createObjectURL(video)
    setVideoError(false)
    setPosition(0)
    setDuration(0)
    setPlaying(false)
    setSource({ file: video, url: nextUrl })
    return () => URL.revokeObjectURL(nextUrl)
  }, [video])

  useEffect(() => {
    if (!url || loaded !== url || !subtitles || videoError) {
      setStatus(undefined)
      return
    }
    const target = element.current!
    let alive = true
    let renderer: JASSUB | undefined
    function drawPaused() {
      if (!alive || !renderer || !target.paused) return
      void renderer
        .manualRender(
          {
            expectedDisplayTime: performance.now(),
            width: target.videoWidth,
            height: target.videoHeight,
            mediaTime: target.currentTime,
          },
          true
        )
        .catch(() => {
          if (alive) setStatus("error")
        })
    }

    setStatus("loading")
    async function start(file: File) {
      try {
        const { createRenderer, subtitleOptions } = await import("./renderer")
        const options = await subtitleOptions(file, fontFiles, encoding)
        if (!alive) return
        renderer = createRenderer(target, options)
        await renderer.setVideo(target)
        if (!alive) return
        setStatus(undefined)
        drawPaused()
        target.addEventListener("seeked", drawPaused)
      } catch {
        if (alive) setStatus("error")
        void renderer?.destroy().catch(() => undefined)
      }
    }
    void start(subtitles)
    return () => {
      alive = false
      target.removeEventListener("seeked", drawPaused)
      void renderer?.destroy().catch(() => undefined)
    }
  }, [url, loaded, subtitles, fontFiles, encoding, videoError])

  useEffect(() => {
    function syncFullscreen() {
      setFullscreen(document.fullscreenElement === stage.current)
    }
    document.addEventListener("fullscreenchange", syncFullscreen)
    return () =>
      document.removeEventListener("fullscreenchange", syncFullscreen)
  }, [])

  function toggleFullscreen() {
    const request = fullscreen
      ? document.exitFullscreen()
      : stage.current?.requestFullscreen()
    void request?.catch(() => undefined)
  }

  function togglePlayback() {
    const target = element.current
    if (!target) return
    if (target.paused) void target.play().catch(() => undefined)
    else target.pause()
  }

  return (
    <>
      <div
        ref={stage}
        className={fullscreen ? "flex h-screen flex-col bg-black" : undefined}
      >
        <div
          className={
            fullscreen
              ? "relative min-h-0 flex-1 overflow-hidden"
              : "relative aspect-video max-h-[66vh] w-full overflow-hidden bg-black sm:max-h-[clamp(17rem,calc(100svh-29rem),44rem)]"
          }
        >
          {/* oxlint-disable-next-line jsx-a11y/media-has-caption -- The selected captions render through libass. */}
          <video
            ref={element}
            src={url}
            aria-label={m.preview}
            disablePictureInPicture
            playsInline
            preload="auto"
            className="block size-full object-contain"
            onLoadedData={({ currentTarget }) => {
              if (
                url &&
                currentTarget.readyState >= currentTarget.HAVE_CURRENT_DATA
              ) {
                setLoaded(url)
              }
            }}
            onDurationChange={(event) => {
              const value = event.currentTarget.duration
              setDuration(Number.isFinite(value) ? value : 0)
            }}
            onTimeUpdate={(event) =>
              setPosition(event.currentTarget.currentTime)
            }
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onEnded={() => setPlaying(false)}
            onVolumeChange={(event) => setMuted(event.currentTarget.muted)}
            onError={() => setVideoError(true)}
          />
        </div>
        <div className="flex shrink-0 items-center gap-1 border-t bg-background px-2 text-foreground sm:gap-2">
          <DocumentIconButton
            label={playing ? m.pause : m.play}
            onClick={togglePlayback}
            disabled={videoError}
          >
            {playing ? (
              <Pause aria-hidden="true" />
            ) : (
              <Play aria-hidden="true" />
            )}
          </DocumentIconButton>
          <Slider
            min={0}
            max={duration || 1}
            step={0.05}
            value={[Math.min(duration, position)]}
            disabled={!duration || videoError}
            aria-label={m.seek}
            aria-valuetext={`${clock(position)} / ${clock(duration)}`}
            className="h-9 min-w-0 flex-1"
            dir="ltr"
            onValueChange={([time]) => {
              if (element.current) element.current.currentTime = time!
              setPosition(time!)
            }}
          />
          <bdi className="shrink-0 text-xs text-muted-foreground tabular-nums">
            {clock(position)} / {clock(duration)}
          </bdi>
          <DocumentIconButton
            label={muted ? m.unmute : m.mute}
            onClick={() => {
              if (element.current)
                element.current.muted = !element.current.muted
            }}
          >
            {muted ? (
              <VolumeX aria-hidden="true" />
            ) : (
              <Volume2 aria-hidden="true" />
            )}
          </DocumentIconButton>
          {document.fullscreenEnabled && !videoError && (
            <DocumentIconButton
              label={fullscreen ? m.exitFullscreen : m.fullscreen}
              onClick={toggleFullscreen}
            >
              {fullscreen ? (
                <Minimize2 aria-hidden="true" />
              ) : (
                <Maximize2 aria-hidden="true" />
              )}
            </DocumentIconButton>
          )}
        </div>
      </div>
      {videoError || status === "error" ? (
        <Alert
          variant="destructive"
          className="rounded-none border-x-0 border-b-0"
        >
          <AlertDescription>
            {videoError ? m.videoError : m.subtitleError}
          </AlertDescription>
        </Alert>
      ) : status === "loading" ? (
        <p
          role="status"
          className="flex items-center gap-2 border-t px-3 py-2 text-sm"
        >
          <Spinner aria-hidden="true" />
          {m.loadingSubtitles}
        </p>
      ) : null}
    </>
  )
}
