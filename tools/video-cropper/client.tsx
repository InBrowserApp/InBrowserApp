import { useEffect, useId, useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Label } from "@workspace/ui/components/ui/label"
import { Film } from "@workspace/ui/icons"
import { useObjectUrl } from "@workspace/ui/lib/use-object-url"
import {
  centeredCrop,
  cropAspect,
  cropPixels,
  evenSize,
  rotateCrop,
  rotatedSize,
} from "./geometry"
import { CropPreview } from "./preview"
import { CropSettings } from "./settings"
import { Output } from "./output"
import type { Crop, Rotation } from "./geometry"
import type { Frame } from "./preview"
import type englishMessages from "./messages/en.json"

type Messages = typeof englishMessages
type Selection = { file: File; id: number }
type Edits = { rotation: Rotation; ratio: string; crop: Crop }
type Export = { status: "working" | "error" } | { status: "ready"; blob: Blob }

export default function VideoCropper({
  language,
  messages: m,
}: {
  language: string
  messages: Messages
}) {
  const [selection, setSelection] = useState<Selection>()
  return (
    <div
      className="grid min-w-0 gap-4"
      data-suppress-language-suggestion={Boolean(selection) || undefined}
    >
      <FileDropPicker
        name={selection?.file.name ?? ""}
        compactName
        accept=".mp4,.m4v,.mov,.webm,video/*"
        formats="MP4, MOV, WebM"
        icon={Film}
        labels={m}
        onFile={(file) =>
          setSelection((current) => ({ file, id: (current?.id ?? 0) + 1 }))
        }
      />
      {selection && (
        <Editor
          key={selection.id}
          file={selection.file}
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
  const [edits, setEdits] = useState<Edits>()
  const [time, setTime] = useState(0)
  const [result, setResult] = useState<Export>()
  const resultURL = useObjectUrl(
    result?.status === "ready" ? result.blob : null
  )
  const download =
    result?.status === "ready" && resultURL
      ? {
          url: resultURL,
          name: `${file.name.replace(/\.[^.]+$/, "") || "video"}-cropped.mp4`,
        }
      : undefined
  const id = useId()
  const seconds = new Intl.NumberFormat(language, { maximumFractionDigits: 1 })
  const busy = result?.status === "working"
  useEffect(() => () => active.current?.abort(), [])

  function showFrame(next: Frame) {
    setFrame(next)
    setEdits({ rotation: 0, ratio: "free", crop: centeredCrop(next.size) })
  }

  async function loadFrame(video?: HTMLVideoElement) {
    if (frame || active.current) return
    const controller = new AbortController()
    active.current = controller
    try {
      const { hasSingleVideoTrack, readFallbackFrame } = await import("./media")
      // A browser can choose a different stream when it cannot decode the default one.
      if (
        video?.videoWidth &&
        video.videoHeight &&
        (await hasSingleVideoTrack(file))
      ) {
        controller.signal.throwIfAborted()
        showFrame({
          picture: video,
          size: evenSize({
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
      const { size, blob } = await readFallbackFrame(file, controller.signal)
      const url = URL.createObjectURL(blob)
      try {
        const picture = new Image()
        picture.src = url
        await picture.decode()
        if (!controller.signal.aborted) showFrame({ picture, size })
      } finally {
        URL.revokeObjectURL(url)
      }
    } catch {
      if (!controller.signal.aborted) setFrame("error")
    } finally {
      if (active.current === controller) active.current = null
    }
  }

  function update(next: Edits) {
    setEdits(next)
    setResult(undefined)
  }

  function fit(rotation: Rotation, ratio: string) {
    if (!frame || frame === "error") return
    const size = rotatedSize(frame.size, rotation)
    update({
      rotation,
      ratio,
      crop: centeredCrop(size, cropAspect(ratio, size)),
    })
  }

  async function run() {
    if (!frame || frame === "error" || !edits || active.current) return
    const controller = new AbortController()
    active.current = controller
    setResult({ status: "working" })
    try {
      const { exportCrop } = await import("./media")
      const blob = await exportCrop(
        file,
        frame.size,
        edits.rotation,
        edits.crop,
        controller.signal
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

  const size =
    frame && frame !== "error" && edits
      ? rotatedSize(frame.size, edits.rotation)
      : undefined
  const pixels = size && edits ? cropPixels(edits.crop, size) : undefined

  return (
    <>
      {/* oxlint-disable-next-line jsx-a11y/media-has-caption -- The video only supplies still frames to the crop canvas. */}
      <video
        ref={sourceVideo}
        src={sourceURL ?? undefined}
        className="sr-only"
        aria-hidden="true"
        muted
        playsInline
        preload="auto"
        onLoadedData={(event) => void loadFrame(event.currentTarget)}
        onError={() => void loadFrame()}
        onSeeked={(event) => setTime(event.currentTarget.currentTime)}
      />
      <ToolPanelCard>
        <ToolPanelCardContent className="gap-4">
          {!frame && (
            <p role="status" className="text-sm text-muted-foreground">
              {m.loading}
            </p>
          )}
          {frame === "error" && <ErrorMessage>{m.sourceError}</ErrorMessage>}
          {frame && frame !== "error" && edits && size && pixels && (
            <div className="grid min-w-0 items-start gap-4 lg:grid-cols-[minmax(0,1fr)_16rem]">
              <div className="grid min-w-0 gap-3">
                <CropPreview
                  frame={frame}
                  time={time}
                  rotation={edits.rotation}
                  crop={edits.crop}
                  aspect={cropAspect(edits.ratio, size)}
                  disabled={busy}
                  onCrop={(crop) => update({ ...edits, crop })}
                  messages={m}
                />
                {frame.duration !== undefined && (
                  <div className="grid gap-1">
                    <div className="flex flex-wrap items-center justify-between gap-x-3">
                      <Label htmlFor={`${id}-time`}>{m.frame}</Label>
                      <span className="text-xs text-muted-foreground tabular-nums">
                        <bdi>
                          {seconds.format(time)} /{" "}
                          {seconds.format(frame.duration)} s
                        </bdi>
                      </span>
                    </div>
                    <input
                      id={`${id}-time`}
                      dir="ltr"
                      type="range"
                      min={0}
                      max={frame.duration}
                      step="any"
                      defaultValue={0}
                      disabled={busy}
                      className="min-h-8 w-full accent-primary"
                      onChange={(event) => {
                        if (sourceVideo.current)
                          sourceVideo.current.currentTime =
                            event.currentTarget.valueAsNumber
                      }}
                    />
                  </div>
                )}
              </div>
              <CropSettings
                language={language}
                ratio={edits.ratio}
                pixels={pixels}
                status={result?.status}
                download={download}
                onRatio={(ratio) => fit(edits.rotation, ratio)}
                onRotate={(degrees) => {
                  const rotation = ((edits.rotation + degrees) %
                    360) as Rotation
                  if (edits.ratio === "free" || edits.ratio === "original") {
                    update({
                      ...edits,
                      rotation,
                      crop: rotateCrop(edits.crop, degrees),
                    })
                  } else {
                    fit(rotation, edits.ratio)
                  }
                }}
                onReset={() => fit(0, "free")}
                onExport={() => void run()}
                onCancel={cancel}
                messages={m}
              />
            </div>
          )}
        </ToolPanelCardContent>
      </ToolPanelCard>
      {download && <Output url={download.url} messages={m} />}
    </>
  )
}

function ErrorMessage({ children }: { children: string }) {
  return (
    <Alert variant="destructive" className="text-start">
      <AlertDescription>{children}</AlertDescription>
    </Alert>
  )
}
