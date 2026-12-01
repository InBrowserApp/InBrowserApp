import { useCallback, useEffect, useId, useRef, useState } from "react"
import { loadImageSource } from "@workspace/raster-image/browser-canvas"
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
  FilePenLine,
  ImageIcon,
  LoaderCircle,
} from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import {
  sampleSize,
  type TraceOptions,
  type TraceRequest,
  type TraceResponse,
} from "./core/trace"
import type { Messages } from "./messages"
import { Comparison } from "./preview"

const ACCEPT = "image/png,image/jpeg,image/webp,.png,.jpg,.jpeg,.webp"

type Status =
  | { kind: "idle" | "tracing" | "loadError" | "traceError" | "emptyTrace" }
  | { kind: "complete"; output: Blob }
type TraceJob = { worker?: Worker }

async function readPixels(file: File, isCurrent: () => boolean) {
  const source = await loadImageSource(file)
  try {
    if (!isCurrent()) return null
    const original = { width: source.width, height: source.height }
    const { width, height } = sampleSize(original)
    const canvas = document.createElement("canvas")
    canvas.width = width
    canvas.height = height
    const context = canvas.getContext("2d", { willReadFrequently: true })
    if (!context) throw new Error("Canvas unavailable")
    context.imageSmoothingQuality = "high"
    context.drawImage(source.image, 0, 0, width, height)
    return { pixels: context.getImageData(0, 0, width, height), original }
  } finally {
    source.cleanup?.()
  }
}

export default function ImageVectorizer({
  messages: m,
}: {
  messages: Messages
}) {
  const [file, setFile] = useState<File | null>(null)
  const [mode, setMode] = useState<TraceOptions["mode"]>("color")
  const [detail, setDetail] = useState(3)
  const [threshold, setThreshold] = useState(128)
  const [status, setStatus] = useState<Status>({ kind: "idle" })
  const [mobilePreview, setMobilePreview] = useState<"original" | "result">(
    "original"
  )
  const currentJob = useRef<TraceJob | null>(null)
  const modeId = useId()
  const rangeId = useId()
  const output = status.kind === "complete" ? status.output : null
  const busy = status.kind === "tracing"
  const range =
    mode === "color"
      ? { label: m.detail, min: 1, max: 5, value: detail, setValue: setDetail }
      : {
          label: m.threshold,
          min: 0,
          max: 255,
          value: threshold,
          setValue: setThreshold,
        }
  const error =
    status.kind === "loadError" ||
    status.kind === "traceError" ||
    status.kind === "emptyTrace"
      ? m[status.kind]
      : undefined

  const closeJob = useCallback(() => {
    currentJob.current?.worker?.terminate()
    currentJob.current = null
  }, [])
  useEffect(() => closeJob, [closeJob])

  function stop() {
    closeJob()
    setStatus({ kind: "idle" })
  }

  function settle(job: TraceJob, next: Status) {
    if (currentJob.current !== job) return
    closeJob()
    setStatus(next)
    if (next.kind === "complete") setMobilePreview("result")
  }

  async function trace(file: File) {
    const job: TraceJob = {}
    currentJob.current = job
    setStatus({ kind: "tracing" })
    const options: TraceOptions =
      mode === "color" ? { mode, detail } : { mode, threshold }
    const input = await readPixels(
      file,
      () => currentJob.current === job
    ).catch(() => null)
    if (currentJob.current !== job) return
    if (!input) {
      settle(job, { kind: "loadError" })
      return
    }
    try {
      const worker = new Worker(new URL("./worker.ts", import.meta.url), {
        type: "module",
      })
      job.worker = worker
      worker.onmessage = ({ data }: MessageEvent<TraceResponse>) => {
        if ("failed" in data) settle(job, { kind: "traceError" })
        else if (data.svg)
          settle(job, {
            kind: "complete",
            output: new Blob([data.svg], { type: "image/svg+xml" }),
          })
        else settle(job, { kind: "emptyTrace" })
      }
      worker.onerror = () => settle(job, { kind: "traceError" })
      worker.postMessage({ ...input, options } satisfies TraceRequest, [
        input.pixels.data.buffer,
      ])
    } catch {
      settle(job, { kind: "traceError" })
    }
  }

  function download(file: File, svg: Blob) {
    const name = file.name.replace(/\.[^.]+$/, "") || "image"
    downloadBlob(svg, `${name}.svg`)
  }

  return (
    <div className="grid gap-4">
      <FileDropPicker
        name={file?.name ?? ""}
        accept={ACCEPT}
        formats="PNG · JPG · WebP"
        labels={m}
        icon={ImageIcon}
        onFile={(file) => {
          stop()
          setMobilePreview("original")
          setFile(file)
        }}
      />
      {file && (
        <ToolPanelCard>
          <ToolPanelCardContent className="gap-4">
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[minmax(0,14rem)_minmax(0,18rem)_1fr] lg:items-end">
              <div className="grid min-w-0 gap-2">
                <Label htmlFor={modeId}>{m.traceMode}</Label>
                <Select
                  value={mode}
                  disabled={busy}
                  onValueChange={(value) => {
                    setMode(value as TraceOptions["mode"])
                    setStatus({ kind: "idle" })
                  }}
                >
                  <SelectTrigger
                    id={modeId}
                    className="min-h-11 w-full sm:min-h-9"
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="color">{m.color}</SelectItem>
                    <SelectItem value="monochrome">{m.monochrome}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid min-w-0 gap-2">
                <Label htmlFor={rangeId}>{range.label}</Label>
                <div className="flex min-h-11 items-center gap-3 rounded-md border px-3 sm:min-h-9">
                  <input
                    id={rangeId}
                    type="range"
                    dir="ltr"
                    min={range.min}
                    max={range.max}
                    value={range.value}
                    disabled={busy}
                    className="min-w-0 flex-1 accent-primary"
                    onChange={(event) => {
                      range.setValue(event.currentTarget.valueAsNumber)
                      setStatus({ kind: "idle" })
                    }}
                  />
                  <output
                    htmlFor={rangeId}
                    className="min-w-7 text-end text-sm tabular-nums"
                  >
                    {range.value}
                  </output>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2 sm:col-span-2 lg:col-span-1">
                {busy ? (
                  <>
                    <p
                      role="status"
                      className="flex items-center gap-2 text-sm text-muted-foreground"
                    >
                      <LoaderCircle
                        className="size-4 motion-safe:animate-spin"
                        aria-hidden="true"
                      />
                      {m.tracing}
                    </p>
                    <Button
                      type="button"
                      variant="outline"
                      className="min-h-11 sm:min-h-9"
                      onClick={stop}
                    >
                      {m.cancel}
                    </Button>
                  </>
                ) : (
                  <Button
                    type="button"
                    variant={output ? "outline" : "default"}
                    className="min-h-11 sm:min-h-9"
                    onClick={() => void trace(file)}
                  >
                    <FilePenLine aria-hidden="true" /> {m.trace}
                  </Button>
                )}
                {output && (
                  <Button
                    type="button"
                    className="min-h-11 sm:min-h-9"
                    onClick={() => download(file, output)}
                  >
                    <Download aria-hidden="true" /> {m.download}
                  </Button>
                )}
              </div>
            </div>
            {error && (
              <p role="alert" className="text-sm text-destructive">
                {error}
              </p>
            )}
            <Comparison
              file={file}
              output={output}
              mobilePreview={mobilePreview}
              onMobilePreview={setMobilePreview}
              messages={m}
            />
          </ToolPanelCardContent>
        </ToolPanelCard>
      )}
    </div>
  )
}
