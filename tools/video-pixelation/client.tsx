import { useEffect, useRef, useState } from "react"
import { evenFrameSize } from "@workspace/local-media/frame"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Film } from "@workspace/ui/icons"
import { useObjectUrl } from "@workspace/ui/lib/use-object-url"
import { MosaicControls } from "./controls"
import { initialBox } from "./geometry"
import { MosaicPreview } from "./preview"
import { boxAtTime, editMosaic, putKeyframe, type Mosaic } from "./motion"
import { Timeline } from "./timeline"
import { usePreviewTime } from "./use-preview-time"
import type { Box } from "./geometry"
import type { Frame } from "./preview"
import type englishMessages from "./messages/en.json"

type Messages = typeof englishMessages
type Result = { status: "working" | "error" } | { status: "ready"; blob: Blob }

export default function VideoPixelation({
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
  const sourceVideo = useRef<HTMLVideoElement>(null)
  const active = useRef<AbortController>(null)
  const [frame, setFrame] = useState<Frame | "error">()
  const { time, requestedTime, seeking, seek, seeked, watchFrame } =
    usePreviewTime(sourceVideo)
  const [{ box, keyframes }, setMosaic] = useState<Mosaic>({
    box: initialBox,
    keyframes: [],
  })
  const [blockSize, setBlockSize] = useState(32)
  const [result, setResult] = useState<Result>()
  const resultURL = useObjectUrl(
    result?.status === "ready" ? result.blob : null
  )
  const download =
    result?.status === "ready" && resultURL
      ? {
          url: resultURL,
          name: `${file.name.replace(/\.[^.]+$/, "") || "video"}-pixelated.mp4`,
        }
      : undefined
  const displayBox = boxAtTime(box, keyframes, time)
  const moving = keyframes.length > 0
  const working = result?.status === "working"
  useEffect(() => () => active.current?.abort(), [])

  async function loadFrame(video?: HTMLVideoElement) {
    if (frame || active.current) return
    const controller = new AbortController()
    active.current = controller
    try {
      if (video?.videoWidth && video.videoHeight) {
        const { hasSingleVideoTrack } =
          await import("@workspace/local-media/preview")
        if (await hasSingleVideoTrack(file)) {
          controller.signal.throwIfAborted()
          setFrame({
            picture: video,
            size: evenFrameSize({
              width: video.videoWidth,
              height: video.videoHeight,
            }),
            duration:
              Number.isFinite(video.duration) && video.duration > 0
                ? video.duration
                : undefined,
          })
          return
        }
      }
      const { readFrame } = await import("./media")
      const { blob, size } = await readFrame(file, controller.signal)
      const url = URL.createObjectURL(blob)
      try {
        const picture = new Image()
        picture.src = url
        await picture.decode()
        if (!controller.signal.aborted) setFrame({ size, picture })
      } finally {
        URL.revokeObjectURL(url)
      }
    } catch {
      if (!controller.signal.aborted) setFrame("error")
    } finally {
      if (active.current === controller) active.current = null
    }
  }

  function changeBox(next: Box) {
    if (
      next.x === displayBox.x &&
      next.y === displayBox.y &&
      next.width === displayBox.width &&
      next.height === displayBox.height
    )
      return
    setMosaic((current) => editMosaic(current, next, time))
    setResult(undefined)
  }

  function addKeyframe() {
    setMosaic((current) => ({
      ...current,
      keyframes: putKeyframe(current.keyframes, time, displayBox),
    }))
    setResult(undefined)
  }

  function removeKeyframe() {
    setMosaic((current) => ({
      box: current.keyframes.length === 1 ? displayBox : current.box,
      keyframes: current.keyframes.filter((frame) => frame.time !== time),
    }))
    setResult(undefined)
  }

  function changeBlockSize(next: number) {
    setBlockSize(next)
    setResult(undefined)
  }

  async function run() {
    if (!frame || frame === "error" || active.current) return
    const controller = new AbortController()
    active.current = controller
    setResult({ status: "working" })
    try {
      const { pixelateVideo } = await import("./media")
      const blob = await pixelateVideo(
        file,
        frame.size,
        box,
        blockSize,
        controller.signal,
        keyframes
      )
      if (!controller.signal.aborted) setResult({ status: "ready", blob })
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
    <>
      {/* oxlint-disable-next-line jsx-a11y/media-has-caption -- This element supplies frames to the preview. */}
      <video
        ref={sourceVideo}
        src={sourceURL ?? undefined}
        className="sr-only"
        aria-hidden="true"
        muted
        playsInline
        preload="auto"
        onLoadedMetadata={(event) => watchFrame(event.currentTarget)}
        onLoadedData={(event) => void loadFrame(event.currentTarget)}
        onError={() => void loadFrame()}
        onSeeked={(event) => seeked(event.currentTarget)}
      />
      <ToolPanelCard>
        <ToolPanelCardContent className="gap-4">
          {!frame && (
            <p role="status" className="text-sm text-muted-foreground">
              {m.loading}
            </p>
          )}
          {frame === "error" && (
            <Alert variant="destructive" className="text-start">
              <AlertDescription>{m.sourceError}</AlertDescription>
            </Alert>
          )}
          {frame && frame !== "error" && (
            <div className="grid min-w-0 items-start gap-4 lg:grid-cols-[minmax(0,1fr)_16rem]">
              <div className="grid min-w-0 gap-3">
                <MosaicPreview
                  frame={frame}
                  time={time}
                  box={displayBox}
                  moving={moving}
                  blockSize={blockSize}
                  disabled={working || seeking}
                  onBox={changeBox}
                  messages={m}
                />
                {frame.duration !== undefined && (
                  <Timeline
                    duration={frame.duration}
                    time={time}
                    requestedTime={requestedTime}
                    language={language}
                    working={working}
                    seeking={seeking}
                    canTrack={
                      typeof sourceVideo.current?.requestVideoFrameCallback ===
                      "function"
                    }
                    frames={keyframes}
                    messages={m}
                    onSeek={seek}
                    onAdd={addKeyframe}
                    onRemove={removeKeyframe}
                  />
                )}
              </div>
              <MosaicControls
                blockSize={blockSize}
                language={language}
                state={result?.status}
                moving={moving}
                download={download}
                onSize={changeBlockSize}
                onRun={() => void run()}
                onCancel={cancel}
                messages={m}
              />
            </div>
          )}
        </ToolPanelCardContent>
      </ToolPanelCard>
      {download && (
        <ToolPanelCard>
          <ToolPanelCardContent className="gap-4">
            <span role="status" className="text-sm font-medium">
              {m.ready}
            </span>
            {/* oxlint-disable-next-line jsx-a11y/media-has-caption -- The element previews the user's edited video. */}
            <video
              src={download.url}
              controls
              playsInline
              preload="metadata"
              aria-label={m.preview}
              className="max-h-[28rem] w-full rounded-lg bg-black"
            />
          </ToolPanelCardContent>
        </ToolPanelCard>
      )}
    </>
  )
}
