import { useEffect, useMemo, useRef, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Captions, Download, SkipBack } from "@workspace/ui/icons"
import { useObjectUrl } from "@workspace/ui/lib/use-object-url"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { captionTrack, readCaptions } from "./core/captions"
import { CaptionLayer, PlaybackControls } from "./preview"
import type { Style } from "./draw"
import type { Messages } from "./types"

type Props = {
  video?: File
  subtitles?: File
  lang: string
  messages: Messages
}

export function Workspace({ video, subtitles, lang, messages: m }: Props) {
  const url = useObjectUrl(video ?? null)
  const [info, setInfo] = useState<{
    duration: number
    player: HTMLVideoElement
  }>()
  const [cues, setCues] = useState<ReturnType<typeof readCaptions>>()
  const [videoError, setVideoError] = useState(false)
  const [subtitleError, setSubtitleError] = useState(false)
  const [style, setStyle] = useState<Style>({
    size: "medium",
    position: "bottom",
  })
  const [progress, setProgress] = useState<number>()
  const [failed, setFailed] = useState(false)
  const [result, setResult] = useState<{ blob: Blob; name: string }>()
  const operation = useRef<AbortController>(null)
  const track = useMemo(
    () => (info && cues ? captionTrack(cues, info.duration) : undefined),
    [info, cues]
  )
  const busy = progress !== undefined

  useEffect(() => {
    if (subtitles) {
      void subtitles
        .arrayBuffer()
        .then(readCaptions)
        .then(setCues)
        .catch(() => setSubtitleError(true))
    }
    return () => operation.current?.abort()
  }, [subtitles])

  useEffect(() => {
    if (info && track?.count) info.player.currentTime = track.first
  }, [info, track])

  async function load(player: HTMLVideoElement) {
    try {
      if (!player.videoWidth) throw new Error("No picture")
      const { getDuration } = await import("./media")
      const duration = await getDuration(video!, player.duration)
      setInfo({ duration, player })
    } catch {
      setVideoError(true)
    }
  }

  function cancel() {
    operation.current?.abort()
    operation.current = null
    setProgress(undefined)
  }

  async function start() {
    const controller = new AbortController()
    operation.current = controller
    setFailed(false)
    setProgress(0)
    info!.player.pause()
    try {
      const { burnCaptions } = await import("./media")
      const output = await burnCaptions(
        video!,
        track!,
        style,
        controller.signal,
        (value) => {
          if (!controller.signal.aborted) setProgress(value)
        }
      )
      if (!controller.signal.aborted) setResult(output)
    } catch {
      if (!controller.signal.aborted) setFailed(true)
    } finally {
      if (!controller.signal.aborted) {
        operation.current = null
        setProgress(undefined)
      }
    }
  }

  const error = videoError
    ? m.videoError
    : subtitleError
      ? m.subtitleError
      : track?.count === 0
        ? m.outside
        : undefined
  const reading = (video && !info) || (subtitles && !cues)
  const buttonStyle = "h-auto min-h-11 whitespace-normal sm:min-h-9"
  return (
    <>
      {error ? (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      ) : reading ? (
        <p role="status" className="text-sm">
          {m.reading}
        </p>
      ) : null}
      {url && !videoError && (
        <div className="grid min-w-0 items-start gap-4 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
          <div className="grid min-w-0 place-items-center overflow-hidden rounded-lg border bg-black">
            <div
              className="relative"
              style={
                info
                  ? {
                      width: `min(100%,calc(54dvh * ${info.player.videoWidth / info.player.videoHeight}))`,
                    }
                  : undefined
              }
            >
              {/* oxlint-disable-next-line jsx-a11y/media-has-caption -- Preview of the selected local video with the user's subtitle overlay. */}
              <video
                disablePictureInPicture
                playsInline
                src={url}
                aria-label={m.preview}
                className="block w-full"
                onLoadedMetadata={(e) => void load(e.currentTarget)}
                onError={() => setVideoError(true)}
              />
              {track && info && (
                <CaptionLayer
                  player={info.player}
                  track={track}
                  style={style}
                />
              )}
            </div>
            {info && (
              <PlaybackControls
                {...info}
                messages={m}
                onError={() => setVideoError(true)}
              />
            )}
          </div>
          {track && info && track.count > 0 && (
            <ToolPanelCard className="h-auto">
              <ToolPanelCardContent className="gap-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-sm text-muted-foreground">
                    {m.count} ·{" "}
                    {new Intl.NumberFormat(lang).format(track.count)}
                  </span>
                  <Button
                    variant="outline"
                    size="sm"
                    className={buttonStyle}
                    onClick={() => {
                      info.player.currentTime = track.first
                    }}
                  >
                    <SkipBack aria-hidden="true" />
                    {m.first}
                  </Button>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  {(["size", "position"] as const).map((key) => (
                    <label
                      key={key}
                      className="grid min-w-0 content-end gap-2 text-sm font-medium"
                    >
                      {m[key]}
                      <select
                        className="min-h-11 min-w-0 rounded-md border border-input bg-background px-2 text-sm sm:min-h-9"
                        disabled={busy}
                        value={style[key]}
                        onChange={(event) => {
                          setStyle({
                            ...style,
                            [key]: event.currentTarget.value,
                          })
                          setFailed(false)
                          setResult(undefined)
                        }}
                      >
                        {(key === "position"
                          ? (["bottom", "top"] as const)
                          : (["small", "medium", "large"] as const)
                        ).map((option) => (
                          <option value={option} key={option}>
                            {m[option]}
                          </option>
                        ))}
                      </select>
                    </label>
                  ))}
                </div>
                {busy ? (
                  <>
                    <div role="status" className="text-sm">
                      {m.exporting} {Math.round(progress * 100)}%
                    </div>
                    <progress
                      value={progress}
                      max={1}
                      aria-label={m.exporting}
                      className="h-2 w-full accent-primary"
                    />
                    <Button
                      className={buttonStyle}
                      variant="outline"
                      onClick={cancel}
                    >
                      {m.cancel}
                    </Button>
                  </>
                ) : result ? (
                  <>
                    <p role="status" className="text-sm">
                      {m.ready}
                    </p>
                    <Button
                      className={buttonStyle}
                      onClick={() => downloadBlob(result.blob, result.name)}
                    >
                      <Download aria-hidden="true" />
                      {m.download}
                    </Button>
                  </>
                ) : (
                  <Button className={buttonStyle} onClick={() => void start()}>
                    <Captions aria-hidden="true" />
                    {m.export}
                  </Button>
                )}
                {failed && (
                  <p role="alert" className="text-sm text-destructive">
                    {m.failed}
                  </p>
                )}
              </ToolPanelCardContent>
            </ToolPanelCard>
          )}
        </div>
      )}
    </>
  )
}
