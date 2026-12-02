import { useEffect, useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import { Download, Film, Gauge, LoaderCircle } from "@workspace/ui/icons"
import { useObjectUrl } from "@workspace/ui/lib/use-object-url"
import { speeds } from "./speeds"
import type { Speed } from "./speeds"
import type englishMessages from "./messages/en.json"

type Messages = typeof englishMessages
type Result = { status: "working" | "error" } | { status: "ready"; blob: Blob }

export default function VideoSpeedChanger({
  language,
  messages: m,
}: {
  language: string
  messages: Messages
}) {
  const [source, setSource] = useState<{ file: File; id: number }>()
  return (
    <div
      className="grid min-w-0 gap-4"
      data-suppress-language-suggestion={Boolean(source) || undefined}
    >
      <FileDropPicker
        name={source?.file.name ?? ""}
        compactName
        accept=".mp4,.m4v,.mov,.webm,.mkv,video/*"
        formats="MP4, MOV, WebM, MKV"
        icon={Film}
        labels={m}
        onFile={(file) =>
          setSource((current) => ({ file, id: (current?.id ?? 0) + 1 }))
        }
      />
      {source && (
        <Editor
          key={source.id}
          file={source.file}
          language={language}
          messages={m}
        />
      )}
    </div>
  )
}

function Editor({
  file,
  language,
  messages: m,
}: {
  file: File
  language: string
  messages: Messages
}) {
  const sourceURL = useObjectUrl(file)
  const sourcePlayer = useRef<HTMLVideoElement>(null)
  const sourceTime = useRef(0)
  const active = useRef<AbortController>(null)
  const [speed, setSpeed] = useState<Speed>(1)
  const [duration, setDuration] = useState<number>()
  const [sourceUnavailable, setSourceUnavailable] = useState(false)
  const [result, setResult] = useState<Result>()
  const outputURL = useObjectUrl(
    result?.status === "ready" ? result.blob : null
  )
  const output = result?.status === "ready" ? outputURL : null
  const working = result?.status === "working"
  const numbers = new Intl.NumberFormat(language, { maximumFractionDigits: 2 })
  const seconds = new Intl.NumberFormat(language, {
    style: "unit",
    unit: "second",
    unitDisplay: "short",
    maximumFractionDigits: 2,
  })
  useEffect(() => () => active.current?.abort(), [])

  function chooseSpeed(next: Speed) {
    if (next === speed) return
    const player = sourcePlayer.current
    if (player) player.playbackRate = next
    setSpeed(next)
    setResult(undefined)
  }

  async function loadMetadata(player: HTMLVideoElement) {
    player.playbackRate = speed
    player.preservesPitch = true
    // Native players may choose a different stream when the default cannot play.
    const single =
      player.videoWidth > 0 &&
      (await import("@workspace/local-media/preview")
        .then(({ hasSingleVideoTrack }) =>
          hasSingleVideoTrack(file, { requireSingleAudioTrack: true })
        )
        .catch(() => false))
    if (sourcePlayer.current !== player) return
    if (!single) {
      setSourceUnavailable(true)
      return
    }
    if (Number.isFinite(player.duration) && player.duration > 0) {
      setDuration(player.duration)
      if (sourceTime.current > 0 && sourceTime.current < player.duration)
        player.currentTime = sourceTime.current
    }
  }

  async function run() {
    if (speed === 1 || active.current) return
    sourcePlayer.current?.pause()
    const controller = new AbortController()
    active.current = controller
    setResult({ status: "working" })
    try {
      const { changeSpeed } = await import("./media")
      const blob = await changeSpeed(file, speed, controller.signal)
      if (!controller.signal.aborted) {
        sourceTime.current = sourcePlayer.current?.currentTime ?? 0
        setResult({ status: "ready", blob })
      }
    } catch {
      if (!controller.signal.aborted) setResult({ status: "error" })
    } finally {
      if (active.current === controller) active.current = null
    }
  }

  function cancel() {
    active.current?.abort()
    active.current = null
    setResult(undefined)
  }

  return (
    <ToolPanelCard>
      <ToolPanelCardContent className="grid min-w-0 items-start gap-4 lg:grid-cols-[18rem_minmax(0,1fr)]">
        <div className="grid min-w-0 content-start gap-4">
          <fieldset className="grid min-w-0 gap-2" disabled={working}>
            <legend className="mb-2 text-sm font-medium">{m.speed}</legend>
            <div className="grid grid-cols-4 gap-2">
              {speeds.map((rate) => (
                <Button
                  key={rate}
                  type="button"
                  variant={rate === speed ? "secondary" : "outline"}
                  aria-pressed={rate === speed}
                  aria-label={rate === 1 ? m.original : undefined}
                  title={rate === 1 ? m.original : undefined}
                  className="min-h-11 min-w-0 px-1.5 tabular-nums"
                  onClick={() => chooseSpeed(rate)}
                >
                  <bdi>{numbers.format(rate)}×</bdi>
                </Button>
              ))}
            </div>
          </fieldset>
          {duration !== undefined && (
            <p className="flex flex-wrap items-baseline justify-between gap-x-3 text-sm text-muted-foreground">
              <span>{m.estimated}</span>
              <bdi className="font-medium text-foreground tabular-nums">
                {seconds.format(duration / speed)}
              </bdi>
            </p>
          )}
          {speed !== 1 &&
            (output ? (
              <Button asChild className="min-h-11 w-full whitespace-normal">
                <a
                  href={output}
                  download={`${file.name.replace(/\.[^.]+$/, "") || "video"}-${speed}x.mp4`}
                >
                  <Download data-icon="inline-start" aria-hidden="true" />
                  {m.download}
                </a>
              </Button>
            ) : (
              <Button
                type="button"
                className="min-h-11 w-full whitespace-normal"
                disabled={working || result?.status === "ready"}
                onClick={() => void run()}
              >
                {working ? (
                  <LoaderCircle
                    className="motion-safe:animate-spin"
                    data-icon="inline-start"
                    aria-hidden="true"
                  />
                ) : (
                  <Gauge data-icon="inline-start" aria-hidden="true" />
                )}
                {working ? m.working : m.export}
              </Button>
            ))}
          {working && (
            <>
              <span role="status" className="sr-only">
                {m.working}
              </span>
              <Button
                type="button"
                variant="outline"
                className="min-h-11 w-full"
                onClick={cancel}
              >
                {m.cancel}
              </Button>
            </>
          )}
          {result?.status === "error" && (
            <Alert variant="destructive" className="text-start">
              <AlertDescription>{m.failed}</AlertDescription>
            </Alert>
          )}
        </div>
        {output ? (
          <div className="grid min-w-0 gap-2">
            <span role="status" className="text-sm font-medium">
              {m.ready}
            </span>
            {/* oxlint-disable-next-line jsx-a11y/media-has-caption -- The element previews the user's edited video. */}
            <video
              src={output}
              controls
              playsInline
              preload="metadata"
              aria-label={m.preview}
              className="max-h-[25rem] w-full rounded-lg bg-black"
            />
          </div>
        ) : sourceUnavailable ? (
          <p className="rounded-lg border px-3 py-2 text-sm text-muted-foreground">
            {m.sourcePreviewError}
          </p>
        ) : (
          /* oxlint-disable-next-line jsx-a11y/media-has-caption -- The element previews the user's own video. */
          <video
            ref={sourcePlayer}
            src={sourceURL ?? undefined}
            controls
            playsInline
            preload="metadata"
            aria-label={m.sourcePreview}
            className="max-h-[25rem] w-full rounded-lg bg-black"
            onLoadedMetadata={(event) => void loadMetadata(event.currentTarget)}
            onError={() => setSourceUnavailable(true)}
          />
        )}
      </ToolPanelCardContent>
    </ToolPanelCard>
  )
}
