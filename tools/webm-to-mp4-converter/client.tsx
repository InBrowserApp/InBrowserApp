import { useState, useEffect, useRef } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Button } from "@workspace/ui/components/ui/button"
import {
  Film,
  ArrowLeftRight,
  LoaderCircle,
  Download,
} from "@workspace/ui/icons"
import { useObjectUrl } from "@workspace/ui/lib/use-object-url"
import { fitDownloadName } from "@workspace/ui/lib/fit-download-name"
import { fileSizeFormatter } from "@workspace/ui/lib/format-file-size"
import type english from "./messages/en.json"
type Messages = typeof english
type Result = "working" | "failed" | Blob
const button = "h-auto min-h-11 w-full whitespace-normal"
export default function WebmToMp4({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const [source, setSource] = useState<{ file: File; id: number }>()
  return (
    <div
      className="grid min-w-0 gap-4 [overflow-wrap:anywhere]"
      data-suppress-language-suggestion={!!source || undefined}
    >
      <FileDropPicker
        name={source?.file.name ?? ""}
        compactName
        accept=".webm,video/webm"
        formats="WebM"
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
          <Editor key={source.id} file={source.file} m={m} lang={lang} />
        ))}
    </div>
  )
}

function Editor({ file, m, lang }: { file: File; m: Messages; lang: string }) {
  const size = fileSizeFormatter(lang)
  const player = useRef<HTMLVideoElement>(null)
  const active = useRef<AbortController>(null)
  const [previewFailure, setPreviewFailure] = useState<"source" | "output">()
  const action = useRef<HTMLButtonElement>(null)
  const download = useRef<HTMLAnchorElement>(null)
  const focusDownload = useRef(false)
  const [result, setResult] = useState<Result>()
  const source = useObjectUrl(file)
  const url = useObjectUrl(result instanceof Blob ? result : null)
  const output = result instanceof Blob && url
  const working = result === "working"
  useEffect(() => () => active.current?.abort(), [])
  useEffect(() => {
    if (
      output &&
      focusDownload.current &&
      document.activeElement === document.body
    )
      download.current?.focus()
  }, [output])
  async function run() {
    if (active.current) return
    player.current?.pause()
    const controller = new AbortController()
    active.current = controller
    setResult("working")
    try {
      const { convertVideo } = await import("./media")
      const blob = await convertVideo(file, controller.signal)
      if (!controller.signal.aborted) {
        focusDownload.current = document.activeElement === action.current
        setResult(blob)
      }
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
    if (player.current === video && !valid) setPreviewFailure("source")
  }
  return (
    <ToolPanelCard>
      <ToolPanelCardContent className="grid min-w-0 items-start gap-4 lg:grid-cols-[18rem_minmax(0,1fr)]">
        <div className="grid min-w-0 gap-3">
          <dl className="grid gap-2 text-sm tabular-nums">
            <div className="flex justify-between gap-2">
              <dt className="text-muted-foreground">WebM</dt>
              <dd dir="ltr">{size(file.size)}</dd>
            </div>
            {result instanceof Blob && (
              <div className="flex justify-between gap-2">
                <dt className="text-muted-foreground">MP4</dt>
                <dd dir="ltr">{size(result.size)}</dd>
              </div>
            )}
          </dl>
          {working && (
            <span role="status" className="flex items-center gap-2 text-sm">
              <LoaderCircle className="size-4 shrink-0 motion-safe:animate-spin" />
              {m.working}
            </span>
          )}
          {output ? (
            <Button asChild className={button}>
              <a
                ref={download}
                href={output}
                download={fitDownloadName(
                  (file.name.replace(/\.[^.]+$/, "") || "video") + ".mp4"
                )}
              >
                <Download />
                {m.download}
              </a>
            </Button>
          ) : (
            <Button
              ref={action}
              className={button}
              variant={working ? "outline" : "default"}
              disabled={result instanceof Blob}
              onClick={working ? cancel : () => void run()}
            >
              {!working && <ArrowLeftRight />}
              {working ? m.cancel : m.convert}
            </Button>
          )}
          {result === "failed" && (
            <p role="alert" className="text-sm text-destructive">
              {m[result]}
            </p>
          )}
        </div>
        {output || previewFailure !== "source" ? (
          <div className="grid gap-2">
            <span role="status" className="text-sm font-medium">
              {output ? m.ready : m.sourcePreview}
            </span>
            {output && previewFailure === "output" ? (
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
                  setPreviewFailure(output ? "output" : "source")
                }}
              />
            )}
          </div>
        ) : (
          result !== "failed" && (
            <p className="text-sm text-muted-foreground">
              {m.sourcePreviewError}
            </p>
          )
        )}
      </ToolPanelCardContent>
    </ToolPanelCard>
  )
}
