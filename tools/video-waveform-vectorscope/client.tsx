import { useEffect, useRef, useState } from "react"

import { Button } from "@workspace/ui/components/ui/button"
import { Film, FolderInput, Video } from "@workspace/ui/icons"

// A local media URL lets the sample seek on hosts without HTTP range support.
import sampleUrl from "./assets/scope-sample.mp4?inline"
import type English from "./messages/en.json"
import { VectorscopePlot, WaveformPlot } from "./plots"
import { useVideoScopes } from "./use-video-scopes"
import type { VideoSource } from "./use-video-scopes"

function formatPosition(seconds: number, locale: string) {
  const value = Math.max(0, Math.floor(seconds))
  const component = new Intl.NumberFormat(locale, {
    minimumIntegerDigits: 2,
    useGrouping: false,
  })
  const min = component.format(Math.floor(value / 60))
  const sec = component.format(value % 60)
  return `${min}:${sec}`
}

export default function VideoScopes({
  lang,
  messages: m,
}: {
  lang: string
  messages: Omit<typeof English, "article">
}) {
  const [ready, setReady] = useState(false)
  const [source, setSource] = useState<VideoSource | null>(null)
  const fileInput = useRef<HTMLInputElement>(null)
  const player = useRef<HTMLVideoElement>(null)
  const waveform = useRef<HTMLCanvasElement>(null)
  const vectorscope = useRef<HTMLCanvasElement>(null)
  const analysis = useVideoScopes(source, player, waveform, vectorscope)
  const percent = new Intl.NumberFormat(lang, {
    style: "percent",
    maximumFractionDigits: 1,
  })
  const position =
    analysis?.state === "frame" ? formatPosition(analysis.position, lang) : null
  const status =
    analysis?.state === "videoError" || analysis?.state === "analysisError"
      ? m[analysis.state]
      : source && !analysis
        ? m.loading
        : ""

  useEffect(() => setReady(true), [])

  useEffect(
    () => () => {
      if (source?.local) URL.revokeObjectURL(source.url)
    },
    [source]
  )

  function openFile(file: File) {
    setSource({ name: file.name, url: URL.createObjectURL(file), local: true })
  }

  function openExample() {
    const video = player.current
    if (source?.url === sampleUrl && video) {
      if (!video.error) {
        video.pause()
        video.currentTime = 0
        return
      }
      video.load()
    }
    setSource({ name: m.example, url: sampleUrl, local: false })
  }

  return (
    <div className="grid min-w-0 gap-4">
      <div
        className="min-w-0 rounded-xl border bg-card p-4"
        onDragOver={(event) => {
          if (ready && event.dataTransfer.types.includes("Files"))
            event.preventDefault()
        }}
        onDrop={(event) => {
          event.preventDefault()
          const file = event.dataTransfer.files[0]
          if (ready && file) openFile(file)
        }}
      >
        <div className="flex min-w-0 flex-wrap items-center gap-x-4 gap-y-3">
          <input
            ref={fileInput}
            hidden
            type="file"
            accept="video/*,.mp4,.webm,.mov"
            aria-label={m.chooseVideo}
            onChange={(event) => {
              const file = event.currentTarget.files?.[0]
              event.currentTarget.value = ""
              if (file) openFile(file)
            }}
          />
          <div className="flex min-w-0 flex-wrap gap-2">
            <Button
              type="button"
              disabled={!ready}
              className="h-auto min-h-10 whitespace-normal"
              onClick={() => fileInput.current?.click()}
            >
              <FolderInput data-icon="inline-start" aria-hidden="true" />
              {m.chooseVideo}
            </Button>
            <Button
              type="button"
              variant="outline"
              disabled={!ready}
              className="h-auto min-h-10 whitespace-normal"
              onClick={openExample}
            >
              <Film data-icon="inline-start" aria-hidden="true" />
              {m.example}
            </Button>
          </div>
          {source?.local ? (
            <bdi
              title={source.name}
              className="min-w-0 truncate text-sm text-muted-foreground"
            >
              {source.name}
            </bdi>
          ) : !source ? (
            <p className="min-w-0 text-sm text-muted-foreground">{m.formats}</p>
          ) : null}
        </div>
        <div role="status">
          {status && (
            <p
              className={
                analysis
                  ? "mt-3 text-sm text-destructive"
                  : "mt-3 text-sm text-muted-foreground"
              }
            >
              {status}
            </p>
          )}
        </div>
      </div>
      <div className="grid min-w-0 gap-4 sm:grid-cols-2 lg:grid-cols-[1.12fr_1fr_1fr]">
        <figure className="flex min-w-0 flex-col overflow-hidden rounded-xl border bg-card sm:col-span-2 lg:col-span-1">
          <figcaption className="flex items-center gap-2 border-b px-4 py-3 text-sm font-semibold">
            <Video className="size-4 shrink-0" aria-hidden="true" />
            {m.video}
          </figcaption>
          <div className="flex min-h-48 flex-1 items-center justify-center bg-[#111c27] text-[#d6e4ef]">
            {source ? (
              <video
                key={source.url}
                ref={player}
                src={source.url}
                aria-label={m.video}
                className="max-h-[55svh] w-full object-contain"
                controls
                muted
                playsInline
                preload="auto"
              />
            ) : (
              <p className="p-5 text-center text-sm">{m.empty}</p>
            )}
          </div>
          {analysis?.state === "frame" && (
            <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-t px-3 py-2 text-xs text-muted-foreground tabular-nums">
              <span>
                {m.position.replace("{time}", `\u2068${position}\u2069`)}
              </span>
              {analysis.range && (
                <span>
                  {m.range
                    .replace(
                      "{min}",
                      `\u2068${percent.format(analysis.range.minimum)}\u2069`
                    )
                    .replace(
                      "{max}",
                      `\u2068${percent.format(analysis.range.maximum)}\u2069`
                    )}
                </span>
              )}
            </div>
          )}
        </figure>
        <WaveformPlot
          canvas={waveform}
          title={m.waveform}
          legend={m.level}
          locale={lang}
        />
        <VectorscopePlot
          canvas={vectorscope}
          title={m.vectorscope}
          legend={m.targets}
        />
      </div>
    </div>
  )
}
