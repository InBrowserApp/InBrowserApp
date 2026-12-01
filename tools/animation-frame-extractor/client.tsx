import { useEffect, useId, useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import {
  FileArchive,
  ChevronLeft,
  ChevronRight,
  Download,
  Layers,
  LoaderCircle,
} from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { useObjectUrl } from "@workspace/ui/lib/use-object-url"
import { frameFilename } from "./core/archive"
import type { Messages } from "./messages"
import type { FrameResult, Request, Response } from "./worker"

type Work = "idle" | "opening" | "frame" | "zip"
type Failure = "invalid" | "frameError" | "zipError"
type Selection = { file: File; frame: FrameResult }

export default function FrameExtractor({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const [selection, setSelection] = useState<Selection>()
  const [work, setWork] = useState<Work>("idle")
  const [failure, setFailure] = useState<Failure>()
  const [frameInput, setFrameInput] = useState("1")
  const [done, setDone] = useState(0)
  const worker = useRef<Worker | null>(null)
  const inputId = useId()
  const frame = selection?.frame
  const preview = useObjectUrl(frame?.blob ?? null)
  const number = new Intl.NumberFormat(lang, { maximumFractionDigits: 3 })
  const busy = work !== "idle"

  useEffect(() => () => stop(worker), [])

  function start(request: Request, action: Work) {
    stop(worker)
    setWork(action)
    setFailure(undefined)
    setDone(0)
    function fail() {
      stop(worker)
      setWork("idle")
      setFrameInput(String((selection?.frame.index ?? 0) + 1))
      setFailure(
        action === "opening"
          ? "invalid"
          : action === "zip"
            ? "zipError"
            : "frameError"
      )
    }

    try {
      const next = new Worker(new URL("./worker.ts", import.meta.url), {
        type: "module",
      })
      worker.current = next
      next.onmessage = ({ data }: MessageEvent<Response>) => {
        if (worker.current !== next) return
        if (data.kind === "progress") {
          setDone(data.done)
          return
        }
        if (data.kind === "frame") {
          setSelection({ file: request.file, frame: data })
          setFrameInput(String(data.index + 1))
        } else if (data.kind === "zip") {
          downloadBlob(data.blob, `${stem(request.file)}-frames.zip`)
        } else {
          fail()
          return
        }
        stop(worker)
        setWork("idle")
      }
      next.onerror = () => {
        if (worker.current === next) fail()
      }
      next.postMessage(request)
    } catch {
      fail()
    }
  }

  function selectFrame(index: number) {
    if (!selection || busy) return
    const next = Math.min(selection.frame.count - 1, Math.max(0, index))
    if (next !== selection.frame.index) {
      start({ file: selection.file, action: "frame", index: next }, "frame")
    } else {
      setFrameInput(String(next + 1))
    }
  }

  return (
    <div className="grid gap-4">
      <FileDropPicker
        name={selection?.file.name ?? ""}
        accept="image/gif,image/png,image/apng,image/webp,.gif,.png,.apng,.webp"
        formats="GIF · APNG · WebP"
        icon={Layers}
        labels={m}
        onFile={(file) => start({ file, action: "frame", index: 0 }, "opening")}
      />
      {work === "opening" && (
        <p role="status" className="text-sm text-muted-foreground">
          {m.opening}
        </p>
      )}
      {failure && (
        <p role="alert" className="text-sm text-destructive">
          {m[failure]}
        </p>
      )}
      {selection && frame && (
        <ToolPanelCard>
          <ToolPanelCardContent className="gap-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="flex items-center gap-2 font-semibold">
                <Layers className="size-4 shrink-0" aria-hidden="true" />{" "}
                {m.preview}
              </h2>
              <bdo
                dir="ltr"
                className="text-sm text-muted-foreground tabular-nums"
              >
                {frame.format.toUpperCase()} · {number.format(frame.width)} ×{" "}
                {number.format(frame.height)} px
              </bdo>
            </div>
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div className="grid gap-2">
                <Label htmlFor={inputId}>{m.frame}</Label>
                <div className="flex items-center gap-2">
                  <Button
                    type="button"
                    size="icon"
                    variant="outline"
                    disabled={busy || frame.index === 0}
                    aria-label={m.previous}
                    onClick={() => selectFrame(frame.index - 1)}
                    className="size-11 sm:size-9"
                  >
                    <ChevronLeft
                      className="rtl:rotate-180"
                      aria-hidden="true"
                    />
                  </Button>
                  <Input
                    id={inputId}
                    type="number"
                    min={1}
                    max={frame.count}
                    step={1}
                    dir="ltr"
                    value={frameInput}
                    disabled={busy}
                    className="min-h-11 w-24 text-center sm:min-h-9"
                    onChange={(event) =>
                      setFrameInput(event.currentTarget.value)
                    }
                    onBlur={() =>
                      selectFrame(Math.trunc(Number(frameInput)) - 1)
                    }
                    onKeyDown={(event) => {
                      if (event.key === "Enter") event.currentTarget.blur()
                    }}
                  />
                  <Button
                    type="button"
                    size="icon"
                    variant="outline"
                    disabled={busy || frame.index === frame.count - 1}
                    aria-label={m.next}
                    onClick={() => selectFrame(frame.index + 1)}
                    className="size-11 sm:size-9"
                  >
                    <ChevronRight
                      className="rtl:rotate-180"
                      aria-hidden="true"
                    />
                  </Button>
                </div>
              </div>
              <div className="grid gap-1 text-sm">
                <p>
                  {m.frameCount
                    .replace("{current}", number.format(frame.index + 1))
                    .replace("{total}", number.format(frame.count))}
                </p>
                <p className="text-muted-foreground">
                  {m.duration.replace("{duration}", number.format(frame.delay))}
                </p>
              </div>
            </div>
            <div className="grid min-h-44 place-items-center overflow-hidden rounded-md bg-muted/50 p-3 sm:min-h-68">
              {preview && (
                <img
                  src={preview}
                  alt={m.preview}
                  className="max-h-96 max-w-full rounded-sm object-contain"
                  style={{
                    background:
                      "repeating-conic-gradient(#c9c9ce 0% 25%, #ededf0 0% 50%) 50% / 16px 16px",
                  }}
                />
              )}
            </div>
            {work === "frame" && (
              <p role="status" className="text-sm text-muted-foreground">
                {m.loadingFrame}
              </p>
            )}
            {work === "zip" && (
              <p role="status" className="text-sm text-muted-foreground">
                {m.zipProgress
                  .replace("{done}", number.format(done))
                  .replace("{total}", number.format(frame.count))}
              </p>
            )}
            <div className="flex flex-wrap gap-2">
              <Button
                type="button"
                variant="outline"
                disabled={busy}
                className="h-auto min-h-11 whitespace-normal sm:min-h-9"
                onClick={() =>
                  downloadBlob(
                    frame.blob,
                    `${stem(selection.file)}-${frameFilename(frame.index, frame.count)}`
                  )
                }
              >
                <Download aria-hidden="true" /> {m.downloadFrame}
              </Button>
              {work === "zip" ? (
                <Button
                  type="button"
                  variant="outline"
                  className="min-h-11 sm:min-h-9"
                  onClick={() => {
                    stop(worker)
                    setWork("idle")
                  }}
                >
                  {m.cancel}
                </Button>
              ) : (
                <Button
                  type="button"
                  disabled={busy}
                  className="h-auto min-h-11 whitespace-normal sm:min-h-9"
                  onClick={() =>
                    start({ file: selection.file, action: "zip" }, "zip")
                  }
                >
                  {work === "frame" ? (
                    <LoaderCircle
                      className="motion-safe:animate-spin"
                      aria-hidden="true"
                    />
                  ) : (
                    <FileArchive aria-hidden="true" />
                  )}
                  {m.downloadZip}
                </Button>
              )}
            </div>
          </ToolPanelCardContent>
        </ToolPanelCard>
      )}
    </div>
  )
}

function stem(file: File) {
  return file.name.replace(/\.[^.]+$/, "") || "animation"
}

function stop(ref: { current: Worker | null }) {
  ref.current?.terminate()
  ref.current = null
}
