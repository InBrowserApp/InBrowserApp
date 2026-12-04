import { useEffect, useId, useRef, useState } from "react"
import { DocumentWorkspace } from "@workspace/ui/components/tool/document-workspace"
import { Button } from "@workspace/ui/components/ui/button"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import { ImageIcon, RotateCcw, Upload } from "@workspace/ui/icons"
import type { Frame } from "./image"
import type English from "./messages/en.json"

export default function HdrImageViewer({
  messages: m,
  language,
}: {
  messages: typeof English
  language: string
}) {
  const [file, setFile] = useState<File | null>(null)
  const [frame, setFrame] = useState<Frame | null>()
  const [exposure, setExposure] = useState(0)
  const slider = useId()
  const worker = useRef<Worker>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const request = useRef(0)
  const dimensions = new Intl.NumberFormat(language)
  const stops = new Intl.NumberFormat(language, {
    signDisplay: "exceptZero",
    maximumFractionDigits: 2,
  })

  function open(next: File | null) {
    request.current++
    setFile(next)
    setFrame(undefined)
    setExposure(0)
  }

  async function openExample() {
    const id = ++request.current
    try {
      const { default: url } = await import("./assets/sunset.exr?url")
      const response = await fetch(url)
      if (!response.ok) throw new Error("Could not open example")
      const blob = await response.blob()
      if (id === request.current) open(new File([blob], "sunset.exr"))
    } catch {
      if (id === request.current) setFrame(null)
    }
  }

  useEffect(() => {
    if (!file) return
    const id = request.current
    const input = new Worker(new URL("./read.worker.ts", import.meta.url), {
      type: "module",
    })
    worker.current = input
    input.onmessage = ({ data }: MessageEvent<Frame | null>) => {
      if (request.current === id) setFrame(data)
    }
    input.onerror = (event) => {
      event.preventDefault()
      if (request.current === id) setFrame(null)
    }
    input.postMessage({ file })
    return () => {
      input.terminate()
      worker.current = null
    }
  }, [file])

  useEffect(() => {
    const input = worker.current
    if (!input) return
    const delay = window.setTimeout(() => input.postMessage({ exposure }), 45)
    return () => window.clearTimeout(delay)
  }, [exposure])

  useEffect(() => {
    if (!frame) return
    canvas.current
      ?.getContext("2d")
      ?.putImageData(
        new ImageData(frame.pixels, frame.width, frame.height),
        0,
        0
      )
  }, [frame])

  return (
    <DocumentWorkspace
      tool="hdr-image-viewer"
      file={file}
      onFile={open}
      accept=".exr,.hdr,image/x-exr,image/vnd.radiance"
      active={Boolean(frame)}
      lang={language}
      messages={m}
      renderEmpty={(chooseFile) => (
        <div className="flex flex-col items-center gap-3 px-4 py-10 text-center">
          <ImageIcon
            className="size-8 text-muted-foreground"
            aria-hidden="true"
          />
          <p className="text-sm text-muted-foreground">{m.dropHint}</p>
          <div className="mt-1 flex flex-wrap justify-center gap-2">
            <Button
              data-file-open
              type="button"
              className="min-h-11"
              onClick={chooseFile}
            >
              <Upload data-icon="inline-start" aria-hidden="true" />
              {m.open}
            </Button>
            <Button
              type="button"
              variant="outline"
              className="min-h-11"
              onClick={() => void openExample()}
            >
              {m.example}
            </Button>
          </div>
          <p className="text-xs text-muted-foreground">{m.privacy}</p>
        </div>
      )}
    >
      {file && frame === undefined && (
        <p
          role="status"
          className="flex items-center gap-2 p-4 text-sm text-muted-foreground"
        >
          <Spinner aria-hidden="true" />
          {m.loading}
        </p>
      )}
      {frame === null && (
        <p role="alert" className="p-4 text-sm text-destructive">
          {m.invalid}
        </p>
      )}
      {frame && (
        <>
          <div className="flex shrink-0 flex-wrap items-center gap-x-4 gap-y-2 border-b px-3 py-2">
            <span className="text-sm text-muted-foreground">
              <bdi>{frame.info.format}</bdi>{" "}
              <bdi className="tabular-nums">
                {dimensions.format(frame.info.width)} ×{" "}
                {dimensions.format(frame.info.height)} px
              </bdi>
            </span>
            <div className="flex min-w-0 flex-1 basis-64 items-center gap-3">
              <label htmlFor={slider} className="shrink-0 text-sm">
                {m.exposure}
              </label>
              <input
                id={slider}
                type="range"
                dir="ltr"
                min={-8}
                max={8}
                step={0.25}
                value={exposure}
                onChange={(event) =>
                  setExposure(event.currentTarget.valueAsNumber)
                }
                aria-valuetext={`${stops.format(exposure)} EV`}
                className="min-w-0 flex-1 accent-primary"
              />
              <span
                aria-hidden="true"
                dir="ltr"
                className="min-w-16 text-end text-sm tabular-nums"
              >
                {stops.format(exposure)} EV
              </span>
            </div>
            <Button
              type="button"
              variant="ghost"
              disabled={exposure === 0}
              onClick={() => setExposure(0)}
            >
              <RotateCcw data-icon="inline-start" aria-hidden="true" />
              {m.reset}
            </Button>
          </div>
          <div className="min-h-0 flex-1 bg-neutral-950">
            <canvas
              ref={canvas}
              width={frame.width}
              height={frame.height}
              className="block h-full w-full object-contain"
              role="img"
              aria-label={m.preview}
            />
          </div>
        </>
      )}
    </DocumentWorkspace>
  )
}
