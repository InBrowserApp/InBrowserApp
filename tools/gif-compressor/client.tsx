import { useEffect, useId, useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Button } from "@workspace/ui/components/ui/button"
import { Label } from "@workspace/ui/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@workspace/ui/components/ui/select"
import {
  Download,
  Film,
  LoaderCircle,
  Minimize2,
  RotateCcw,
} from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { useObjectUrl } from "@workspace/ui/lib/use-object-url"
import { hasGifHeader } from "./core/gif-header"
import type { Mode } from "./core/compression"
import type { Messages } from "./messages"
import type { Request, Result } from "./worker"

type Progress = Result | { kind: "idle" | "working" }

function stopWorker(ref: { current: Worker | null }) {
  ref.current?.terminate()
  ref.current = null
}

function fileSize(size: number, lang: string) {
  const [scale, unit] =
    size >= 1_000_000
      ? [1_000_000, "megabyte"]
      : size >= 1_000
        ? [1_000, "kilobyte"]
        : [1, "byte"]
  return new Intl.NumberFormat(lang, {
    style: "unit",
    unit,
    maximumFractionDigits: 1,
  }).format(size / scale)
}

function AnimationPreview({
  url,
  heading,
  size,
  lang,
  children,
}: {
  url: string | null
  heading: string
  size: number
  lang: string
  children?: React.ReactNode
}) {
  return (
    <ToolPanelCard>
      <ToolPanelCardContent className="gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-semibold">{heading}</h2>
          <bdi className="text-sm text-muted-foreground tabular-nums">
            {fileSize(size, lang)}
          </bdi>
        </div>
        <div className="grid min-h-40 place-items-center overflow-hidden rounded-md bg-muted/60 p-3 sm:min-h-56">
          {url && (
            <img
              src={url}
              alt={heading}
              className="max-h-72 w-auto max-w-full object-contain"
            />
          )}
        </div>
        {children}
      </ToolPanelCardContent>
    </ToolPanelCard>
  )
}

export default function GifCompressor({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const [file, setFile] = useState<File | null>(null)
  const [mode, setMode] = useState<Mode>("lossless")
  const [progress, setProgress] = useState<Progress>({ kind: "idle" })
  const [invalid, setInvalid] = useState(false)
  const [revision, setRevision] = useState(0)
  const request = useRef<File | null>(null)
  const workerRef = useRef<Worker | null>(null)
  const modeId = useId()
  const hintId = useId()

  const blob = progress.kind === "success" ? progress.blob : null
  const originalUrl = useObjectUrl(file, revision)
  const resultUrl = useObjectUrl(blob, revision)
  const hints = {
    lossless: m.losslessHelp,
    balanced: m.balancedHelp,
    smaller: m.smallerHelp,
  }

  useEffect(
    () => () => {
      request.current = null
      stopWorker(workerRef)
    },
    []
  )

  async function choose(next: File) {
    request.current = next
    const header = await next
      .slice(0, 6)
      .arrayBuffer()
      .catch(() => new ArrayBuffer(0))
    if (request.current !== next) return
    const isGif = hasGifHeader(new Uint8Array(header))
    setInvalid(!isGif)
    if (!isGif) return
    stopWorker(workerRef)
    setFile(next)
    setProgress({ kind: "idle" })
  }

  function compress() {
    if (!file) return
    setProgress({ kind: "working" })
    try {
      const worker = new Worker(new URL("./worker.ts", import.meta.url), {
        type: "module",
      })
      workerRef.current = worker
      const finish = (next: Result) => {
        if (workerRef.current !== worker) return
        stopWorker(workerRef)
        if (next.kind === "success") setRevision((value) => value + 1)
        setProgress(next)
      }
      worker.onmessage = ({ data }: MessageEvent<Result>) => finish(data)
      worker.onerror = () => finish({ kind: "failed" })
      worker.postMessage({ file, mode } satisfies Request)
    } catch {
      stopWorker(workerRef)
      setProgress({ kind: "failed" })
    }
  }

  const working = progress.kind === "working"

  return (
    <div className="grid gap-4">
      <FileDropPicker
        name={file?.name ?? ""}
        accept="image/gif,.gif"
        formats="GIF"
        icon={Film}
        onFile={(next) => void choose(next)}
        labels={m}
      />
      {invalid && (
        <p role="alert" className="text-sm text-destructive">
          {m.invalid}
        </p>
      )}
      {file && (
        <>
          <ToolPanelCard>
            <ToolPanelCardContent className="gap-3">
              <div className="grid items-end gap-3 sm:grid-cols-[minmax(0,1fr)_auto]">
                <div className="grid gap-2">
                  <Label htmlFor={modeId}>{m.method}</Label>
                  <Select
                    value={mode}
                    onValueChange={(next) => {
                      setMode(next as Mode)
                      setProgress({ kind: "idle" })
                    }}
                    disabled={working}
                  >
                    <SelectTrigger
                      id={modeId}
                      aria-describedby={hintId}
                      className="min-h-11 w-full sm:min-h-9"
                    >
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="lossless">{m.lossless}</SelectItem>
                      <SelectItem value="balanced">{m.balanced}</SelectItem>
                      <SelectItem value="smaller">{m.smaller}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex flex-wrap gap-2">
                  {working && (
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => {
                        stopWorker(workerRef)
                        setProgress({ kind: "idle" })
                      }}
                      className="min-h-11 flex-1 sm:min-h-9"
                    >
                      {m.cancel}
                    </Button>
                  )}
                  <Button
                    type="button"
                    onClick={compress}
                    disabled={working}
                    className="h-auto min-h-11 flex-1 whitespace-normal sm:min-h-9"
                  >
                    {working ? (
                      <LoaderCircle
                        className="motion-safe:animate-spin"
                        aria-hidden="true"
                      />
                    ) : (
                      <Minimize2 aria-hidden="true" />
                    )}
                    {working ? m.working : m.compress}
                  </Button>
                </div>
              </div>
              <p id={hintId} className="text-sm text-muted-foreground">
                {hints[mode]}
              </p>
              {progress.kind === "same" && (
                <p role="status" className="text-sm">
                  {m.noReduction}
                </p>
              )}
              {progress.kind === "failed" && (
                <p role="alert" className="text-sm text-destructive">
                  {m.error}
                </p>
              )}
            </ToolPanelCardContent>
          </ToolPanelCard>
          {blob && (
            <Button
              type="button"
              variant="outline"
              onClick={() => setRevision((value) => value + 1)}
              className="h-auto min-h-11 max-w-full justify-self-start whitespace-normal sm:min-h-9"
            >
              <RotateCcw aria-hidden="true" /> {m.replay}
            </Button>
          )}
          <div className={blob ? "grid items-start gap-4 md:grid-cols-2" : ""}>
            <AnimationPreview
              url={originalUrl}
              heading={m.original}
              size={file.size}
              lang={lang}
            />
            {blob && (
              <AnimationPreview
                url={resultUrl}
                heading={m.result}
                size={blob.size}
                lang={lang}
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p role="status" className="text-sm">
                    {m.savings.replace(
                      "{percent}",
                      new Intl.NumberFormat(lang, {
                        style: "percent",
                        maximumFractionDigits: 1,
                      }).format(1 - blob.size / file.size)
                    )}
                  </p>
                  <Button
                    type="button"
                    className="h-auto min-h-11 whitespace-normal sm:min-h-9"
                    onClick={() =>
                      downloadBlob(
                        blob,
                        `${file.name.replace(/\.gif$/i, "")}-compressed.gif`
                      )
                    }
                  >
                    <Download aria-hidden="true" /> {m.download}
                  </Button>
                </div>
              </AnimationPreview>
            )}
          </div>
        </>
      )}
    </div>
  )
}
