import { useEffect, useRef, useState } from "react"
import { useObjectUrl } from "@workspace/ui/lib/use-object-url"
import type { Frame, Layout, Size } from "./core/layout"
import { paintAtlas, type SpriteFile } from "./images"
import type { Messages } from "./messages"

const checkerboard =
  "conic-gradient(#e7e7e7 25%, transparent 0 50%, #e7e7e7 0 75%, transparent 0)"

type Preview =
  | { kind: "pack"; layout: Layout<SpriteFile> }
  | { kind: "split"; sheet: SpriteFile; frames: Frame[] }

function drawBoxes(
  context: CanvasRenderingContext2D,
  size: Size,
  frames: Frame[]
) {
  const xScale = context.canvas.width / size.width
  const yScale = context.canvas.height / size.height
  context.lineWidth = 1
  for (const frame of frames) {
    const x = frame.x * xScale + 0.5
    const y = frame.y * yScale + 0.5
    const w = Math.max(0, frame.width * xScale - 1)
    const h = Math.max(0, frame.height * yScale - 1)
    context.strokeStyle = "#18242a"
    context.strokeRect(x, y, w, h)
    context.strokeStyle = "#74f7df"
    context.strokeRect(x + 1, y + 1, Math.max(0, w - 2), Math.max(0, h - 2))
  }
}

export function SheetPreview({
  preview,
  messages: m,
  lang,
}: {
  preview: Preview
  messages: Messages
  lang: string
}) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const [failed, setFailed] = useState(false)
  const size = preview.kind === "pack" ? preview.layout : preview.sheet
  const frames =
    preview.kind === "pack" ? preview.layout.frames : preview.frames
  const scale = 720 / Math.max(size.width, size.height)
  const width = Math.max(1, Math.round(size.width * scale))
  const height = Math.max(1, Math.round(size.height * scale))
  const number = new Intl.NumberFormat(lang)
  const sheetUrl = useObjectUrl(
    preview.kind === "split" ? preview.sheet.file : null
  )
  useEffect(() => {
    const context = canvas.current?.getContext("2d")
    if (!context) return
    setFailed(false)
    context.clearRect(0, 0, width, height)
    if (preview.kind === "split") {
      drawBoxes(context, preview.sheet, preview.frames)
      return
    }
    const controller = new AbortController()
    context.imageSmoothingEnabled = false
    void paintAtlas(context, preview.layout, controller.signal).catch(() => {
      if (!controller.signal.aborted) setFailed(true)
    })
    return () => controller.abort()
  }, [preview, width, height])

  return (
    <figure className="grid min-w-0 gap-2">
      <figcaption className="flex flex-wrap items-center justify-between gap-2 text-sm">
        <span className="font-medium">{m.atlas}</span>
        <bdo dir="ltr" className="text-muted-foreground tabular-nums">
          {number.format(size.width)} × {number.format(size.height)} px
        </bdo>
      </figcaption>
      <div className="flex h-56 items-center justify-center overflow-hidden rounded-md border bg-muted/30 p-3 sm:h-76">
        <canvas
          ref={canvas}
          width={width}
          height={height}
          role="img"
          aria-label={m.atlas}
          className="max-h-full max-w-full rounded border bg-[#f7f7f7] object-contain [image-rendering:pixelated]"
          style={{
            backgroundImage: sheetUrl
              ? `url("${sheetUrl}"), ${checkerboard}`
              : checkerboard,
            backgroundSize: sheetUrl ? "100% 100%, 16px 16px" : "16px 16px",
            backgroundRepeat: sheetUrl ? "no-repeat, repeat" : "repeat",
          }}
        />
      </div>
      {preview.kind === "split" && frames.length > 0 && (
        <p className="text-sm text-muted-foreground">
          {m.frameCount.replace("{count}", number.format(frames.length))}
        </p>
      )}
      {failed && (
        <p role="alert" className="text-sm text-destructive">
          {m.loadError}
        </p>
      )}
    </figure>
  )
}
