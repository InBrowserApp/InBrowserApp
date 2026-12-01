import { useEffect, useId, useRef, useState } from "react"
import { DocumentDownload } from "@workspace/ui/components/tool/document-download"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import { Pause, Play, Video } from "@workspace/ui/icons"
import { createTurntable } from "./scene"
import { defaults, frames } from "./settings"
import { VideoSettings } from "./video-settings"
import type { OpenModel } from "@workspace/ui/model-viewer-loader"
import type { Encoding } from "./encode"
import type Messages from "./messages/en.json"
import type { Turntable } from "./scene"
import type { Framing, Settings } from "./settings"

type Job =
  | { kind: "rendering"; progress: number }
  | { kind: "ready"; file: File }
  | { kind: "failed" }

export default function Studio({
  model,
  messages: m,
  lang,
}: {
  model: OpenModel
  messages: typeof Messages
  lang: string
}) {
  const heading = useId()
  const previewHeading = useRef<HTMLHeadingElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const active = useRef<AbortController>(null)
  const [scene, setScene] = useState<Turntable | null>()
  const [settings, setSettings] = useState<Settings>({
    ...defaults,
    axis: model.zUp ? "Z" : "Y",
  })
  const [support, setSupport] = useState<{
    frame: Framing
    encodings: Encoding[]
  }>()
  const [format, setFormat] = useState<Encoding["format"]>("mp4")
  const [job, setJob] = useState<Job>()
  const [playing, setPlaying] = useState(false)
  const [position, setPosition] = useState(0)
  const rendering = job?.kind === "rendering"
  const video = job?.kind === "ready" ? job.file : undefined
  const degrees = Math.min(359, Math.round(position * 360))
  const size = frames[settings.frame]
  const ratio = size.width / size.height
  const encodings =
    support?.frame === settings.frame ? support.encodings : undefined
  const encoding =
    encodings?.find((item) => item.format === format) ?? encodings?.[0]
  const percent = new Intl.NumberFormat(lang, { style: "percent" })
  const number = new Intl.NumberFormat(lang)

  useEffect(() => {
    if (document.activeElement === document.body)
      previewHeading.current?.focus({ preventScroll: true })
    const element = canvas.current!
    let next: Turntable
    try {
      next = createTurntable(element, model)
    } catch {
      setScene(null)
      return
    }
    setScene(next)
    function lost() {
      active.current?.abort()
      setPlaying(false)
      setScene(null)
    }
    element.addEventListener("webglcontextlost", lost)
    return () => {
      const request = active.current
      active.current = null
      request?.abort()
      element.removeEventListener("webglcontextlost", lost)
      next.dispose()
    }
  }, [model])

  useEffect(() => {
    const frame = settings.frame
    let current = true
    void import("./encode")
      .then(({ availableEncodings }) => availableEncodings(frames[frame]))
      .catch(() => [])
      .then((encodings) => {
        if (current) setSupport({ frame, encodings })
      })
    return () => {
      current = false
    }
  }, [settings.frame])

  useEffect(() => {
    if (!rendering) {
      scene?.configure(
        { width: size.width / 2, height: size.height / 2 },
        settings
      )
    }
  }, [scene, rendering, size, settings])

  useEffect(() => {
    if (!rendering) scene?.render(position)
  }, [scene, rendering, settings, position])

  useEffect(() => {
    if (!playing || rendering) return
    let last = performance.now()
    let animation = requestAnimationFrame(tick)
    function tick(now: number) {
      const step = (now - last) / (settings.duration * 1000)
      last = now
      setPosition((previous) => (previous + step) % 1)
      animation = requestAnimationFrame(tick)
    }
    return () => cancelAnimationFrame(animation)
  }, [playing, rendering, settings.duration])

  function update<K extends keyof Settings>(key: K, value: Settings[K]) {
    setSettings((previous) => ({ ...previous, [key]: value }))
    setJob(undefined)
  }

  async function createVideo() {
    if (!scene || !encoding || active.current) return
    const request = new AbortController()
    active.current = request
    setPlaying(false)
    setJob({ kind: "rendering", progress: 0 })
    let next: Job
    try {
      const { encodeTurntable } = await import("./encode")
      request.signal.throwIfAborted()
      scene.configure(size, settings)
      const file = await encodeTurntable({
        canvas: canvas.current!,
        render: scene.render,
        encoding,
        duration: settings.duration,
        name: model.name,
        signal: request.signal,
        onProgress: (progress) => {
          if (!request.signal.aborted) setJob({ kind: "rendering", progress })
        },
      })
      next = { kind: "ready", file }
    } catch {
      next = { kind: "failed" }
    }
    if (active.current !== request) return
    active.current = null
    setJob(request.signal.aborted ? undefined : next)
  }

  return (
    <div className="grid min-w-0 items-start gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,19rem)]">
      <section aria-labelledby={heading} className="grid min-w-0 gap-2">
        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
          <h2
            ref={previewHeading}
            id={heading}
            tabIndex={-1}
            className="text-base font-semibold outline-none"
          >
            {m.preview}
          </h2>
          <bdi className="text-xs text-muted-foreground tabular-nums">
            {size.width} × {size.height}
          </bdi>
        </div>
        <div
          className="grid min-w-0 place-items-center overflow-hidden rounded-xl border bg-muted/40 p-2 sm:p-3"
          hidden={scene === null}
        >
          <canvas
            ref={canvas}
            className="block h-auto rounded-md bg-muted [--preview-height:18rem] sm:[--preview-height:25rem]"
            aria-hidden="true"
            style={{
              aspectRatio: ratio,
              width: `min(100%, calc(var(--preview-height) * ${ratio}))`,
            }}
          />
        </div>
        {scene === null ? (
          <Alert variant="destructive">
            <AlertDescription>{m.previewFailed}</AlertDescription>
          </Alert>
        ) : (
          <div className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1">
            <Button
              type="button"
              variant="outline"
              className="min-h-11 max-w-full whitespace-normal"
              disabled={!scene || rendering}
              onClick={() => setPlaying(!playing)}
            >
              {playing ? (
                <Pause data-icon="inline-start" aria-hidden="true" />
              ) : (
                <Play data-icon="inline-start" aria-hidden="true" />
              )}
              {playing ? m.pause : m.play}
            </Button>
            <input
              type="range"
              min="0"
              max="359"
              step="1"
              aria-label={m.position}
              aria-valuetext={number.format(degrees) + "°"}
              value={degrees}
              disabled={!scene || rendering}
              onChange={(event) => {
                setPlaying(false)
                setPosition(event.currentTarget.valueAsNumber / 360)
              }}
              className="h-11 min-w-28 flex-1 accent-primary"
            />
          </div>
        )}
      </section>
      <div className="grid min-w-0 gap-4 rounded-xl border p-4">
        <VideoSettings
          {...{ settings, update, encodings, encoding, lang }}
          messages={m}
          disabled={rendering}
          chooseFormat={(format) => {
            setFormat(format)
            setJob(undefined)
          }}
        />
        {rendering && (
          <div className="grid gap-2">
            <div className="flex flex-wrap justify-between gap-2 text-sm">
              <p role="status">{m.rendering}</p>
              <bdi>{percent.format(job.progress)}</bdi>
            </div>
            <progress
              className="h-2 w-full accent-primary"
              aria-label={m.rendering}
              value={job.progress}
            />
          </div>
        )}
        {encoding ? (
          <Button
            type="button"
            variant={rendering || video ? "outline" : "default"}
            className="min-h-11"
            disabled={!scene}
            onClick={() => {
              if (rendering) active.current?.abort()
              else void createVideo()
            }}
          >
            {!rendering && (
              <Video data-icon="inline-start" aria-hidden="true" />
            )}
            {rendering ? m.cancel : m.export}
          </Button>
        ) : (
          <p role="status" className="text-sm text-muted-foreground">
            {encodings ? m.unsupported : m.checking}
          </p>
        )}
        {job?.kind === "failed" && (
          <Alert variant="destructive">
            <AlertDescription>{m.exportFailed}</AlertDescription>
          </Alert>
        )}
        {video && (
          <div className="grid min-w-0 gap-2 border-t pt-3 [&>a]:min-h-11">
            <p role="status" className="text-sm font-medium">
              {m.ready}
            </p>
            <p className="text-sm wrap-anywhere text-muted-foreground">
              <bdi>{video.name}</bdi>
            </p>
            <DocumentDownload
              file={video}
              filename={video.name}
              label={m.download}
              focusOnReady
            />
          </div>
        )}
      </div>
    </div>
  )
}
