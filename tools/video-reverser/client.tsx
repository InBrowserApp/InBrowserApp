import { useState, useEffect, useRef } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Button } from "@workspace/ui/components/ui/button"
import { Film, Rewind, LoaderCircle, Download } from "@workspace/ui/icons"
import { useObjectUrl } from "@workspace/ui/lib/use-object-url"
import type english from "./messages/en.json"
type Messages = typeof english
type Result = "working" | "failed" | "tooLong" | Blob
const button = "h-auto min-h-11 w-full whitespace-normal"
export default function VideoReverser({ messages: m }: { messages: Messages }) {
  const [source, setSource] = useState<{ file: File; id: number }>()
  return (
    <div
      className="grid min-w-0 gap-4 [overflow-wrap:anywhere]"
      data-suppress-language-suggestion={!!source || undefined}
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
      <p className="text-sm text-muted-foreground">{m.limits}</p>
      {source &&
        (source.file.size > 100 * 1024 * 1024 ? (
          <p role="alert" className="text-sm text-destructive">
            {m.tooLarge}
          </p>
        ) : (
          <Editor key={source.id} file={source.file} m={m} />
        ))}
    </div>
  )
}

function Editor({ file, m }: { file: File; m: Messages }) {
  const player = useRef<HTMLVideoElement>(null)
  const active = useRef<AbortController>(null)
  const [failedOutput, setFailedOutput] = useState<string>()
  const [unavailable, setUnavailable] = useState(false)
  const [sound, setSound] = useState(false)
  const [result, setResult] = useState<Result>()
  const source = useObjectUrl(file)
  const url = useObjectUrl(result instanceof Blob ? result : null)
  const output = result instanceof Blob && url
  const working = result === "working"
  useEffect(() => () => active.current?.abort(), [])
  async function run() {
    if (active.current) return
    player.current?.pause()
    const controller = new AbortController()
    active.current = controller
    setResult("working")
    try {
      const { reverseVideo } = await import("./media")
      const blob = await reverseVideo(file, sound, controller.signal)
      if (!controller.signal.aborted) setResult(blob ?? "tooLong")
    } catch {
      if (!controller.signal.aborted) setResult("failed")
    } finally {
      if (active.current === controller) active.current = null
    }
  }
  function cancel() {
    active.current?.abort()
    active.current = null
    setResult(undefined)
  }
  async function inspect(video: HTMLVideoElement) {
    const valid =
      video.videoWidth > 0 &&
      (await import("@workspace/local-media/preview")
        .then(({ hasSingleVideoTrack }) =>
          hasSingleVideoTrack(file, { requireSingleAudioTrack: true })
        )
        .catch(() => false))
    if (player.current === video && !valid) setUnavailable(true)
  }
  return (
    <ToolPanelCard>
      <ToolPanelCardContent className="grid min-w-0 items-start gap-4 lg:grid-cols-[18rem_minmax(0,1fr)]">
        <div className="grid min-w-0 gap-3">
          <label className="flex min-h-10 cursor-pointer items-center gap-2 text-sm font-medium">
            <input
              type="checkbox"
              checked={sound}
              disabled={working || result === "tooLong"}
              onChange={(e) => {
                setSound(e.target.checked)
                setResult(undefined)
              }}
              className="size-4 shrink-0 accent-primary"
            />
            {m.sound}
          </label>
          <p className="-mt-2 text-sm text-muted-foreground">{m.hint}</p>
          {output ? (
            <Button asChild className={button}>
              <a
                href={output}
                download={`${file.name.replace(/\.[^.]+$/, "") || "video"}-reversed.mp4`}
              >
                <Download />
                {m.download}
              </a>
            </Button>
          ) : (
            <Button
              className={button}
              disabled={
                working || result === "tooLong" || result instanceof Blob
              }
              onClick={() => void run()}
            >
              {working ? (
                <LoaderCircle className="motion-safe:animate-spin" />
              ) : (
                <Rewind />
              )}
              {working ? m.working : m.reverse}
            </Button>
          )}
          {working && (
            <>
              <span role="status" className="sr-only">
                {m.working}
              </span>
              <Button variant="outline" className={button} onClick={cancel}>
                {m.cancel}
              </Button>
            </>
          )}
          {(result === "failed" || result === "tooLong") && (
            <p role="alert" className="text-sm text-destructive">
              {m[result]}
            </p>
          )}
        </div>
        {output || !unavailable ? (
          <div className="grid gap-2">
            <span role="status" className="text-sm font-medium">
              {output ? m.ready : m.sourcePreview}
            </span>
            {output && output === failedOutput ? (
              <p className="text-sm text-muted-foreground">{m.previewError}</p>
            ) : (
              // oxlint-disable-next-line jsx-a11y/media-has-caption -- User-provided original and edited video previews.
              <video
                key={output || "source"}
                ref={player}
                src={output || source || undefined}
                controls
                playsInline
                preload="metadata"
                aria-label={output ? m.preview : m.sourcePreview}
                className="max-h-[25rem] w-full rounded-lg bg-black"
                onLoadedMetadata={(e) => {
                  if (!output) void inspect(e.currentTarget)
                }}
                onError={() => {
                  if (output) setFailedOutput(output)
                  else setUnavailable(true)
                }}
              />
            )}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">
            {m.sourcePreviewError}
          </p>
        )}
      </ToolPanelCardContent>
    </ToolPanelCard>
  )
}
